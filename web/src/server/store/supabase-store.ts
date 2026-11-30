import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import type { BranchSettings, DeliveryZone } from '@/domain/branch-settings'
import type { Order, OrderEvent, OrderLine, OrderStatus, PaymentMethod, PaymentStatus } from '@/domain/order'
import type { WeeklyHours } from '@/domain/types'
import type { BulkEnquiry, CatalogSettings, Store } from './types'

/*
 * Production store. Server-only: uses the service role key, so every call here
 * must already be authorised by the route that makes it.
 */

type OrderRow = {
  id: string
  order_number: string
  access_token: string
  branch_slug: string
  customer_name: string
  customer_phone: string
  customer_email: string | null
  fulfilment: 'delivery' | 'pickup'
  zone_id: string | null
  zone_name: string | null
  address: string | null
  scheduled_for: string | null
  notes: string | null
  subtotal_kobo: number
  delivery_fee_kobo: number
  packaging_fee_kobo: number
  total_kobo: number
  payment_method: PaymentMethod
  payment_status: PaymentStatus
  paystack_reference: string | null
  status: OrderStatus
  created_at: string
  order_items: {
    position: number
    item_id: string
    name_snapshot: string
    unit_price_kobo: number
    qty: number
    line_total_kobo: number
    note: string | null
    order_item_modifiers: { option_id: string; name_snapshot: string }[]
  }[]
  order_status_events: { status: OrderStatus; by_staff: string | null; note: string | null; created_at: string }[]
}

const ORDER_SELECT = '*, order_items(*, order_item_modifiers(*)), order_status_events(status, by_staff, note, created_at)'

const toOrder = (row: OrderRow): Order => ({
  id: row.id,
  number: row.order_number,
  accessToken: row.access_token,
  branchSlug: row.branch_slug,
  customer: { name: row.customer_name, phone: row.customer_phone, email: row.customer_email ?? undefined },
  fulfilment: row.fulfilment,
  zoneId: row.zone_id ?? undefined,
  zoneName: row.zone_name ?? undefined,
  address: row.address ?? undefined,
  scheduledFor: row.scheduled_for ?? undefined,
  notes: row.notes ?? undefined,
  lines: row.order_items
    .slice()
    .sort((a, b) => a.position - b.position)
    .map(
      (item): OrderLine => ({
        itemId: item.item_id,
        name: item.name_snapshot,
        optionIds: item.order_item_modifiers.map((modifier) => modifier.option_id),
        optionNames: item.order_item_modifiers.map((modifier) => modifier.name_snapshot),
        unitKobo: item.unit_price_kobo,
        qty: item.qty,
        totalKobo: item.line_total_kobo,
        note: item.note ?? undefined,
      }),
    ),
  subtotalKobo: row.subtotal_kobo,
  deliveryFeeKobo: row.delivery_fee_kobo,
  packagingFeeKobo: row.packaging_fee_kobo,
  totalKobo: row.total_kobo,
  paymentMethod: row.payment_method,
  paymentStatus: row.payment_status,
  paystackReference: row.paystack_reference ?? undefined,
  status: row.status,
  events: row.order_status_events
    .slice()
    .sort((a, b) => a.created_at.localeCompare(b.created_at))
    .map((event): OrderEvent => ({ status: event.status, at: event.created_at, by: event.by_staff ?? undefined, note: event.note ?? undefined })),
  createdAt: row.created_at,
})

const must = <T>({ data, error }: { data: T; error: { message: string } | null }): T => {
  if (error) throw new Error(`Supabase: ${error.message}`)
  return data
}

