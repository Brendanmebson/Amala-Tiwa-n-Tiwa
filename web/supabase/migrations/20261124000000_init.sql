-- Àmàlà Tiwa n Tiwa: initial schema (Build Pack §5, "Database schema").
-- Money is integer kobo. Descriptive menu copy (names, descriptions, photos)
-- lives in the app's content files; the database holds everything staff edit:
-- prices, active flags, sold-out, branch settings, zones, and all orders.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------- catalog
create table branches (
  slug text primary key,
  name text not null,
  hours jsonb not null default '{}'::jsonb,
  hours_confirmed boolean not null default false,
  accepts_online_orders boolean not null default true,
  allows_pay_on_delivery boolean not null default true,
  min_order_kobo integer not null default 0 check (min_order_kobo >= 0),
  packaging_fee_kobo integer not null default 0 check (packaging_fee_kobo >= 0),
  updated_at timestamptz not null default now()
);

create table delivery_zones (
  id text primary key,
  branch_slug text not null references branches(slug) on delete cascade,
  name text not null,
  fee_kobo integer not null check (fee_kobo >= 0),
  eta_minutes integer not null default 45,
  active boolean not null default true
);

create table menu_items (
  id text primary key,
  category text not null,
  name text not null,
  base_price_kobo integer not null default 0 check (base_price_kobo >= 0),
  active boolean not null default true,
  updated_at timestamptz not null default now()
);

create table modifier_options (
  id text primary key,
  group_id text not null,
  name text not null,
  price_kobo integer not null default 0 check (price_kobo >= 0),
  active boolean not null default true
);

create table branch_item_availability (
  branch_slug text not null references branches(slug) on delete cascade,
  item_id text not null references menu_items(id) on delete cascade,
  available boolean not null default true,
  sold_out_until timestamptz,
  primary key (branch_slug, item_id)
);

-- ---------------------------------------------------------------- orders
create type order_status as enum ('pending_payment','received','confirmed','preparing','ready','out_for_delivery','completed','cancelled');
create type payment_method as enum ('paystack','pay_on_delivery');
create type payment_status as enum ('pending','paid','failed','unpaid');

create table order_counters (month_key text primary key, last_value integer not null);

create table orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  access_token text not null,
  branch_slug text not null references branches(slug),
  customer_name text not null,
  customer_phone text not null check (customer_phone ~ '^\+234[789][01][0-9]{8}$'),
  customer_email text,
  fulfilment text not null check (fulfilment in ('delivery','pickup')),
  zone_id text references delivery_zones(id),
  zone_name text,
  address text,
  scheduled_for text,
  notes text,
  subtotal_kobo integer not null check (subtotal_kobo > 0),
  delivery_fee_kobo integer not null default 0,
  packaging_fee_kobo integer not null default 0,
  total_kobo integer not null check (total_kobo = subtotal_kobo + delivery_fee_kobo + packaging_fee_kobo),
  payment_method payment_method not null,
  payment_status payment_status not null,
  paystack_reference text unique,
  status order_status not null,
  created_at timestamptz not null default now()
);
create index orders_branch_created on orders (branch_slug, created_at desc);

create table order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  position integer not null,
  item_id text not null,
  name_snapshot text not null,
  unit_price_kobo integer not null,
  qty integer not null check (qty between 1 and 50),
  line_total_kobo integer not null check (line_total_kobo = unit_price_kobo * qty),
  note text
);

create table order_item_modifiers (
  order_item_id uuid not null references order_items(id) on delete cascade,
  option_id text not null,
  name_snapshot text not null,
  primary key (order_item_id, option_id)
);

create table payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  provider text not null default 'paystack',
  reference text not null unique,
  amount_kobo integer not null,
  status text not null,
  raw jsonb,
  verified_at timestamptz
);

create table order_status_events (
  id bigint generated always as identity primary key,
  order_id uuid not null references orders(id) on delete cascade,
  status order_status not null,
  by_staff text,
  note text,
  created_at timestamptz not null default now()
);

create table bulk_enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  event_date date not null,
  guests integer not null check (guests > 0),
  branch_slug text references branches(slug),
  details text not null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

create table staff_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('admin','branch_manager')),
  branch_slug text references branches(slug)
);

-- ------------------------------------------------- atomic order functions
-- One transaction: number, order, lines, modifiers, first event.
create or replace function create_order(payload jsonb, initial_status order_status)
returns text language plpgsql security definer set search_path = public as $$
declare
  v_month text := to_char(now() at time zone 'Africa/Lagos', 'YYMM');
  v_seq integer;
  v_number text;
  v_order_id uuid;
  v_line jsonb;
  v_item_id uuid;
  v_pos integer := 0;
  i integer;
