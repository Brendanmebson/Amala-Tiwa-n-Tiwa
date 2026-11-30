import type { BranchSettings } from '@/domain/branch-settings'
import type { Order, OrderStatus } from '@/domain/order'

export type ItemOverride = { priceKobo?: number; active?: boolean }
export type OptionOverride = { priceKobo?: number; active?: boolean }

export type CatalogSettings = {
  items: Record<string, ItemOverride>
  options: Record<string, OptionOverride>
  /** branchSlug → item ids finished for today. */
  soldOut: Record<string, string[]>
  branches: Record<string, Partial<BranchSettings>>
}

export type NewOrder = Omit<Order, 'id' | 'number' | 'events' | 'createdAt'>

export type BulkEnquiry = {
  id: string
  name: string
  phone: string
  eventDate: string
  guests: number
  branchSlug?: string
  details: string
  createdAt: string
}

export type MarkPaidResult =
  | { ok: true; order: Order; alreadyPaid: boolean }
  | { ok: false; reason: 'not_found' | 'amount_mismatch' }

/** Everything the app persists. File store for local dev, Supabase in production. */
export type Store = {
  readonly kind: 'file' | 'supabase'
  getCatalogSettings: () => Promise<CatalogSettings>
  updateItem: (itemId: string, patch: ItemOverride) => Promise<void>
  updateOption: (optionId: string, patch: OptionOverride) => Promise<void>
  setSoldOut: (branchSlug: string, itemId: string, soldOut: boolean) => Promise<void>
  updateBranch: (branchSlug: string, patch: Partial<BranchSettings>) => Promise<void>

  createOrder: (order: NewOrder, initialStatus: OrderStatus) => Promise<Order>
  getOrder: (number: string) => Promise<Order | null>
  getOrderByReference: (reference: string) => Promise<Order | null>
  listOrders: (filter: { branchSlug?: string; sinceIso?: string }) => Promise<Order[]>
  setStatus: (number: string, status: OrderStatus, meta: { by?: string; note?: string }) => Promise<Order | null>
  /** Idempotent on reference. Amount must match the order total exactly. */
  markPaid: (reference: string, amountKobo: number) => Promise<MarkPaidResult>
  markPaymentFailed: (reference: string) => Promise<void>

  addBulkEnquiry: (enquiry: Omit<BulkEnquiry, 'id' | 'createdAt'>) => Promise<BulkEnquiry>
  listBulkEnquiries: () => Promise<BulkEnquiry[]>
}
