import { checkoutSchema } from '@/domain/checkout-schema'
import { normaliseNigerianPhone } from '@/domain/order'
import { getCatalog } from '@/server/catalog'
import { json, problem } from '@/server/http'
import { initializeTransaction, isPaystackConfigured } from '@/server/paystack'
import { placeOrder } from '@/server/place-order'
import { clientIp, rateLimit } from '@/server/rate-limit'
import { getStore } from '@/server/store'

export const POST = async (request: Request) => {
  const body = await request.json().catch(() => null)
  const parsed = checkoutSchema.safeParse(body)
  if (!parsed.success) return problem(400, 'invalid', parsed.error.issues[0]?.message ?? 'Check the form and try again.')

  const ip = clientIp(request.headers)
  const phone = normaliseNigerianPhone(parsed.data.phone) ?? 'invalid'
  if (!rateLimit(`order:ip:${ip}`, 8, 10 * 60_000) || !rateLimit(`order:phone:${phone}`, 5, 10 * 60_000)) {
    return problem(429, 'rate_limited', 'Too many orders in a short time. Wait a few minutes, or order on WhatsApp.')
  }

  const origin = process.env.NEXT_PUBLIC_SITE_URL ?? new URL(request.url).origin
  const result = await placeOrder(parsed.data, {
    store: getStore(),
    catalog: await getCatalog(),
    now: new Date(),
    paystack: {
      configured: isPaystackConfigured(),
      initialize: ({ email, amountKobo, reference, orderNumber, accessToken }) =>
        initializeTransaction({ email, amountKobo, reference, orderNumber, callbackUrl: `${origin}/order/${orderNumber}?k=${encodeURIComponent(accessToken)}&ref=${reference}` }),
    },
  })
  if (!result.ok) return problem(result.status, result.code, result.message)
  const { order, paymentUrl } = result
  return json({ ok: true, number: order.number, token: order.accessToken, paymentUrl, totalKobo: order.totalKobo }, 201)
}
