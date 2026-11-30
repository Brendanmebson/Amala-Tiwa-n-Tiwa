import { z } from 'zod'
import { ADMIN_COOKIE, checkPassword, createSessionToken, isAdminConfigured } from '@/server/admin-auth'
import { json, problem } from '@/server/http'
import { clientIp, rateLimit } from '@/server/rate-limit'

const schema = z.object({ name: z.string().trim().min(2).max(40), password: z.string().min(1).max(200) })

export const POST = async (request: Request) => {
  if (!isAdminConfigured()) return problem(503, 'not_configured', 'Admin is not set up. Set ADMIN_PASSWORD and ADMIN_SESSION_SECRET.')
  if (!rateLimit(`login:${clientIp(request.headers)}`, 8, 15 * 60_000)) return problem(429, 'rate_limited', 'Too many tries. Wait 15 minutes.')
  const parsed = schema.safeParse(await request.json().catch(() => null))
  if (!parsed.success || !checkPassword(parsed.data.password)) return problem(401, 'wrong', 'Name or password is wrong.')
  const { token, maxAge } = createSessionToken(parsed.data.name)
  const response = json({ ok: true })
  response.cookies.set(ADMIN_COOKIE, token, { httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production', path: '/', maxAge })
  return response
}
