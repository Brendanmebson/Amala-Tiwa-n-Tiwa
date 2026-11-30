/** Money is always integer kobo (₦1 = 100 kobo). 0 means "price not confirmed yet". */
export type Kobo = number

export type CategorySlug =
  | 'combos'
  | 'swallow'
  | 'soups'
  | 'proteins'
  | 'rice-mains'
  | 'sides'
  | 'drinks'

export type Category = {
  slug: CategorySlug
  name: string
  /** Short Pidgin line under the category head on the menu. */
  blurb: string
}

export type ItemTag = 'signature' | 'spicy' | 'veg' | 'new'

export type ModifierOption = {
  id: string
  name: string
  priceKobo: Kobo
  /** true = paid extra (needs a confirmed price). false = included choice. */
  extra: boolean
  /** Paid extra that mirrors a menu item's price (e.g. "Add assorted" → assorted). */
  priceRef?: string
  /** false when this is a paid extra whose price isn't confirmed: shown, not selectable. */
  available: boolean
}

export type ModifierGroup = {
  id: string
  name: string
  /** 1/1 = pick exactly one (radio). 0/n = optional extras (checkbox). */
  minSelect: number
  maxSelect: number
  options: readonly ModifierOption[]
}

export type MenuItem = {
  id: string
  category: CategorySlug
  name: string
  localName?: string
  description: string
  basePriceKobo: Kobo
  /** Unit word shown next to the price: "per wrap", "per piece". */
  unit?: string
  tags: readonly ItemTag[]
  /** credit: a third-party serving-suggestion photo, listed on /credits. */
  image?: { src: string; alt: string; credit?: boolean }
  modifierGroupIds: readonly string[]
  /** false = not sold until the client confirms (seeded inactive). */
  active: boolean
}

export type WeeklyHours = {
  /** 0 = Sunday … 6 = Saturday. null = closed that day. */
  [day in 0 | 1 | 2 | 3 | 4 | 5 | 6]: { open: string; close: string } | null
}

export type Branch = {
  slug: string
  name: string
  area: string
  address: string
  landmark: string
  whatsapp: string
  hours: WeeklyHours
  hoursConfirmed: boolean
  mapsQuery: string
  /** Area centre, good enough to rank 5 spread-out branches. Replace with the real pin (TODO_CLIENT). */
  approxGeo: { lat: number; lng: number }
  services: readonly ('dine-in' | 'takeaway' | 'delivery')[]
  note?: string
}

export type CartLine = {
  /** Stable key: item id + sorted option ids, so the same build stacks. */
  key: string
  itemId: string
  optionIds: readonly string[]
  qty: number
  note?: string
}