begin
  insert into order_counters (month_key, last_value) values (v_month, 1)
  on conflict (month_key) do update set last_value = order_counters.last_value + 1
  returning last_value into v_seq;
  v_number := 'ATT-' || v_month || '-' || lpad(v_seq::text, 4, '0');

  insert into orders (order_number, access_token, branch_slug, customer_name, customer_phone, customer_email,
    fulfilment, zone_id, zone_name, address, scheduled_for, notes, subtotal_kobo, delivery_fee_kobo,
    packaging_fee_kobo, total_kobo, payment_method, payment_status, paystack_reference, status)
  values (v_number, payload->>'accessToken', payload->>'branchSlug', payload#>>'{customer,name}', payload#>>'{customer,phone}',
    payload#>>'{customer,email}', payload->>'fulfilment', payload->>'zoneId', payload->>'zoneName', payload->>'address',
    payload->>'scheduledFor', payload->>'notes', (payload->>'subtotalKobo')::int, (payload->>'deliveryFeeKobo')::int,
    (payload->>'packagingFeeKobo')::int, (payload->>'totalKobo')::int, (payload->>'paymentMethod')::payment_method,
    (payload->>'paymentStatus')::payment_status, payload->>'paystackReference', initial_status)
  returning id into v_order_id;

  for v_line in select * from jsonb_array_elements(payload->'lines') loop
    v_pos := v_pos + 1;
    insert into order_items (order_id, position, item_id, name_snapshot, unit_price_kobo, qty, line_total_kobo, note)
    values (v_order_id, v_pos, v_line->>'itemId', v_line->>'name', (v_line->>'unitKobo')::int, (v_line->>'qty')::int,
      (v_line->>'totalKobo')::int, v_line->>'note')
    returning id into v_item_id;
    for i in 0 .. coalesce(jsonb_array_length(v_line->'optionIds'), 0) - 1 loop
      insert into order_item_modifiers (order_item_id, option_id, name_snapshot)
      values (v_item_id, v_line->'optionIds'->>i, v_line->'optionNames'->>i);
    end loop;
  end loop;

  insert into order_status_events (order_id, status) values (v_order_id, initial_status);
  return v_number;
end $$;

-- Idempotent on reference; refuses a wrong amount.
create or replace function mark_order_paid(p_reference text, p_amount_kobo integer, p_raw jsonb)
returns text language plpgsql security definer set search_path = public as $$
declare v_order orders%rowtype;
begin
  select * into v_order from orders where paystack_reference = p_reference for update;
  if not found then return 'not_found'; end if;
  if v_order.total_kobo <> p_amount_kobo then return 'amount_mismatch'; end if;
  if v_order.payment_status = 'paid' then return 'already_paid'; end if;
  update orders set payment_status = 'paid',
    status = case when status = 'pending_payment' then 'received'::order_status else status end
  where id = v_order.id;
  insert into payments (order_id, reference, amount_kobo, status, raw, verified_at)
  values (v_order.id, p_reference, p_amount_kobo, 'success', p_raw, now())
  on conflict (reference) do nothing;
  if v_order.status = 'pending_payment' then
    insert into order_status_events (order_id, status, note) values (v_order.id, 'received', 'Payment confirmed');
  end if;
  return 'paid';
end $$;

-- ------------------------------------------------------------------- RLS
-- The public reads only catalog data. Orders are reached only through the
-- server (service role), which checks the order number + access token.
alter table branches enable row level security;
alter table delivery_zones enable row level security;
alter table menu_items enable row level security;
alter table modifier_options enable row level security;
alter table branch_item_availability enable row level security;
alter table order_counters enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table order_item_modifiers enable row level security;
alter table payments enable row level security;
alter table order_status_events enable row level security;
alter table bulk_enquiries enable row level security;
alter table staff_profiles enable row level security;

create policy "public reads branches" on branches for select using (true);
create policy "public reads active zones" on delivery_zones for select using (active);
create policy "public reads active items" on menu_items for select using (active);
create policy "public reads active options" on modifier_options for select using (active);
create policy "public reads availability" on branch_item_availability for select using (true);

create or replace function is_admin() returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from staff_profiles where user_id = auth.uid() and role = 'admin')
$$;
create or replace function staff_branch() returns text language sql stable security definer set search_path = public as $$
  select branch_slug from staff_profiles where user_id = auth.uid()
$$;

create policy "staff read own profile" on staff_profiles for select using (user_id = auth.uid());
create policy "staff read branch orders" on orders for select using (is_admin() or branch_slug = staff_branch());
create policy "staff update branch orders" on orders for update using (is_admin() or branch_slug = staff_branch());
create policy "staff read branch order items" on order_items for select
  using (exists (select 1 from orders o where o.id = order_id and (is_admin() or o.branch_slug = staff_branch())));
create policy "staff read branch order events" on order_status_events for select
  using (exists (select 1 from orders o where o.id = order_id and (is_admin() or o.branch_slug = staff_branch())));
create policy "staff edit availability" on branch_item_availability for all using (is_admin() or branch_slug = staff_branch());
create policy "admins edit items" on menu_items for update using (is_admin());
create policy "admins edit options" on modifier_options for update using (is_admin());
create policy "managers edit own branch" on branches for update using (is_admin() or slug = staff_branch());
create policy "managers edit own zones" on delivery_zones for all using (is_admin() or branch_slug = staff_branch());
create policy "admins read bulk" on bulk_enquiries for select using (is_admin());

-- Realtime for the tracking page and admin board.
alter publication supabase_realtime add table orders;
alter publication supabase_realtime add table order_status_events;
