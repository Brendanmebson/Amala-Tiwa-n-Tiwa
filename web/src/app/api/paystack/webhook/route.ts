import { json, problem } from '@/server/http'
import { verifyPaystackSignature } from '@/server/paystack'
import { getStore } from '@/server/store'

type PaystackEvent = { event: string; data?: { reference?: string; amount?: number; currency?: string; status?: string } }

/**
 * Paystack webhook. Signature first (HMAC-SHA512 over the raw body), then the
 * reference and amount must match the order. Idempotent on reference.
 */
export const POST = async (request: Request) => {
  const raw = await request.text()
  if (!verifyPaystackSignature(raw, request.headers.get('x-paystack-signature'))) return problem(401, 'bad_signature', 'Invalid signature')

  let event: PaystackEvent
  try {
    event = JSON.parse(raw) as PaystackEvent
  } catch {
    return problem(400, 'bad_json', 'Invalid body')
  }
  const reference = event.data?.reference
  if (!reference) return json({ ok: true, ignored: true })

  const store = getStore()
  if (event.event === 'charge.success') {
    if (event.data?.currency && event.data.currency !== 'NGN') return problem(400, 'currency', 'Unexpected currency')
    const result = await store.markPaid(reference, event.data?.amount ?? -1)
    if (!result.ok) return problem(result.reason === 'not_found' ? 404 : 409, result.reason, result.reason)
    return json({ ok: true, number: result.order.number, alreadyPaid: result.alreadyPaid })
  }
  if (event.event === 'charge.failed') await store.markPaymentFailed(reference)
  return json({ ok: true })
}
