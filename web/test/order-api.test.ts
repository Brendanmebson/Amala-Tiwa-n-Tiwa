import { createHmac } from 'node:crypto'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'

/*
 * Integration: real route handlers + real file store in a temp dir.
 * Demo prices on, Paystack secret set, clock fixed inside opening hours.
 */
const SECRET = 'sk_test_integration_secret'
let ordersRoute: typeof import('@/app/api/orders/route')
let webhookRoute: typeof import('@/app/api/paystack/webhook/route')
let getStore: typeof import('@/server/store').getStore

beforeAll(async () => {
  vi.stubEnv('NEXT_PUBLIC_PRICE_MODE', 'demo')
  vi.stubEnv('PAYSTACK_SECRET_KEY', SECRET)
  vi.stubEnv('LOCAL_STORE_PATH', path.join(mkdtempSync(path.join(tmpdir(), 'att-')), 'store.json'))
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-11-23T12:00:00+01:00')) // Monday noon, Lagos
  ordersRoute = await import('@/app/api/orders/route')
  webhookRoute = await import('@/app/api/paystack/webhook/route')
  getStore = (await import('@/server/store')).getStore
})
afterAll(() => {
  vi.useRealTimers()
  vi.unstubAllEnvs()
})

let ip = 0
const postOrder = (body: unknown) =>
  ordersRoute.POST(new Request('http://test.local/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-forwarded-for': `10.0.0.${++ip}` }, body: JSON.stringify(body) }))

const base = {
  branchSlug: 'akesan',
  name: 'Tolu Adebayo',
  phone: '0803 123 4567',
  email: '',
  fulfilment: 'pickup',
  paymentMethod: 'pay_on_delivery',
  lines: [{ itemId: 'amala', optionIds: [], qty: 2 }, { itemId: 'assorted', optionIds: [], qty: 1 }],
}

const signed = (payload: unknown, secret = SECRET) => {
  const raw = JSON.stringify(payload)
  return new Request('http://test.local/api/paystack/webhook', { method: 'POST', body: raw, headers: { 'x-paystack-signature': createHmac('sha512', secret).update(raw).digest('hex') } })
}

describe('POST /api/orders', () => {
  it('re-prices on the server and ignores client totals', async () => {
    const response = await postOrder({ ...base, subtotalKobo: 1, totalKobo: 1 })
    expect(response.status).toBe(201)
    const body = await response.json()
    expect(body.totalKobo).toBe(2 * 300_00 + 300_00)
    const order = await getStore().getOrder(body.number)
    expect(order?.status).toBe('received')
    expect(order?.paymentStatus).toBe('unpaid')
    expect(order?.customer.phone).toBe('+2348031234567')
    expect(body.number).toMatch(/^ATT-2611-\d{4}$/)
  })

  it('refuses unpriced items, bad phones and unknown options', async () => {
    await getStore().updateItem('gbegiri', { priceKobo: 0 })
    expect((await postOrder({ ...base, lines: [{ itemId: 'gbegiri', optionIds: [], qty: 1 }] })).status).toBe(409)
    await getStore().updateItem('gbegiri', { priceKobo: 300_00 })
    expect((await postOrder({ ...base, phone: '12345' })).status).toBe(400)
    expect((await postOrder({ ...base, lines: [{ itemId: 'amala', optionIds: ['xp-caviar'], qty: 1 }] })).status).toBe(409)
  })

  it('refuses sold-out items', async () => {
    await getStore().setSoldOut('akesan', 'assorted', true)
    const response = await postOrder(base)
    expect(response.status).toBe(409)
    expect((await response.json()).code).toBe('item_sold_out')
    await getStore().setSoldOut('akesan', 'assorted', false)
  })

  it('refuses orders when the branch is closed', async () => {
    vi.setSystemTime(new Date('2026-11-23T23:00:00+01:00'))
    const response = await postOrder(base)
    expect(response.status).toBe(409)
    expect((await response.json()).code).toBe('branch_closed')
    vi.setSystemTime(new Date('2026-11-23T12:00:00+01:00'))
  })

  it('adds the zone delivery fee for delivery orders', async () => {
    const response = await postOrder({ ...base, fulfilment: 'delivery', zoneId: 'akesan-demo-near', address: '12 Test Street, by the bus stop' })
    expect(response.status).toBe(201)
    expect((await response.json()).totalKobo).toBe(900_00 + 1_000_00)
  })
})

describe('POST /api/paystack/webhook', () => {
  const createOnlineOrder = async (reference: string) =>
    getStore().createOrder(
      { accessToken: 't', branchSlug: 'akesan', customer: { name: 'A', phone: '+2348031234567' }, fulfilment: 'pickup', lines: [{ itemId: 'amala', name: 'Àmàlà', optionIds: [], optionNames: [], unitKobo: 300_00, qty: 1, totalKobo: 300_00 }], subtotalKobo: 300_00, deliveryFeeKobo: 0, packagingFeeKobo: 0, totalKobo: 300_00, paymentMethod: 'paystack', paymentStatus: 'pending', paystackReference: reference, status: 'pending_payment' },
      'pending_payment',
    )

  it('rejects a bad signature and changes nothing', async () => {
    const order = await createOnlineOrder('ref_bad_sig')
    const response = await webhookRoute.POST(signed({ event: 'charge.success', data: { reference: 'ref_bad_sig', amount: 300_00, currency: 'NGN' } }, 'sk_test_wrong'))
    expect(response.status).toBe(401)
    expect((await getStore().getOrder(order.number))?.paymentStatus).toBe('pending')
  })

  it('rejects a missing signature', async () => {
    const response = await webhookRoute.POST(new Request('http://test.local/x', { method: 'POST', body: '{}' }))
    expect(response.status).toBe(401)
  })

  it('refuses an amount that does not match the order', async () => {
    const order = await createOnlineOrder('ref_wrong_amount')
    const response = await webhookRoute.POST(signed({ event: 'charge.success', data: { reference: 'ref_wrong_amount', amount: 100, currency: 'NGN' } }))
    expect(response.status).toBe(409)
    expect((await getStore().getOrder(order.number))?.paymentStatus).toBe('pending')
  })

  it('marks the order paid and received, idempotently', async () => {
    const order = await createOnlineOrder('ref_ok')
    const event = { event: 'charge.success', data: { reference: 'ref_ok', amount: 300_00, currency: 'NGN' } }
    const first = await webhookRoute.POST(signed(event))
    expect(first.status).toBe(200)
    const second = await webhookRoute.POST(signed(event))
    expect((await second.json()).alreadyPaid).toBe(true)
    const saved = await getStore().getOrder(order.number)
    expect(saved?.paymentStatus).toBe('paid')
    expect(saved?.status).toBe('received')
    expect(saved?.events.filter((e) => e.status === 'received')).toHaveLength(1)
  })
})
