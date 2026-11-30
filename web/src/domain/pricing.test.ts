import { describe, expect, it } from 'vitest'
import { isOrderable, itemCount, lineKey, priceLines, subtotalKobo, unitPriceKobo, validateSelection } from './pricing'
import type { MenuItem, ModifierGroup } from './types'

const required: ModifierGroup = {
  id: 'swallow',
  name: 'Choose your swallow',
  minSelect: 1,
  maxSelect: 1,
  options: [
    { id: 'amala', name: 'Amala', priceKobo: 0, extra: false, available: true },
    { id: 'eba', name: 'Eba', priceKobo: 0, extra: false, available: true },
  ],
}
const extras: ModifierGroup = {
  id: 'extras',
  name: 'Add protein',
  minSelect: 0,
  maxSelect: 2,
  options: [
    { id: 'beef', name: 'Beef', priceKobo: 300_00, extra: true, available: true },
    { id: 'goat', name: 'Goat', priceKobo: 2_500_00, extra: true, available: true },
    { id: 'panla', name: 'Panla', priceKobo: 0, extra: true, available: false },
  ],
}
const combo: MenuItem = {
  id: 'combo',
  category: 'combos',
  name: 'Combo',
  description: '',
  basePriceKobo: 1_500_00,
  tags: [],
  modifierGroupIds: ['swallow', 'extras'],
  active: true,
}
const unpriced: MenuItem = { ...combo, id: 'unpriced', basePriceKobo: 0 }
const groups = [required, extras]
const catalog = {
  findItem: (id: string) => [combo, unpriced].find((item) => item.id === id),
  groupsForItem: () => groups,
}

describe('unitPriceKobo', () => {
  it('adds option prices to the base in integer kobo', () => {
    expect(unitPriceKobo(combo, groups, ['amala', 'beef', 'goat'])).toBe(1_500_00 + 300_00 + 2_500_00)
  })
  it('throws on an option that does not belong to the item', () => {
    expect(() => unitPriceKobo(combo, groups, ['caviar'])).toThrow()
  })
})

describe('validateSelection', () => {
  it('requires exactly one from a required group', () => {
    expect(validateSelection(groups, [])).toEqual([{ groupId: 'swallow', message: 'Pick one.' }])
    expect(validateSelection(groups, ['amala'])).toEqual([])
  })
  it('caps optional extras at maxSelect', () => {
    expect(validateSelection(groups, ['amala', 'beef', 'goat', 'panla'])[0]?.groupId).toBe('extras')
  })
  it('rejects unavailable (unpriced) extras', () => {
    expect(validateSelection(groups, ['amala', 'panla'])).toEqual([{ groupId: 'extras', message: 'One of these is not available.' }])
  })
})

describe('orderability', () => {
  it('never lets a ₦0 item be ordered', () => {
    expect(isOrderable(unpriced)).toBe(false)
    expect(isOrderable(combo)).toBe(true)
    expect(isOrderable({ ...combo, active: false })).toBe(false)
  })
})

describe('priceLines / subtotal', () => {
  it('re-prices, drops invalid and unpriced lines, and sums', () => {
    const lines = [
      { key: lineKey('combo', ['beef', 'amala']), itemId: 'combo', optionIds: ['amala', 'beef'], qty: 2 },
      { key: 'bad', itemId: 'combo', optionIds: [], qty: 1 }, // missing required swallow
      { key: 'zero', itemId: 'unpriced', optionIds: ['amala'], qty: 3 },
      { key: 'gone', itemId: 'deleted', optionIds: [], qty: 1 },
    ]
    const priced = priceLines(lines, catalog)
    expect(priced).toHaveLength(1)
    expect(priced[0]?.totalKobo).toBe((1_500_00 + 300_00) * 2)
    expect(priced[0]?.optionNames).toEqual(['Amala', 'Beef'])
    expect(subtotalKobo(priced)).toBe(3_600_00)
    expect(itemCount(priced)).toBe(2)
  })
  it('builds the same key regardless of option order', () => {
    expect(lineKey('combo', ['beef', 'amala'])).toBe(lineKey('combo', ['amala', 'beef']))
  })
})
