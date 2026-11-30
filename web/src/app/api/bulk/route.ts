import { bulkSchema } from '@/domain/bulk-schema'
import { normaliseNigerianPhone } from '@/domain/order'
import { isBulkEnabled } from '@/lib/features'
import { json, problem } from '@/server/http'
import { clientIp, rateLimit } from '@/server/rate-limit'
import { getStore } from '@/server/store'


export const POST = async (request: Request) => {
  if (!isBulkEnabled()) return problem(404, 'off', 'Not available')
  if (!rateLimit(`bulk:${clientIp(request.headers)}`, 5, 60 * 60_000)) return problem(429, 'rate_limited', 'Too many requests. Message us on WhatsApp instead.')
  const parsed = bulkSchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) return problem(400, 'invalid', parsed.error.issues[0]?.message ?? 'Check the form.')
  const phone = normaliseNigerianPhone(parsed.data.phone)!
  await getStore().addBulkEnquiry({ ...parsed.data, phone, branchSlug: parsed.data.branchSlug || undefined })
  return json({ ok: true }, 201)
}
