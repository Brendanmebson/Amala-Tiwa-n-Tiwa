import { json, problem } from '@/server/http'
import { isPaystackConfigured, verifyTransaction } from '@/server/paystack'
import { getStore } from '@/server/store'

/** Fallback when the customer returns before the webhook lands. */
export const GET = async (request: Request) => {
  const reference = new URL(request.url).searchParams.get('reference')
  if (!reference || !isPaystackConfigured()) return problem(400, 'invalid', 'Missing reference')
  const store = getStore()
  const order = await store.getOrderByReference(reference)
  if (!order) return problem(404, 'not_found', 'Unknown reference')
  if (order.paymentStatus === 'paid') return json({ ok: true, paid: true })
  try {
    const transaction = await verifyTransaction(reference)
    if (transaction.status === 'success' && transaction.currency === 'NGN') {
      const result = await store.markPaid(reference, transaction.amountKobo)
      return json({ ok: result.ok, paid: result.ok })
    }
    if (transaction.status === 'failed') await store.markPaymentFailed(reference)
    return json({ ok: true, paid: false, status: transaction.status })
  } catch {
    return problem(502, 'paystack_down', 'Could not reach Paystack')
  }
}
