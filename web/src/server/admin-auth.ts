import 'server-only'
import { createHmac, timingSafeEqual } from 'node:crypto'
import { cookies } from 'next/headers'

/*
 * Staff session: a signed, httpOnly cookie. Password comes from ADMIN_PASSWORD.
 * Supabase Auth with per-branch staff profiles is the production upgrade
 * (schema + RLS already in the migration); see README.
 */
export const ADMIN_COOKIE = 'att_staff'
const MAX_AGE_S = 60 * 60 * 12

export type StaffSession = { name: string; exp: number }

const secret = () => process.env.ADMIN_SESSION_SECRET ?? ''
export const isAdminConfigured = () => Boolean(process.env.ADMIN_PASSWORD && secret().length >= 32)

const sign = (payload: string) => createHmac('sha256', secret()).update(payload).digest('base64url')

const safeEqual = (a: string, b: string) => {
  const left = Buffer.from(a)
  const right = Buffer.from(b)
  return left.length === right.length && timingSafeEqual(left, right)
}

export const checkPassword = (password: string) => isAdminConfigured() && safeEqual(password, process.env.ADMIN_PASSWORD ?? '')

export const createSessionToken = (name: string) => {
  const payload = Buffer.from(JSON.stringify({ name, exp: Date.now() + MAX_AGE_S * 1000 } satisfies StaffSession)).toString('base64url')
  return { token: `${payload}.${sign(payload)}`, maxAge: MAX_AGE_S }
}

export const readSessionToken = (token: string | undefined): StaffSession | null => {
  if (!token || !isAdminConfigured()) return null
  const [payload, signature] = token.split('.')
  if (!payload || !signature || !safeEqual(signature, sign(payload))) return null
  try {
    const session = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as StaffSession
    return session.exp > Date.now() ? session : null
  } catch {
    return null
  }
}

export const getStaffSession = async () => readSessionToken((await cookies()).get(ADMIN_COOKIE)?.value)
