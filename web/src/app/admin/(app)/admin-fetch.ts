'use client'

/** POST JSON to an admin route. Redirects to login when the session ran out. */
export const adminPost = async (url: string, body: unknown): Promise<{ ok: boolean; message?: string }> => {
  const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).catch(() => null)
  if (response?.status === 401) {
    window.location.assign('/admin/login')
    return { ok: false, message: 'Signed out' }
  }
  const json = (await response?.json().catch(() => null)) as { ok: boolean; message?: string } | null
  return json ?? { ok: false, message: 'Could not save. Check your connection.' }
}
