import { z } from 'zod'
import { json, problem } from '@/server/http'
import { clientIp, rateLimit } from '@/server/rate-limit'
import { getStore } from '@/server/store'

const schema = z.object({ number: z.string().trim().toUpperCase().regex(/^ATT-\d{4}-\d{4,}$/), phoneLast4: z.string().regex(/^\d{4}$/) })

/** Order number + last 4 phone digits → tracking link. Rate-limited against guessing. */
export const POST = async (request: Request) => {
  if (!rateLimit(`lookup:${clientIp(request.headers)}`, 10, 10 * 60_000)) return problem(429, 'rate_limited', 'Too many tries. Wait a few minutes.')
  const parsed = schema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) return problem(400, 'invalid', 'Check the order number (like ATT-2611-0042) and the last 4 digits of your phone.')
  const order = await getStore().getOrder(parsed.data.number)
  if (!order || order.customer.phone.slice(-4) !== parsed.data.phoneLast4) return problem(404, 'not_found', 'We no find an order with those details.')
  return json({ ok: true, number: order.number, token: order.accessToken })
}
