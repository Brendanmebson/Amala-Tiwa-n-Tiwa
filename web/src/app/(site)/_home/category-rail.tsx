'use client'

import Image from 'next/image'
import Link from 'next/link'
import { CupSoda } from 'lucide-react'
import { useEffect, useRef, useState, type FC } from 'react'
import { ArrowIcon } from '@/components/atoms/icons'
import { cn } from '@/lib/cn'

export type RailEntry = {
  slug: string
  name: string
  image?: { src: string; alt: string }
}

const RailItem: FC<{ entry: RailEntry; hidden?: boolean }> = ({ entry, hidden }) => (
  <li className="shrink-0 snap-start" aria-hidden={hidden || undefined}>
    <Link href={`/menu#${entry.slug}`} tabIndex={hidden ? -1 : undefined} className="group flex w-20 flex-col items-center gap-2 sm:w-28 md:w-32">
      <span className="relative size-16 overflow-hidden rounded-full bg-peach transition-transform duration-200 ease-out-soft group-hover:-translate-y-1 sm:size-20 md:size-24">
        {entry.image ? (
          <Image quality={90} src={entry.image.src} alt={hidden ? '' : entry.image.alt} fill sizes="96px" className="object-cover" />
        ) : (
          <span className="grid size-full place-items-center text-ink-deep">
            <CupSoda aria-hidden className="size-1/2" strokeWidth={1.75} />
          </span>
        )}
      </span>
      <span className="text-center font-chunky text-xs leading-tight text-paper group-hover:text-ink sm:text-small">{entry.name}</span>
    </Link>
  </li>
)

/** Phones: a native swipe row that repeats forever. It jumps back to the middle copy at each end, so it never stops. */
const LoopRail: FC<{ entries: readonly RailEntry[]; className?: string }> = ({ entries, className }) => {
  const railRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const rail = railRef.current
    if (rail) rail.scrollLeft = rail.scrollWidth / 3
  }, [])

  const keepLooping = () => {
    const rail = railRef.current
    if (!rail) return
    const copyWidth = rail.scrollWidth / 3
    if (rail.scrollLeft < copyWidth * 0.5) rail.scrollLeft += copyWidth
    else if (rail.scrollLeft > copyWidth * 1.5) rail.scrollLeft -= copyWidth
  }

  return (
    <ul
      ref={railRef}
      onScroll={keepLooping}
      className={cn('no-scrollbar flex snap-x snap-proximity gap-2 overflow-x-auto px-3 py-2', className)}
    >
      {[0, 1, 2].flatMap((copy) =>
        entries.map((entry) => <RailItem key={`${copy}-${entry.slug}`} entry={entry} hidden={copy !== 1} />),
      )}
    </ul>
  )
}

/** Tablets and up: a centred row; the arrows move it one category at a time, wrapping at the ends. */
const ArrowRail: FC<{ entries: readonly RailEntry[] }> = ({ entries }) => {
  const [start, setStart] = useState(0)
  const visible = [...entries.slice(start), ...entries.slice(0, start)]
  const step = (direction: 1 | -1) => setStart((current) => (current + direction + entries.length) % entries.length)

  return (
    <div className="mx-auto flex w-full max-w-[78rem] items-center gap-4 px-8">
      <button
        type="button"
        aria-label="Previous categories"
        onClick={() => step(-1)}
        className="grid size-11 shrink-0 place-items-center rounded-full border-2 border-paper text-paper transition-colors hover:bg-paper/15"
      >
        <ArrowIcon className="size-5 rotate-180" />
      </button>
      <ul className="flex min-w-0 flex-1 justify-center gap-6 overflow-hidden py-2">
        {visible.map((entry) => (
          <RailItem key={entry.slug} entry={entry} />
        ))}
      </ul>
      <button
        type="button"
        aria-label="Next categories"
        onClick={() => step(1)}
        className="grid size-11 shrink-0 place-items-center rounded-full bg-gbegiri text-ink transition-colors hover:bg-gbegiri/85"
      >
        <ArrowIcon className="size-5" />
      </button>
    </div>
  )
}

export const CategoryRail: FC<{ entries: readonly RailEntry[] }> = ({ entries }) => (
  <>
    <LoopRail entries={entries} className="md:hidden" />
    <div className="hidden md:block">
      <ArrowRail entries={entries} />
    </div>
  </>
)
