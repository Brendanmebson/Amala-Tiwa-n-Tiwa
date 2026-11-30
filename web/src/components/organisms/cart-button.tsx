'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { BagIcon } from '@/components/atoms/icons'
import { useCartSummary } from '@/hooks/use-cart-summary'
import { useCart } from '@/stores/cart'

/** Cart button. On add it bumps once. */
export const CartButton = () => {
  const { count } = useCartSummary()
  const addTick = useCart((state) => state.addTick)
  const [bumping, setBumping] = useState(false)
  const first = useRef(true)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    setBumping(true)
    const timer = window.setTimeout(() => setBumping(false), 320)
    return () => window.clearTimeout(timer)
  }, [addTick])

  return (
    <Link
      href="/cart"
      aria-label={count > 0 ? `Cart, ${count} item${count === 1 ? '' : 's'}` : 'Cart, empty'}
      className="relative grid size-12 place-items-center rounded-full bg-peach text-ata transition-transform duration-150 active:scale-[0.94]"
      style={bumping ? { animation: 'cart-bump 300ms var(--ease-spring)' } : undefined}
    >
      <BagIcon className="relative size-5.5" />
      {count > 0 ? (
        <span className="tabular absolute -right-1 -top-1 grid h-5.5 min-w-5.5 place-items-center rounded-full bg-ata px-1 text-[0.75rem] font-bold text-paper">{count}</span>
      ) : null}
    </Link>
  )
}
