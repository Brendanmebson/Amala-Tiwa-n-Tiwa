'use client'

import { useEffect } from 'react'
import { useCart } from '@/stores/cart'

/** Rehydrates the persisted cart after mount so server and client HTML match. */
export const CartHydrator = () => {
  useEffect(() => {
    void useCart.persist.rehydrate()
  }, [])
  return null
}
