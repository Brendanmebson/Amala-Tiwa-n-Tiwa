'use client'

import { MotionConfig, motion } from 'motion/react'
import { useEffect, useRef, type FC } from 'react'
import type { Category } from '@/domain/types'
import { cn } from '@/lib/cn'

type CategoryTabsProps = { categories: readonly Category[]; active: string; onPick: (slug: string) => void }

/** Sticky, horizontally scrolling, scroll-spy highlighted. 44px chips. */
export const CategoryTabs: FC<CategoryTabsProps> = ({ categories, active, onPick }) => {
  const listRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const chip = listRef.current?.querySelector<HTMLElement>(`[data-slug="${active}"]`)
    const list = listRef.current
    if (!chip || !list) return
    const target = chip.offsetLeft - list.clientWidth / 2 + chip.clientWidth / 2
    list.scrollTo({ left: target, behavior: 'smooth' })
  }, [active])

  return (
    <nav aria-label="Menu sections" className="sticky top-16 z-30 border-b border-line bg-paper md:top-20">
      <MotionConfig reducedMotion="user">
      <ul ref={listRef} className="no-scrollbar mx-auto flex max-w-[78rem] gap-2 overflow-x-auto px-4 py-2.5 md:px-8">
        {categories.map((category) => {
          const isActive = category.slug === active
          return (
            <li key={category.slug} data-slug={category.slug} className="shrink-0">
              <a
                href={`#${category.slug}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={(event) => {
                  event.preventDefault()
                  onPick(category.slug)
                }}
                className={cn(
                  'relative isolate inline-flex h-11 items-center rounded-full bg-peach px-4 text-small font-bold transition-[background-color,color] duration-200 ease-out-soft',
                  isActive ? 'text-paper' : 'text-ink hover:bg-peach-deep',
                )}
              >
                {/* One pill that slides between chips as the scroll-spy moves. */}
                {isActive ? (
                  <motion.span
                    layoutId="category-pill"
                    aria-hidden
                    className="absolute inset-0 -z-10 rounded-full bg-ata"
                    transition={{ type: 'spring', bounce: 0, duration: 0.35 }}
                  />
                ) : null}
                {category.name}
              </a>
            </li>
          )
        })}
      </ul>
      </MotionConfig>
    </nav>
  )
}
