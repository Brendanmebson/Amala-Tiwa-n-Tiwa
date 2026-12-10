'use client'

import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import Link from 'next/link'
import { useEffect, useRef, useState, type FC } from 'react'
import { ChevronIcon } from '@/components/atoms/icons'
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

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {count > 0 ? (
          <motion.div
            key="cart-bar"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] } }}
            exit={{ opacity: 0, y: 12, transition: { duration: 0.16, ease: 'easeIn' } }}
            className="pointer-events-none fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-30 px-3 pb-3 md:bottom-6 md:left-auto md:right-6 md:w-96 md:p-0"
          >
            <Link
              href="/cart"
              className="pointer-events-auto flex h-14 items-center justify-between gap-3 rounded-full bg-ata pl-6 pr-2 text-paper shadow-float transition-transform duration-150 ease-out-soft active:scale-[0.98]"
              style={bump ? { animation: 'cart-bump 300ms var(--ease-spring)' } : undefined}
            >
              <span className="tabular font-bold" aria-live="polite">
                {pluralise(count, 'item')} · {formatNaira(subtotalKobo)}
              </span>
              <span className="inline-flex h-10 items-center gap-1 rounded-full bg-paper pl-4 pr-3 text-small font-bold text-ata">
                View cart <ChevronIcon className="size-4" />
              </span>
            </Link>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </MotionConfig>
  )
}
