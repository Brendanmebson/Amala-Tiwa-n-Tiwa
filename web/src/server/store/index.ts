import 'server-only'
import path from 'node:path'
import { createFileStore } from './file-store'
import { createSupabaseStore } from './supabase-store'
import type { Store } from './types'

let store: Store | null = null

/** Supabase when its env vars are set, otherwise a local JSON file (dev only). */
export const getStore = (): Store => {
  if (store) return store
  const url = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  store = url && key ? createSupabaseStore(url, key) : createFileStore(process.env.LOCAL_STORE_PATH ?? path.join(process.cwd(), '.data', 'store.json'))
  return store
}
