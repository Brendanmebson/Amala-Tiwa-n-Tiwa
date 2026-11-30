import 'server-only'
import { getStaffSession } from './admin-auth'
import { problem } from './http'

/** Returns the session, or a 401 response to return as-is. */
export const requireStaff = async () => {
  const session = await getStaffSession()
  return session ? { session, denied: null } : { session: null, denied: problem(401, 'unauthorised', 'Sign in again.') }
}
