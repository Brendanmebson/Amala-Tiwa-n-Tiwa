import { ADMIN_COOKIE } from '@/server/admin-auth'
import { json } from '@/server/http'

export const POST = async () => {
  const response = json({ ok: true })
  response.cookies.delete(ADMIN_COOKIE)
  return response
}