export const createSupabaseStore = (url: string, serviceRoleKey: string): Store => {
  const db: SupabaseClient = createClient(url, serviceRoleKey, { auth: { persistSession: false } })

  const getOrder = async (column: 'order_number' | 'paystack_reference', value: string) => {
    const row = must(await db.from('orders').select(ORDER_SELECT).eq(column, value).maybeSingle())
    return row ? toOrder(row as OrderRow) : null
  }

  return {
    kind: 'supabase',
    getCatalogSettings: async () => {
      const [items, options, availability, branches, zones] = await Promise.all([
        db.from('menu_items').select('id, base_price_kobo, active'),
        db.from('modifier_options').select('id, price_kobo, active'),
        db.from('branch_item_availability').select('branch_slug, item_id, available, sold_out_until'),
        db.from('branches').select('*'),
        db.from('delivery_zones').select('*'),
      ])
      const settings: CatalogSettings = { items: {}, options: {}, soldOut: {}, branches: {} }
      for (const item of must(items) ?? []) settings.items[item.id] = { priceKobo: item.base_price_kobo, active: item.active }
      for (const option of must(options) ?? []) settings.options[option.id] = { priceKobo: option.price_kobo, active: option.active }
      const now = Date.now()
      for (const row of must(availability) ?? []) {
        const soldOut = !row.available && (!row.sold_out_until || new Date(row.sold_out_until).getTime() > now)
        if (soldOut) (settings.soldOut[row.branch_slug] ??= []).push(row.item_id)
      }
      const zonesByBranch = new Map<string, DeliveryZone[]>()
      for (const zone of must(zones) ?? []) {
        const list = zonesByBranch.get(zone.branch_slug) ?? []
        list.push({ id: zone.id, name: zone.name, feeKobo: zone.fee_kobo, etaMinutes: zone.eta_minutes, active: zone.active })
        zonesByBranch.set(zone.branch_slug, list)
      }
      for (const branch of must(branches) ?? []) {
        settings.branches[branch.slug] = {
          hours: branch.hours as WeeklyHours,
          hoursConfirmed: branch.hours_confirmed,
          acceptsOnlineOrders: branch.accepts_online_orders,
          allowsPayOnDelivery: branch.allows_pay_on_delivery,
          minOrderKobo: branch.min_order_kobo,
          packagingFeeKobo: branch.packaging_fee_kobo,
          zones: zonesByBranch.get(branch.slug) ?? [],
        }
      }
      return settings
    },
    updateItem: async (itemId, patch) => {
      must(await db.from('menu_items').update({ ...(patch.priceKobo !== undefined && { base_price_kobo: patch.priceKobo }), ...(patch.active !== undefined && { active: patch.active }), updated_at: new Date().toISOString() }).eq('id', itemId))
    },
    updateOption: async (optionId, patch) => {
      must(await db.from('modifier_options').update({ ...(patch.priceKobo !== undefined && { price_kobo: patch.priceKobo }), ...(patch.active !== undefined && { active: patch.active }) }).eq('id', optionId))
    },
    setSoldOut: async (branchSlug, itemId, soldOut) => {
      // Sold out until 04:00 Lagos the next morning, so it clears itself overnight.
      const until = new Date()
      until.setUTCHours(27, 0, 0, 0)
      must(await db.from('branch_item_availability').upsert({ branch_slug: branchSlug, item_id: itemId, available: !soldOut, sold_out_until: soldOut ? until.toISOString() : null }))
    },
    updateBranch: async (branchSlug, patch: Partial<BranchSettings>) => {
      const { zones, ...rest } = patch
      const row = {
        ...(rest.hours && { hours: rest.hours }),
        ...(rest.hoursConfirmed !== undefined && { hours_confirmed: rest.hoursConfirmed }),
        ...(rest.acceptsOnlineOrders !== undefined && { accepts_online_orders: rest.acceptsOnlineOrders }),
        ...(rest.allowsPayOnDelivery !== undefined && { allows_pay_on_delivery: rest.allowsPayOnDelivery }),
        ...(rest.minOrderKobo !== undefined && { min_order_kobo: rest.minOrderKobo }),
        ...(rest.packagingFeeKobo !== undefined && { packaging_fee_kobo: rest.packagingFeeKobo }),
        updated_at: new Date().toISOString(),
      }
      must(await db.from('branches').update(row).eq('slug', branchSlug))
      if (zones) {
        must(await db.from('delivery_zones').delete().eq('branch_slug', branchSlug).not('id', 'in', `(${zones.map((zone) => `"${zone.id}"`).join(',') || '""'})`))
        if (zones.length > 0) must(await db.from('delivery_zones').upsert(zones.map((zone) => ({ id: zone.id, branch_slug: branchSlug, name: zone.name, fee_kobo: zone.feeKobo, eta_minutes: zone.etaMinutes, active: zone.active }))))
      }
    },

    createOrder: async (order, initialStatus) => {
      const number = must(await db.rpc('create_order', { payload: order, initial_status: initialStatus })) as string
      const created = await getOrder('order_number', number)
      if (!created) throw new Error('Order vanished after insert')
      return created
    },
    getOrder: (number) => getOrder('order_number', number),
    getOrderByReference: (reference) => getOrder('paystack_reference', reference),
    listOrders: async ({ branchSlug, sinceIso }) => {
      let query = db.from('orders').select(ORDER_SELECT).order('created_at', { ascending: false }).limit(300)
      if (branchSlug) query = query.eq('branch_slug', branchSlug)
      if (sinceIso) query = query.gte('created_at', sinceIso)
      return (must(await query) as OrderRow[]).map(toOrder)
    },
    setStatus: async (number, status, { by, note }) => {
      const row = must(await db.from('orders').update({ status }).eq('order_number', number).select('id').maybeSingle())
      if (!row) return null
      must(await db.from('order_status_events').insert({ order_id: row.id, status, by_staff: by ?? null, note: note ?? null }))
      return getOrder('order_number', number)
    },
    markPaid: async (reference, amountKobo) => {
      const result = must(await db.rpc('mark_order_paid', { p_reference: reference, p_amount_kobo: amountKobo, p_raw: null })) as string
      if (result === 'not_found' || result === 'amount_mismatch') return { ok: false, reason: result }
      const order = await getOrder('paystack_reference', reference)
      if (!order) return { ok: false, reason: 'not_found' }
      return { ok: true, order, alreadyPaid: result === 'already_paid' }
    },
    markPaymentFailed: async (reference) => {
      must(await db.from('orders').update({ payment_status: 'failed' }).eq('paystack_reference', reference).eq('payment_status', 'pending'))
    },

    addBulkEnquiry: async (enquiry) => {
      const row = must(await db.from('bulk_enquiries').insert({ name: enquiry.name, phone: enquiry.phone, event_date: enquiry.eventDate, guests: enquiry.guests, branch_slug: enquiry.branchSlug ?? null, details: enquiry.details }).select('*').single())
      return { id: row.id, name: row.name, phone: row.phone, eventDate: row.event_date, guests: row.guests, branchSlug: row.branch_slug ?? undefined, details: row.details, createdAt: row.created_at }
    },
    listBulkEnquiries: async () => {
      const rows = must(await db.from('bulk_enquiries').select('*').order('created_at', { ascending: false }).limit(200)) ?? []
      return rows.map((row): BulkEnquiry => ({ id: row.id, name: row.name, phone: row.phone, eventDate: row.event_date, guests: row.guests, branchSlug: row.branch_slug ?? undefined, details: row.details, createdAt: row.created_at }))
    },
  }
}
