'use client'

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
    <nav aria-label="Menu sections" className="sticky top-16 z-30 border-b border-[#e6a18c] bg-vermilion md:top-20">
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
                  'inline-flex h-11 items-center rounded-full px-4 text-small font-bold transition-[background-color,color] duration-200 ease-out-soft',
                  isActive ? 'bg-ink text-paper' : 'bg-paper text-ink hover:bg-peach',
                )}
              >
                {category.name}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
