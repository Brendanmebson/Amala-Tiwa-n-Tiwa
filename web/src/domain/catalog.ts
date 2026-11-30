import type { BranchWithSettings } from './branch-settings'
import type { PriceCatalog } from './pricing'
import type { Category, MenuItem, ModifierGroup } from './types'

/** Everything the storefront needs, already merged with staff edits. Serialisable. */
export type Catalog = {
  categories: readonly Category[]
  /** Every seeded item, including inactive ones (admin needs them). */
  items: readonly MenuItem[]
  groups: readonly ModifierGroup[]
  branches: readonly BranchWithSettings[]
  soldOut: Readonly<Record<string, readonly string[]>>
  demo: boolean
}

export const activeItems = (catalog: Catalog) => catalog.items.filter((item) => item.active)

export const isSoldOut = (catalog: Catalog, branchSlug: string | null | undefined, itemId: string) =>
  Boolean(branchSlug && catalog.soldOut[branchSlug]?.includes(itemId))

export const toPriceCatalog = (catalog: Catalog): PriceCatalog => {
  const items = new Map(catalog.items.map((item) => [item.id, item]))
  const groups = new Map(catalog.groups.map((group) => [group.id, group]))
  return {
    findItem: (id) => items.get(id),
    groupsForItem: (item) => item.modifierGroupIds.flatMap((id) => groups.get(id) ?? []),
  }
}

export const findBranchIn = (catalog: Catalog, slug: string | null | undefined) => catalog.branches.find((branch) => branch.slug === slug) ?? null
