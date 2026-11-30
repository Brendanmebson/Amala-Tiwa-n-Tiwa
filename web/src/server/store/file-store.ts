import { randomUUID } from 'node:crypto'
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import path from 'node:path'
import type { Order } from '@/domain/order'
import { formatOrderNumber, monthKey } from './order-number'
import type { BulkEnquiry, CatalogSettings, Store } from './types'

type FileData = {
  settings: CatalogSettings
  orders: Order[]
  sequences: Record<string, number>
  bulk: BulkEnquiry[]
}

const empty = (): FileData => ({
  settings: { items: {}, options: {}, soldOut: {}, branches: {} },
  orders: [],
  sequences: {},
  bulk: [],
})

/**
 * Local development store: one JSON file, writes serialised through a promise
 * chain and replaced atomically. Not for serverless production (read-only FS):
 * set the Supabase env vars there.
 */
export const createFileStore = (filePath: string): Store => {
  let queue: Promise<unknown> = Promise.resolve()

  const load = async (): Promise<FileData> => {
    try {
      return { ...empty(), ...(JSON.parse(await readFile(filePath, 'utf8')) as Partial<FileData>) }
    } catch {
      return empty()
    }
  }

  const save = async (data: FileData) => {
    await mkdir(path.dirname(filePath), { recursive: true })
    const temp = `${filePath}.${process.pid}.tmp`
    await writeFile(temp, JSON.stringify(data, null, 1))
    await rename(temp, filePath)
  }

  /** Read-modify-write under a single in-process lock. */
  const mutate = <T>(fn: (data: FileData) => T | Promise<T>): Promise<T> => {
    const run = queue.then(async () => {
      const data = await load()
      const result = await fn(data)
      await save(data)
      return result
    })
    queue = run.catch(() => undefined)
    return run
  }

  const read = async () => {
    await queue
    return load()
  }

  return {
    kind: 'file',
    getCatalogSettings: async () => (await read()).settings,
    updateItem: (itemId, patch) => mutate((data) => void (data.settings.items[itemId] = { ...data.settings.items[itemId], ...patch })),
    updateOption: (optionId, patch) => mutate((data) => void (data.settings.options[optionId] = { ...data.settings.options[optionId], ...patch })),
    setSoldOut: (branchSlug, itemId, soldOut) =>
      mutate((data) => {
        const current = new Set(data.settings.soldOut[branchSlug] ?? [])
        if (soldOut) current.add(itemId)
        else current.delete(itemId)
        data.settings.soldOut[branchSlug] = [...current]
      }),
    updateBranch: (branchSlug, patch) => mutate((data) => void (data.settings.branches[branchSlug] = { ...data.settings.branches[branchSlug], ...patch })),

    createOrder: (input, initialStatus) =>
      mutate((data) => {
        const now = new Date()
        const key = monthKey(now)
        const sequence = (data.sequences[key] ?? 0) + 1
        data.sequences[key] = sequence
        const order: Order = { ...input, id: randomUUID(), number: formatOrderNumber(now, sequence), status: initialStatus, events: [{ status: initialStatus, at: now.toISOString() }], createdAt: now.toISOString() }
        data.orders.push(order)
        return order
      }),
    getOrder: async (number) => (await read()).orders.find((order) => order.number === number) ?? null,
    getOrderByReference: async (reference) => (await read()).orders.find((order) => order.paystackReference === reference) ?? null,
    listOrders: async ({ branchSlug, sinceIso }) =>
      (await read()).orders
        .filter((order) => (!branchSlug || order.branchSlug === branchSlug) && (!sinceIso || order.createdAt >= sinceIso))
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    setStatus: (number, status, { by, note }) =>
      mutate((data) => {
        const order = data.orders.find((candidate) => candidate.number === number)
        if (!order) return null
        order.status = status
        order.events.push({ status, at: new Date().toISOString(), by, note })
        return order
      }),
    markPaid: (reference, amountKobo) =>
      mutate((data) => {
        const order = data.orders.find((candidate) => candidate.paystackReference === reference)
        if (!order) return { ok: false as const, reason: 'not_found' as const }
        if (order.totalKobo !== amountKobo) return { ok: false as const, reason: 'amount_mismatch' as const }
        if (order.paymentStatus === 'paid') return { ok: true as const, order, alreadyPaid: true }
        order.paymentStatus = 'paid'
        if (order.status === 'pending_payment') {
          order.status = 'received'
          order.events.push({ status: 'received', at: new Date().toISOString(), note: 'Payment confirmed' })
        }
        return { ok: true as const, order, alreadyPaid: false }
      }),
    markPaymentFailed: (reference) =>
      mutate((data) => {
        const order = data.orders.find((candidate) => candidate.paystackReference === reference)
        if (order && order.paymentStatus === 'pending') order.paymentStatus = 'failed'
      }),

    addBulkEnquiry: (enquiry) =>
      mutate((data) => {
        const saved: BulkEnquiry = { ...enquiry, id: randomUUID(), createdAt: new Date().toISOString() }
        data.bulk.push(saved)
        return saved
      }),
    listBulkEnquiries: async () => (await read()).bulk.slice().reverse(),
  }
}
