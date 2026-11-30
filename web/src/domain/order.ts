import type { Kobo } from './types'

export const ORDER_STATUSES = ['pending_payment', 'received', 'confirmed', 'preparing', 'ready', 'out_for_delivery', 'completed', 'cancelled'] as const
export type OrderStatus = (typeof ORDER_STATUSES)[number]

export type PaymentMethod = 'paystack' | 'pay_on_delivery'
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'unpaid'
export type Fulfilment = 'delivery' | 'pickup'

export type OrderLine = {
  itemId: string
  name: string
  optionIds: string[]
  optionNames: string[]
  unitKobo: Kobo
  qty: number
  totalKobo: Kobo
  note?: string
}

export type OrderEvent = { status: OrderStatus; at: string; note?: string; by?: string }

export type Order = {
  id: string
  number: string
  /** Random secret in the tracking link, so customers never query orders directly. */
  accessToken: string
  branchSlug: string
  customer: { name: string; phone: string; email?: string }
  fulfilment: Fulfilment
  zoneId?: string
  zoneName?: string
  address?: string
  scheduledFor?: string
  notes?: string
  lines: OrderLine[]
  subtotalKobo: Kobo
  deliveryFeeKobo: Kobo
  packagingFeeKobo: Kobo
  totalKobo: Kobo
  paymentMethod: PaymentMethod
  paymentStatus: PaymentStatus
  paystackReference?: string
  status: OrderStatus
  events: OrderEvent[]
  createdAt: string
}

/** Public view for the tracking page: no access token, phone masked. */
export type PublicOrder = Omit<Order, 'accessToken' | 'customer'> & { customer: { name: string; phoneLast4: string } }

export const toPublicOrder = ({ accessToken: _token, customer, ...order }: Order): PublicOrder => ({
  ...order,
  customer: { name: customer.name, phoneLast4: customer.phone.slice(-4) },
})

/** Next statuses staff may set from each status. */
export const NEXT_STATUSES: Record<OrderStatus, readonly OrderStatus[]> = {
  pending_payment: ['cancelled'],
  received: ['confirmed', 'cancelled'],
  confirmed: ['preparing', 'cancelled'],
  preparing: ['ready', 'out_for_delivery', 'cancelled'],
  ready: ['completed', 'cancelled'],
  out_for_delivery: ['completed', 'cancelled'],
  completed: [],
  cancelled: [],
}

export const canTransition = (from: OrderStatus, to: OrderStatus) => NEXT_STATUSES[from].includes(to)

/* Copy deck §6: what the customer sees. */
export const CUSTOMER_STATUS_LABEL: Record<OrderStatus, string> = {
  pending_payment: 'Waiting for payment',
  received: 'Order received',
  confirmed: 'Kitchen don see your order',
  preparing: 'Your food dey fire',
  ready: 'Ready for pickup',
  out_for_delivery: 'Rider don carry am',
  completed: 'Enjoy your meal!',
  cancelled: 'Order cancelled',
}

export const STAFF_STATUS_LABEL: Record<OrderStatus, string> = {
  pending_payment: 'Awaiting payment',
  received: 'New',
  confirmed: 'Accepted',
  preparing: 'Preparing',
  ready: 'Ready',
  out_for_delivery: 'Out for delivery',
  completed: 'Completed',
  cancelled: 'Cancelled',
}

/** Nigerian mobile: 0803 123 4567, +234 803 123 4567, 2348031234567 → +2348031234567. */
export const normaliseNigerianPhone = (raw: string): string | null => {
  const digits = raw.replace(/[^\d+]/g, '')
  const match = /^(?:\+?234|0)([789][01]\d{8})$/.exec(digits)
  return match ? `+234${match[1]}` : null
}
