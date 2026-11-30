'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/**
 * Adds data-shown to [data-reveal] elements as they scroll in.
 * Elements already in view on first paint are shown at once (no enter
 * animation above the fold). Without JS, a <noscript> style shows everything.
 */
export const RevealObserver = () => {
  const pathname = usePathname()
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-shown])'))
    const fold = window.innerHeight
    targets.forEach((el) => {
      if (el.getBoundingClientRect().top < fold) {
        el.style.transition = 'none'
        el.dataset.shown = ''
        requestAnimationFrame(() => el.style.removeProperty('transition'))
      }
    })
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          ;(entry.target as HTMLElement).dataset.shown = ''
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    targets.forEach((el) => {
      if (!('shown' in el.dataset)) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [pathname])
  return null
}
