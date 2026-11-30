'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Active section = the last one whose top has passed the sticky bars.
 * One rAF-throttled passive scroll listener; cheap enough for a low-end phone.
 */
export const useScrollSpy = (ids: readonly string[], offsetPx: number) => {
  const [active, setActive] = useState(ids[0] ?? '')
  const lockedUntil = useRef(0)
  const key = ids.join(',')

  useEffect(() => {
    let frame = 0
    const measure = () => {
      frame = 0
      if (performance.now() < lockedUntil.current) return
      let current = ids[0] ?? ''
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= offsetPx) current = id
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      setActive(atBottom ? (ids.at(-1) ?? current) : current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }
    const onScrollEnd = () => {
      lockedUntil.current = 0
      onScroll()
    }
    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('scrollend', onScrollEnd)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('scrollend', onScrollEnd)
      cancelAnimationFrame(frame)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, offsetPx])

  /** Pick a tab: hold the highlight while the smooth scroll passes other sections. */
  const pick = useCallback((id: string) => {
    lockedUntil.current = performance.now() + 1200
    setActive(id)
  }, [])

  return [active, pick] as const
}
