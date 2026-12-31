# Àmàlà Tiwa n Tiwa: website and online ordering

Next.js 15 (App Router, TypeScript strict) with Tailwind 4, Zustand, Zod and React Hook Form. Supabase stores the data and Paystack takes payments.

## Run it locally

```bash
npm install
cp .env.example .env.local   # then fill in the values below
npm run build && npm start   # http://localhost:3000
```

Locally you don't need Supabase or Paystack. Without Supabase keys, the app stores everything in a JSON file (`.data/store.json`, or `LOCAL_STORE_PATH`). Without a Paystack key, checkout offers pay on delivery only.

| Variable | What it does |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Used for the Paystack callback, sitemap and canonical URLs. |
| `NEXT_PUBLIC_PRICE_MODE=demo` | **Test only.** Loads 8 prices from a 2025 receipt, plus a test delivery zone. Never set this in production. |
| `NEXT_PUBLIC_FEATURE_BULK=1` | Shows the Party & Bulk Orders page. Set it only once the client confirms they offer bulk orders. |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | Switches the store to Supabase. Server-only. |
| `PAYSTACK_SECRET_KEY` | Turns on online payment. Use `sk_test_…` in preview and `sk_live_…` in production. |
| `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` | Staff sign-in at `/admin`. The secret must be 32+ random characters (`openssl rand -base64 48`). |

## Tests

```bash
npm test          # unit + integration (pricing, hours, order API, Paystack webhook incl. bad signature)
npm run e2e       # Playwright, full order flow against a running server (uses installed Chrome)
npm run typecheck
```

The e2e test signs in as staff, so `ADMIN_PASSWORD` must match the running server.

## Supabase

1. Create a project and run `supabase/migrations/*.sql` (SQL editor, or `supabase db push`).
2. Run `npm run seed:generate`, then run `supabase/seed.sql`. This loads branches, items and options, all at ₦0.
3. Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in Vercel. Never put the service key in a `NEXT_PUBLIC_` variable.

RLS is on for every table:
- The public can read only active menu, branch and zone data.
- Customers never query orders directly. The server checks the order number and a random access token, or the number plus the last 4 phone digits.
- `staff_profiles` with branch-scoped policies is already in the schema, for moving staff sign-in to Supabase Auth later.

Descriptive menu content (names, descriptions, tags, photos) lives in `src/content/menu.ts`. The database holds what staff change: prices, on/off, sold-out, hours, zones and fees, plus all orders.

## Paystack

1. Put the secret key in `PAYSTACK_SECRET_KEY`.
2. In the Paystack dashboard, set the webhook URL to `https://<domain>/api/paystack/webhook`.
3. How a payment flows:
   - `POST /api/orders` re-prices the cart on the server and creates the order as `pending_payment`.
   - The customer is redirected to Paystack.
   - The webhook checks the `x-paystack-signature` HMAC-SHA512 and that the amount and reference match the order. Only then does it mark the order paid and `received`. Replays are ignored.
   - `GET /api/paystack/verify` covers a late webhook when the customer returns.

## How staff work (`/admin`)

- **Live orders:** today's orders in columns (New, Accepted, Preparing, Ready / on the way).
  - Tap once on an order to move it to the next status.
  - Cancelling asks for a reason, which the customer sees.
  - Tap **Turn on sound alerts** once per shift. New orders then play a tone and update the tab title.
- **Menu & prices:** type a price in naira and press Enter.
  - An item with no price shows "Price coming soon" and can't be ordered.
  - "Finished today" is per branch. In Supabase it clears itself at 4am.
  - Extras such as "Add assorted" follow the item's price unless you set one.
- **Branches:** set opening hours, whether the branch takes online orders, pay on delivery, minimum order, packaging fee, and delivery areas with their fees.
- **Reports:** today's sales, the last 7 days, average order, share paid online, and top items.
- **Bulk enquiries:** the leads from the Bulk Orders form.

## Customer flow

Menu → item sheet (required choices, extras, live total) → cart (edit, remove, pick a branch) → checkout (details, delivery or pickup, payment) → `/order/[number]`.

- The order page updates live (server-sent events) as staff move the order.
- Lost the link? `/track` finds an order from its number and the last 4 phone digits.
- Every page also has WhatsApp ordering as a backup.
- On supported browsers, customers can install the site as an app from the home-screen prompt. On iPhone and iPad, use Share → Add to Home Screen.

## Before launch

See `TODO_CLIENT.md`. Prices, hours, Paystack keys and delivery zones all block launch.

Known limits:
- Rate limiting is per server instance. Put Vercel Firewall in front for real protection.
- Live updates poll the store every 2–3 seconds. That's fine at this scale; move to Supabase Realtime if order volume grows.
