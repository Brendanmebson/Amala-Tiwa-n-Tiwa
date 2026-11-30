'use client'

import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { lineKey } from '@/domain/pricing'
import type { CartLine } from '@/domain/types'

const MAX_QTY = 50

type CartState = {
  lines: CartLine[]
  branchSlug: string | null
  /** Increments on every add, so the cart bubble can replay its bump. */
  addTick: number
}

type CartActions = {
  add: (input: { itemId: string; optionIds: readonly string[]; qty: number; note?: string }) => void
  setQty: (key: string, qty: number) => void
  remove: (key: string) => void
  clear: () => void
  setBranch: (slug: string) => void
}

/** localStorage can throw (Safari private mode, full quota): fall back to memory. */
const safeStorage = createJSONStorage<Pick<CartState, 'lines' | 'branchSlug'>>(() => {
  try {
    const probe = '__att_probe__'
    window.localStorage.setItem(probe, probe)
    window.localStorage.removeItem(probe)
    return window.localStorage
  } catch {
    const memory = new Map<string, string>()
    return {
      getItem: (key) => memory.get(key) ?? null,
      setItem: (key, value) => void memory.set(key, value),
      removeItem: (key) => void memory.delete(key),
    }
  }
})

const clampQty = (qty: number) => Math.max(0, Math.min(MAX_QTY, Math.floor(qty)))

export const useCart = create<CartState & CartActions>()(
  persist(
    (set) => ({
      lines: [],
      branchSlug: null,
      addTick: 0,
      add: ({ itemId, optionIds, qty, note }) =>
        set((state) => {
          const key = lineKey(itemId, optionIds)
          const existing = state.lines.find((line) => line.key === key)
          const lines = existing
            ? state.lines.map((line) => (line.key === key ? { ...line, qty: clampQty(line.qty + qty), note: note || line.note } : line))
            : [...state.lines, { key, itemId, optionIds: [...optionIds], qty: clampQty(qty), note }]
          return { lines, addTick: state.addTick + 1 }
        }),
      setQty: (key, qty) =>
        set((state) => ({
          lines: clampQty(qty) === 0 ? state.lines.filter((line) => line.key !== key) : state.lines.map((line) => (line.key === key ? { ...line, qty: clampQty(qty) } : line)),
        })),
      remove: (key) => set((state) => ({ lines: state.lines.filter((line) => line.key !== key) })),
      clear: () => set({ lines: [] }),
      setBranch: (branchSlug) => set({ branchSlug }),
    }),
    {
      name: 'att-cart-v1',
      storage: safeStorage,
      partialize: ({ lines, branchSlug }) => ({ lines, branchSlug }),
      skipHydration: true,
    },
  ),
)
