'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type FC } from 'react'
import { useCartSummary } from '@/hooks/use-cart-summary'
import { formatNaira, pluralise } from '@/lib/format'
import { useCart } from '@/stores/cart'

/** "3 items · ₦6,500 · View cart": sits above the bottom nav and bumps on add. */
export const FloatingCartBar: FC = () => {
  const { count, subtotalKobo } = useCartSummary()
  const addTick = useCart((state) => state.addTick)
  const [bump, setBump] = useState(false)
  const first = useRef(true)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    setBump(true)
    const timer = window.setTimeout(() => setBump(false), 320)
    return () => window.clearTimeout(timer)
  }, [addTick])

  if (count === 0) return null
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-30 px-3 pb-3 md:bottom-6 md:left-auto md:right-6 md:w-96 md:p-0" style={{ animation: 'pop-in 240ms var(--ease-out-soft)' }}>
      <Link
        href="/cart"
        className="pointer-events-auto flex h-14 items-center justify-between gap-3 rounded-full bg-ata pl-6 pr-2 text-paper shadow-float transition-transform duration-150 ease-out-soft active:scale-[0.98]"
        style={bump ? { animation: 'cart-bump 300ms var(--ease-spring)' } : undefined}
      >
        <span className="tabular font-bold" aria-live="polite">
          {pluralise(count, 'item')} · {formatNaira(subtotalKobo)}
        </span>
        <span className="inline-flex h-10 items-center rounded-full bg-paper px-4 text-small font-bold text-ata">View cart</span>
      </Link>
    </div>
  )
}
