import type { FC } from 'react'
import { categories } from '@/content/menu'
import { getCatalog } from '@/server/catalog'
import { CategoryRail, type RailEntry } from './category-rail'

/** Under the hero: one round photo per menu category, scrollable with arrows. */
export const CategoryStrip: FC = async () => {
  const catalog = await getCatalog()
  const entries: RailEntry[] = categories.map((category) => {
    const photo = catalog.items.find((item) => item.category === category.slug && item.image)?.image
    return { slug: category.slug, name: category.name, image: photo }
  })
  return (
    <section aria-label="Menu categories" className="flex flex-col justify-center bg-vermilion py-6 md:py-8 lg:py-16">
      <CategoryRail entries={entries} />
    </section>
  )
}
