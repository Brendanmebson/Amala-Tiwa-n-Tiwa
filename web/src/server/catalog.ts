import 'server-only'
import { cache } from 'react'
import { branches as branchContent } from '@/content/branches'
import { categories, isDemoPricing, menuItems, modifierGroups } from '@/content/menu'
import type { BranchSettings, BranchWithSettings } from '@/domain/branch-settings'
import type { Catalog } from '@/domain/catalog'
import { getStore } from './store'

/* Test builds only: a sample zone so the delivery flow can be exercised. Never shipped. */
const DEMO_ZONES = [{ id: 'demo-near', name: 'Within 3 km (test zone)', feeKobo: 1_000_00, etaMinutes: 40, active: true }]

const defaultsFor = (slug: string): BranchSettings => {
  const content = branchContent.find((branch) => branch.slug === slug)
  return {
    hours: content!.hours,
    hoursConfirmed: content!.hoursConfirmed,
    acceptsOnlineOrders: true,
    allowsPayOnDelivery: true,
    minOrderKobo: 0,
    packagingFeeKobo: 0,
    zones: isDemoPricing ? DEMO_ZONES.map((zone) => ({ ...zone, id: `${slug}-${zone.id}` })) : [],
  }
}

/** Content + staff edits from the store. Cached per request. */
export const getCatalog = cache(async (): Promise<Catalog> => {
  const settings = await getStore().getCatalogSettings()
  const items = menuItems.map((item) => {
    const override = settings.items[item.id]
    return {
      ...item,
      basePriceKobo: override?.priceKobo ?? item.basePriceKobo,
      active: override?.active ?? item.active,
    }
  })
  const itemPrice = new Map(items.map((item) => [item.id, item.basePriceKobo]))
  const groups = modifierGroups.map((group) => ({
    ...group,
    options: group.options.map((option) => {
      const override = settings.options[option.id]
      const linked = option.priceRef ? itemPrice.get(option.priceRef) : undefined
      const priceKobo = override?.priceKobo ?? linked ?? option.priceKobo
      return { ...option, priceKobo, available: (override?.active ?? true) && (!option.extra || priceKobo > 0) }
    }),
  }))
  const branches: BranchWithSettings[] = branchContent.map((branch) => ({ ...branch, ...defaultsFor(branch.slug), ...settings.branches[branch.slug] }))
  return { categories, items, groups, branches, soldOut: settings.soldOut, demo: isDemoPricing }
})
