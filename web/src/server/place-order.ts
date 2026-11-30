import { randomBytes, randomUUID } from 'node:crypto'
import { findBranchIn, isSoldOut, toPriceCatalog, type Catalog } from '@/domain/catalog'
import type { CheckoutInput } from '@/domain/checkout-schema'
import { normaliseNigerianPhone, type Order, type OrderLine } from '@/domain/order'
import { isOrderable, unitPriceKobo, validateSelection } from '@/domain/pricing'
import { openState } from '@/lib/hours'
import { formatNaira } from '@/lib/format'
import type { Store } from './store/types'

export type PlaceOrderError = { ok: false; status: number; code: string; message: string }
export type PlaceOrderResult = { ok: true; order: Order; paymentUrl: string | null } | PlaceOrderError

type Deps = {
  store: Store
  catalog: Catalog
  now: Date
  paystack: { configured: boolean; initialize: (input: { email: string; amountKobo: number; reference: string; orderNumber: string; accessToken: string }) => Promise<string> }
}

const fail = (status: number, code: string, message: string): PlaceOrderError => ({ ok: false, status, code, message })

/**
 * Server-side order creation. Never trusts client prices: every line is
 * re-priced from the catalog, availability and opening hours are checked here.
 */
export const placeOrder = async (input: CheckoutInput, { store, catalog, now, paystack }: Deps): Promise<PlaceOrderResult> => {
  const branch = findBranchIn(catalog, input.branchSlug)
  if (!branch) return fail(400, 'branch_unknown', 'Pick a branch to order from.')
  if (!branch.acceptsOnlineOrders) return fail(409, 'branch_offline', `${branch.name} is not taking online orders right now. Order on WhatsApp instead.`)
  const open = openState(branch.hours, now)
  if (!open.open) return fail(409, 'branch_closed', `This branch don close for today. We open again ${open.nextOpen ?? 'soon'}.`)

  const phone = normaliseNigerianPhone(input.phone)
  if (!phone) return fail(400, 'phone_invalid', 'Use a Nigerian mobile number, like 0803 123 4567.')

  const priceCatalog = toPriceCatalog(catalog)
  const lines: OrderLine[] = []
  for (const line of input.lines) {
    const item = priceCatalog.findItem(line.itemId)
    if (!item || !isOrderable(item)) return fail(409, 'item_unavailable', `${item?.name ?? 'An item'} is no longer on the menu. Remove it from your cart.`)
    if (isSoldOut(catalog, branch.slug, item.id)) return fail(409, 'item_sold_out', `${item.name} don finish for today at ${branch.name}. Remove it to continue.`)
    const groups = priceCatalog.groupsForItem(item)
    const optionIds = [...new Set(line.optionIds)]
    const known = new Set(groups.flatMap((group) => group.options.map((option) => option.id)))
    if (optionIds.some((id) => !known.has(id)) || validateSelection(groups, optionIds).length > 0) {
      return fail(409, 'options_invalid', `The options for ${item.name} changed. Remove it and add it again.`)
    }
    const unitKobo = unitPriceKobo(item, groups, optionIds)
    const optionNames = groups.flatMap((group) => group.options).filter((option) => optionIds.includes(option.id)).map((option) => option.name)
    lines.push({ itemId: item.id, name: item.name, optionIds, optionNames, unitKobo, qty: line.qty, totalKobo: unitKobo * line.qty, note: line.note || undefined })
  }

  const subtotalKobo = lines.reduce((sum, line) => sum + line.totalKobo, 0)
  if (subtotalKobo < branch.minOrderKobo) return fail(409, 'below_minimum', `Minimum order at ${branch.name} is ${formatNaira(branch.minOrderKobo)}.`)

  let deliveryFeeKobo = 0
  let zoneName: string | undefined
  if (input.fulfilment === 'delivery') {
    const zone = branch.zones.find((candidate) => candidate.id === input.zoneId && candidate.active)
    if (!zone) return fail(409, 'zone_invalid', 'We no dey deliver to that area from this branch yet. Pick another area or choose pickup.')
    deliveryFeeKobo = zone.feeKobo
    zoneName = zone.name
  }
  const packagingFeeKobo = branch.packagingFeeKobo
  const totalKobo = subtotalKobo + deliveryFeeKobo + packagingFeeKobo

  if (input.paymentMethod === 'paystack' && !paystack.configured) return fail(409, 'paystack_off', 'Online payment is not set up yet. Choose pay on delivery.')
  if (input.paymentMethod === 'pay_on_delivery' && !branch.allowsPayOnDelivery) return fail(409, 'pod_off', 'This branch takes online payment only.')

  const online = input.paymentMethod === 'paystack'
  const reference = online ? `ATT_${randomUUID().replace(/-/g, '').slice(0, 20)}` : undefined
  const order = await store.createOrder(
    {
      accessToken: randomBytes(18).toString('base64url'),
      branchSlug: branch.slug,
      customer: { name: input.name, phone, email: input.email || undefined },
      fulfilment: input.fulfilment,
      zoneId: input.fulfilment === 'delivery' ? input.zoneId : undefined,
      zoneName,
      address: input.fulfilment === 'delivery' ? input.address : undefined,
      scheduledFor: input.fulfilment === 'pickup' ? input.pickupTime || 'As soon as ready' : undefined,
      notes: input.notes || undefined,
      lines,
      subtotalKobo,
      deliveryFeeKobo,
      packagingFeeKobo,
      totalKobo,
      paymentMethod: input.paymentMethod,
      paymentStatus: online ? 'pending' : 'unpaid',
      paystackReference: reference,
      status: online ? 'pending_payment' : 'received',
    },
    online ? 'pending_payment' : 'received',
  )

  if (!online || !reference) return { ok: true, order, paymentUrl: null }
  try {
    const paymentUrl = await paystack.initialize({ email: input.email!, amountKobo: totalKobo, reference, orderNumber: order.number, accessToken: order.accessToken })
    return { ok: true, order, paymentUrl }
  } catch {
    await store.markPaymentFailed(reference)
    return fail(502, 'paystack_down', 'Payment no go through. Try again or pick pay on delivery.')
  }
}
