'use client'

import { useMemo } from 'react'
import { useCatalog } from '@/components/organisms/catalog-provider'
import { itemCount, priceLines, subtotalKobo } from '@/domain/pricing'
import { useCart } from '@/stores/cart'

/** Cart lines re-priced against the live catalog. Lines that became unorderable drop out. */
export const useCartSummary = () => {
  const lines = useCart((state) => state.lines)
  const { priceCatalog } = useCatalog()
  return useMemo(() => {
    const priced = priceLines(lines, priceCatalog)
    return { lines: priced, count: itemCount(priced), subtotalKobo: subtotalKobo(priced), droppedCount: lines.length - priced.length }
  }, [lines, priceCatalog])
}
