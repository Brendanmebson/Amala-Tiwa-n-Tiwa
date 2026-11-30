import 'server-only'

/*
 * Fixed-window limiter in process memory. Good enough for one instance;
 * on multi-instance hosting it limits per instance (documented in README).
 */
const hits = new Map<string, { count: number; resetAt: number }>()

export const rateLimit = (key: string, limit: number, windowMs: number) => {
  const now = Date.now()
  const entry = hits.get(key)
  if (!entry || entry.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + windowMs })
    return true
  }
  entry.count += 1
  return entry.count <= limit
}

export const clientIp = (headers: Headers) => headers.get('x-forwarded-for')?.split(',')[0]?.trim() || headers.get('x-real-ip') || 'unknown'
