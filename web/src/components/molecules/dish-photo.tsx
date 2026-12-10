import Image from 'next/image'
import type { FC } from 'react'
import { cn } from '@/lib/cn'
import type { CategorySlug, MenuItem } from '@/domain/types'

type DishPhotoProps = {
  item: Pick<MenuItem, 'name' | 'image'> & { category?: CategorySlug }
  sizes: string
  priority?: boolean
  className?: string
}

/* Simple line glyphs per category, for dishes still waiting on a photo. */
const FISH = /croaker|tilapia|titus|panla|fish/i

const glyphFor = (name: string, category?: string) => {
  if (category === 'proteins' && FISH.test(name)) return GLYPHS.fish
  if (category === 'proteins' && /^egg/i.test(name)) return GLYPHS.egg
  return GLYPHS[category ?? 'combos'] ?? GLYPHS.combos
}

const GLYPHS: Record<string, string> = {
  swallow: 'M6 30h36M10 30c0-9 6-16 14-16s14 7 14 16M17 22c2-3 4-4 7-4',
  soups: 'M6 24h36c0 9-8 16-18 16S6 33 6 24ZM18 18c-2-3 2-5 0-8M24 18c-2-3 2-5 0-8M30 18c-2-3 2-5 0-8',
  proteins: 'M29 9c6 0 10 5 10 10 0 7-7 11-13 11l-9 9c-2 2-5 1-5-2-3 0-4-3-2-5l9-9c0-7 4-14 10-14Z',
  'rice-mains': 'M6 26h36c0 8-8 14-18 14S6 34 6 26ZM10 26c1-7 7-11 14-11s13 4 14 11M18 19l1 1M25 17l1 1M31 20l1 1',
  sides: 'M24 8c9 6 13 14 10 22-2 6-8 10-14 9M24 8c-9 6-13 14-10 22M24 8v31',
  drinks: 'M20 6h8v6l3 5v23a2 2 0 0 1-2 2H19a2 2 0 0 1-2-2V17l3-5V6ZM17 24h14',
  fish: 'M6 24c6-8 14-11 22-9 4 1 7 4 9 9-2 5-5 8-9 9-8 2-16-1-22-9ZM37 24l6-6v12l-6-6ZM28 22v.01',
  egg: 'M24 7c-7 0-13 11-13 20a13 13 0 0 0 26 0c0-9-6-20-13-20Z',
  combos: 'M6 28h36c0 7-8 12-18 12S6 35 6 28ZM12 28c0-6 5-11 12-11s12 5 12 11',
}

/** Real photo in a rounded box, or a quiet branded placeholder. Never an AI image. */
export const DishPhoto: FC<DishPhotoProps> = ({ item, sizes, priority = false, className }) => (
  <div className={cn('relative aspect-square overflow-hidden rounded-2xl', className)}>
    {item.image ? (
      <div className="absolute inset-0 bg-peach">
        <Image quality={90} src={item.image.src} alt={item.image.alt} fill sizes={sizes} priority={priority} className="object-cover transition-transform duration-500 ease-out-soft group-hover:scale-[1.04]" />
      </div>
    ) : (
      <div className="absolute inset-0 grid place-items-center bg-[linear-gradient(145deg,var(--color-peach),var(--color-peach-deep))]">
        <svg viewBox="0 0 48 48" aria-hidden className="w-[38%] text-halo/80" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d={glyphFor(item.name, item.category)} />
        </svg>
        <span className="sr-only">No photo yet for {item.name}</span>
      </div>
    )}
  </div>
)
