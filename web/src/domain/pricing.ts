import type { CartLine, MenuItem, ModifierGroup } from './types'

export type PriceCatalog = {
  findItem: (id: string) => MenuItem | undefined
  groupsForItem: (item: MenuItem) => readonly ModifierGroup[]
}

export const isPriced = (item: MenuItem) => item.basePriceKobo > 0

export const isOrderable = (item: MenuItem) => item.active && isPriced(item)

const optionsOf = (groups: readonly ModifierGroup[]) => groups.flatMap((group) => group.options)

/** Unit price of an item with the given options. Unknown option ids throw: never price silently. */
export const unitPriceKobo = (item: MenuItem, groups: readonly ModifierGroup[], optionIds: readonly string[]) => {
  const options = optionsOf(groups)
  return optionIds.reduce((total, optionId) => {
    const option = options.find((candidate) => candidate.id === optionId)
    if (!option) throw new Error(`Option ${optionId} does not belong to ${item.id}`)
    return total + option.priceKobo
  }, item.basePriceKobo)
}

export type SelectionProblem = { groupId: string; message: string }

/** Checks min/max per group and that every chosen option is available. */
export const validateSelection = (groups: readonly ModifierGroup[], optionIds: readonly string[]): SelectionProblem[] =>
  groups.flatMap((group) => {
    const chosen = group.options.filter((option) => optionIds.includes(option.id))
    if (chosen.some((option) => !option.available)) return [{ groupId: group.id, message: 'One of these is not available.' }]
    if (chosen.length < group.minSelect) return [{ groupId: group.id, message: group.minSelect === 1 ? 'Pick one.' : `Pick at least ${group.minSelect}.` }]
    if (chosen.length > group.maxSelect) return [{ groupId: group.id, message: `Pick up to ${group.maxSelect}.` }]
    return []
  })

export const lineKey = (itemId: string, optionIds: readonly string[]) => [itemId, ...[...optionIds].sort()].join('|')

export type PricedLine = CartLine & { item: MenuItem; unitKobo: number; totalKobo: number; optionNames: string[] }

/** Re-prices lines from the catalog. Lines whose item vanished or became unorderable are dropped. */
export const priceLines = (lines: readonly CartLine[], catalog: PriceCatalog): PricedLine[] =>
  lines.flatMap((line) => {
    const item = catalog.findItem(line.itemId)
    if (!item || !isOrderable(item)) return []
    const groups = catalog.groupsForItem(item)
    if (validateSelection(groups, line.optionIds).length > 0) return []
    const unitKobo = unitPriceKobo(item, groups, line.optionIds)
    const optionNames = optionsOf(groups)
      .filter((option) => line.optionIds.includes(option.id))
      .map((option) => option.name)
    return [{ ...line, item, unitKobo, totalKobo: unitKobo * line.qty, optionNames }]
  })

export const subtotalKobo = (lines: readonly PricedLine[]) => lines.reduce((sum, line) => sum + line.totalKobo, 0)

export const itemCount = (lines: readonly { qty: number }[]) => lines.reduce((sum, line) => sum + line.qty, 0)
