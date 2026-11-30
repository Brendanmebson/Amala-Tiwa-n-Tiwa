import type { Category, MenuItem, ModifierGroup } from '@/domain/types'
import { demoPricesKobo } from './demo-prices'

/*
 * Menu source (design-direction §8.3 default): the union of the in-store menu
 * board (promo video 0:18), gbegiri/ewedu/abula from the reviews, and the
 * Build Pack combos. Items the client hasn't confirmed are seeded inactive.
 *
 * Production prices are 0 = "Price coming soon", Add disabled.
 * NEXT_PUBLIC_PRICE_MODE=demo loads the Apr-2025 receipt prices (test only).
 */

export const categories: readonly Category[] = [
  { slug: 'rice-mains', name: 'Continental Dishes', blurb: 'Rice, mains and sides.' },
  { slug: 'proteins', name: 'Protein', blurb: 'Priced per portion.' },
  { slug: 'swallow', name: 'Swallows', blurb: 'Soft, hot, wrapped fresh.' },
  { slug: 'soups', name: 'Soups', blurb: 'Pick one, or mix am.' },
  { slug: 'drinks', name: 'Drinks', blurb: 'Cold, straight from the fridge.' },
  { slug: 'combos', name: 'Combos & Packs', blurb: 'One tap, full plate.' },
  { slug: 'sides', name: 'Sides & Extras', blurb: 'Small things wey matter.' },
]

type OptionSeed = { id: string; name: string; priceRef?: string }
type GroupSeed = Omit<ModifierGroup, 'options'> & { options: readonly OptionSeed[] }

const groupSeeds: readonly GroupSeed[] = [
  {
    id: 'combo-swallow',
    name: 'Choose your swallow',
    minSelect: 1,
    maxSelect: 1,
    options: [
      { id: 'sw-amala', name: 'Àmàlà (2 wraps)' },
      { id: 'sw-eba', name: 'Eba' },
      { id: 'sw-poundo', name: 'Pounded yam' },
      { id: 'sw-semo', name: 'Semovita' },
      { id: 'sw-fufu', name: 'Fufu' },
    ],
  },
  {
    id: 'combo-protein',
    name: 'Choose your protein',
    minSelect: 1,
    maxSelect: 1,
    options: [
      { id: 'cp-ogunfe', name: 'Ògúnfẹ̀ (goat meat)' },
      { id: 'cp-assorted', name: 'Assorted' },
      { id: 'cp-beef', name: 'Beef' },
      { id: 'cp-chicken', name: 'Chicken' },
      { id: 'cp-turkey', name: 'Turkey' },
    ],
  },
  {
    id: 'extra-protein',
    name: 'Add protein',
    minSelect: 0,
    maxSelect: 4,
    options: [
      { id: 'xp-assorted', name: 'Assorted', priceRef: 'assorted' },
      { id: 'xp-small-beef', name: 'Small beef', priceRef: 'small-beef' },
      { id: 'xp-big-beef', name: 'Big beef', priceRef: 'big-beef' },
      { id: 'xp-goat', name: 'Peppered goat meat', priceRef: 'peppered-goat' },
      { id: 'xp-egg', name: 'Egg', priceRef: 'egg' },
      { id: 'xp-panla', name: 'Panla', priceRef: 'panla' },
    ],
  },
  {
    id: 'extra-soup',
    name: 'Add another soup',
    minSelect: 0,
    maxSelect: 2,
    options: [
      { id: 'xs-gbegiri', name: 'Gbègìrì', priceRef: 'gbegiri' },
      { id: 'xs-ewedu', name: 'Ewédú', priceRef: 'ewedu' },
      { id: 'xs-efo', name: 'Ẹ̀fọ́ rírò', priceRef: 'efo-riro' },
      { id: 'xs-egusi', name: 'Ẹ̀gúsí', priceRef: 'egusi' },
    ],
  },
  {
    id: 'add-swallow',
    name: 'Add swallow',
    minSelect: 0,
    maxSelect: 2,
    options: [
      { id: 'as-amala', name: 'Àmàlà, 1 wrap', priceRef: 'amala' },
      { id: 'as-eba', name: 'Eba', priceRef: 'eba' },
      { id: 'as-poundo', name: 'Pounded yam', priceRef: 'pounded-yam' },
    ],
  },
  {
    id: 'rice-extras',
    name: 'Make it full',
    minSelect: 0,
    maxSelect: 3,
    options: [
      { id: 're-dodo', name: 'Dodo (fried plantain)', priceRef: 'dodo' },
      { id: 're-moimoi', name: 'Moi-moi', priceRef: 'moi-moi' },
      { id: 're-assorted', name: 'Assorted', priceRef: 'assorted' },
      { id: 're-turkey', name: 'Turkey', priceRef: 'turkey' },
      { id: 're-chicken', name: 'Chicken', priceRef: 'chicken' },
    ],
  },
]

const ofada = { src: '/images/dishes/ofada-and-sauce.jpg', alt: 'Ofada rice on a banana leaf with ofada sauce, a boiled egg and spicy fried fish' }
const jollof = { src: '/images/dishes/jollof-plantain-turkey.jpg', alt: 'Jollof rice with fried plantain and a turkey leg in pepper sauce with onion rings' }
const yam = { src: '/images/dishes/yam-porridge-and-fish.jpg', alt: 'Yam porridge with ugwu leaves beside a whole fried fish in pepper sauce' }

/*
 * Serving suggestions: generic Wikimedia Commons photos (credits on /credits),
 * shown until the brand's own shoot. Swap the src when real photos land.
 */
const serving = (file: string, alt: string) => ({ src: `/images/dishes/serving/${file}.jpg`, alt, credit: true as const })

/*
 * Real food from the Ikorodu branch: stills from the two creator review videos
 * (Videos/review-*.mp4). Creator permission is still needed before launch (TODO_CLIENT).
 */
const real = (file: string, alt: string) => ({ src: `/images/dishes/real/${file}.jpg`, alt })

type ItemSeed = Omit<MenuItem, 'basePriceKobo' | 'tags' | 'modifierGroupIds' | 'active'> &
  Partial<Pick<MenuItem, 'tags' | 'modifierGroupIds' | 'active'>>

const itemSeeds: readonly ItemSeed[] = [
  // Combos & Packs (Build Pack)
  { id: 'combo-abula-ogunfe', category: 'combos', name: 'Àmàlà + Abula + Ògúnfẹ̀', localName: 'The korrect one', description: 'Amala with gbegiri and ewedu, the way e suppose be, topped with our goat meat pepper stew.', image: real('amala-gbegiri-assorted', 'Amala in a bowl of gbegiri and stew, topped with assorted meat'), tags: ['signature', 'spicy'], modifierGroupIds: ['combo-swallow', 'extra-protein', 'extra-soup'] },
  { id: 'combo-efo-assorted', category: 'combos', name: 'Àmàlà + Ẹ̀fọ́ rírò + Assorted', description: 'Rich vegetable soup loaded with assorted, with your choice of swallow.', image: serving('efo-riro-with-fried-mackerel-fishes-and-roasted-cowskin', 'Efo riro with fried fish and ponmo'), tags: ['signature'], modifierGroupIds: ['combo-swallow', 'extra-protein', 'extra-soup'] },
  { id: 'combo-ofada', category: 'combos', name: 'Ofada rice + Ofada sauce', description: 'Local rice on leaf with bold, peppery ofada sauce and a boiled egg. Pick your protein.', tags: ['signature', 'spicy'], image: ofada, modifierGroupIds: ['combo-protein', 'extra-protein'] },
  { id: 'family-pack', category: 'combos', name: 'Family Pack', description: 'Swallow, two soups and protein for four. Confirm with the branch before ordering.', tags: ['new'], active: false },

  // Swallows (official menu board)
  { id: 'amala', category: 'swallow', name: 'Amala', localName: 'Amala dudu', description: 'Soft black amala from yam flour, wrapped fresh.', unit: 'per wrap', image: real('amala-pepper-stew', 'A wrap of black amala in pepper stew with shaki and assorted'), tags: ['signature', 'veg'] },
  { id: 'eba', category: 'swallow', name: 'Eba', description: 'Garri swallow, firm and hot.', unit: 'per wrap', tags: ['veg'] },
  { id: 'pounded-yam', category: 'swallow', name: 'Pounded yam', localName: 'Iyán', description: 'Smooth pounded yam.', unit: 'per wrap', image: serving('pounded-yam-and-egusi-soup', 'Pounded yam with vegetable soup'), tags: ['veg'] },
  { id: 'semovita', category: 'swallow', name: 'Semovita', description: 'Light semolina swallow.', unit: 'per wrap', image: serving('amala-with-ewedu', 'A wrap of light swallow with a bowl of soup'), tags: ['veg'] },
  { id: 'fufu', category: 'swallow', name: 'Fufu', description: 'Fermented cassava swallow.', unit: 'per wrap', tags: ['veg'] },

  // Soups (official menu board)
  { id: 'abula', category: 'soups', name: 'Abula', localName: 'Gbègìrì + Ewédú', description: 'Gbegiri and ewedu together, with a spoon of stew on top.', image: real('amala-gbegiri-assorted', 'Gbegiri and stew in a bowl with assorted meat'), tags: ['signature'], modifierGroupIds: ['add-swallow', 'extra-protein'] },
  { id: 'gbegiri', category: 'soups', name: 'Gbègìrì', description: 'Smooth bean soup, plenty of it.', image: real('gbegiri-assorted-close', 'Gbegiri with stew and pieces of assorted meat'), tags: ['veg'], modifierGroupIds: ['add-swallow', 'extra-protein'] },
  { id: 'ewedu', category: 'soups', name: 'Ewédú', description: 'Jute leaf soup, drawy and fresh.', image: serving('amala-with-ewedu', 'A bowl of soup beside a wrap of swallow'), tags: ['veg'], modifierGroupIds: ['add-swallow', 'extra-protein'] },
  { id: 'efo-riro', category: 'soups', name: 'Eforiro', description: 'Rich vegetable soup cooked with pepper and palm oil.', image: serving('efo-riro-with-fried-mackerel-fishes-and-roasted-cowskin', 'Eforiro with fried fish and ponmo'), tags: [], modifierGroupIds: ['add-swallow', 'extra-protein'] },
  { id: 'egusi', category: 'soups', name: 'Ẹ̀gúsí', description: 'Melon seed soup with leaves.', image: serving('pounded-yam-and-egusi-soup', 'Egusi with pounded yam'), tags: [], modifierGroupIds: ['add-swallow', 'extra-protein'] },
  { id: 'okro', category: 'soups', name: 'Okro', description: 'Fresh okro soup.', image: serving('amala-with-okra-soup-and-fish', 'Amala with okro soup and fish'), tags: [], modifierGroupIds: ['add-swallow', 'extra-protein'] },
  { id: 'goat-pepper-soup', category: 'soups', name: 'Goat meat pepper soup', description: 'Hot, peppery broth with goat meat.', tags: ['spicy'] },
  { id: 'afang-soup', category: 'soups', name: 'Afang Soup', description: 'Calabar vegetable soup.', tags: [] },
  { id: 'atama-soup', category: 'soups', name: 'Atama Soup', description: 'Palm nut soup from the Calabar kitchen.', tags: [] },
  { id: 'bitter-leaf-soup', category: 'soups', name: 'Bitter Leaf Soup', description: 'Traditional bitter leaf soup.', tags: [] },
  { id: 'ogbono-soup', category: 'soups', name: 'Ogbono Soup', description: 'Draw soup made with ground ogbono.', tags: [] },
  { id: 'oha-soup', category: 'soups', name: 'Oha Soup', description: 'Traditional oha leaf soup.', tags: [] },
  { id: 'white-soup', category: 'soups', name: 'White Soup', description: 'Traditional pepper soup-style white soup.', tags: ['spicy'] },
  { id: 'fish-stew', category: 'soups', name: 'Fish stew', description: 'Tomato and pepper stew with fish.', tags: [], active: false },
  { id: 'edikang-ikong', category: 'soups', name: 'Edikang Ikong', description: 'Calabar special. Confirm availability.', tags: [], active: false },

  // Proteins (menu board)
  { id: 'ogunfe', category: 'proteins', name: 'Ogunfe', localName: 'Goat meat pepper stew', description: 'Our famous goat meat in pepper stew. Lick-your-mouth level.', unit: 'per piece', image: serving('goat-meat-asun', 'Goat meat cooked in pepper with onions'), tags: ['signature', 'spicy'] },
  { id: 'assorted', category: 'proteins', name: 'Assorted', localName: 'Shaki, ponmo, roundabout', description: 'Mixed offal pieces in stew.', unit: 'per piece', image: real('assorted-in-stew', 'A bowl of assorted meat in pepper stew'), tags: [] },
  { id: 'small-beef', category: 'proteins', name: 'Small beef', description: 'Beef in stew.', unit: 'per piece', image: real('beef-in-stew', 'Pieces of beef in pepper stew'), tags: [] },
  { id: 'big-beef', category: 'proteins', name: 'Big beef', description: 'A bigger cut of beef in stew.', unit: 'per piece', image: real('assorted-pot', 'A pot of beef and assorted meat in stew at the counter'), tags: [] },
  { id: 'peppered-goat', category: 'proteins', name: 'Peppered goat meat', description: 'Goat meat tossed in pepper sauce.', unit: 'per portion', image: serving('fried-goat-meat', 'Fried goat meat pieces'), tags: ['spicy'] },
  { id: 'chicken', category: 'proteins', name: 'Peppered Chicken', description: 'Fried chicken in pepper sauce.', unit: 'per piece', tags: ['spicy'] },
  { id: 'turkey', category: 'proteins', name: 'Peppered Turkey', description: 'Turkey in pepper sauce.', unit: 'per piece', tags: ['spicy'] },
  { id: 'small-turkey', category: 'proteins', name: 'Small turkey', description: 'A smaller turkey piece.', unit: 'per piece', tags: [] },
  { id: 'croaker', category: 'proteins', name: 'Croaker Fish', description: 'Fried croaker fish.', unit: 'per fish', tags: [] },
  { id: 'tilapia', category: 'proteins', name: 'Tilapia Fish', description: 'Fried tilapia fish.', unit: 'per fish', tags: [] },
  { id: 'titus', category: 'proteins', name: 'Titus fish', description: 'Mackerel in stew.', unit: 'per piece', tags: [] },
  { id: 'panla', category: 'proteins', name: 'Panla', description: 'Stockfish in stew.', unit: 'per piece', tags: [] },
  { id: 'peppered-panla', category: 'proteins', name: 'Peppered Panla Fish', description: 'Panla fish tossed in pepper sauce.', unit: 'per piece', tags: ['spicy'] },
  { id: 'egg', category: 'proteins', name: 'Egg', description: 'Boiled egg in stew.', unit: 'each', tags: ['veg'] },
  { id: 'boiled-egg', category: 'proteins', name: 'Boiled Egg', description: 'Boiled egg.', unit: 'each', tags: ['veg'] },

  // Rice & Mains (menu board)
  { id: 'ofada-rice', category: 'rice-mains', name: 'Ofada rice', description: 'Local rice served on leaf. Ofada sauce sold separately.', tags: [], image: ofada, modifierGroupIds: ['rice-extras'] },
  { id: 'jollof-rice', category: 'rice-mains', name: 'Jollof rice', description: 'Party-style jollof.', tags: [], image: jollof, modifierGroupIds: ['rice-extras'] },
  { id: 'fried-rice', category: 'rice-mains', name: 'Fried rice', description: 'Vegetable fried rice.', image: real('fried-rice-tray', 'A tray of fried rice at the counter'), tags: [], modifierGroupIds: ['rice-extras'] },
  { id: 'white-rice', category: 'rice-mains', name: 'White rice', description: 'Served with stew.', image: serving('ofada-rice-and-stew-on-leaf', 'White rice with red pepper stew on a leaf'), tags: [], modifierGroupIds: ['rice-extras'] },
  { id: 'rice-and-beans', category: 'rice-mains', name: 'White rice & beans', description: 'Rice and beans with stew.', tags: [], modifierGroupIds: ['rice-extras'] },
  { id: 'village-rice', category: 'rice-mains', name: 'Village rice', description: 'Native-style rice cooked in palm oil.', image: serving('unpolished-local-rice-and-stew-nigerian-cuisine', 'Local rice with stew on a leaf'), tags: [], modifierGroupIds: ['rice-extras'] },
  { id: 'jollof-spaghetti', category: 'rice-mains', name: 'Jollof Spaghetti', description: 'Spaghetti cooked in pepper stew.', tags: [], modifierGroupIds: ['rice-extras'] },
  { id: 'beans-porridge', category: 'rice-mains', name: 'Beans porridge', description: 'Soft beans cooked in palm oil and pepper.', tags: ['veg'], modifierGroupIds: ['rice-extras'] },
  { id: 'yam-porridge', category: 'rice-mains', name: 'Yam porridge', localName: 'Àsáró', description: 'Yam cooked soft in pepper and palm oil, with ugwu.', tags: ['veg'], image: yam, modifierGroupIds: ['rice-extras'] },
  { id: 'yam-egg-sauce', category: 'rice-mains', name: 'Yam and egg sauce', description: 'Boiled yam with scrambled egg sauce.', tags: ['veg'] },
  { id: 'ofada-sauce-main', category: 'rice-mains', name: 'Ofada Sauce', description: 'Peppery ofada sauce.', tags: ['spicy'] },
  { id: 'moin-moin-main', category: 'rice-mains', name: 'Moi-moi', description: 'Steamed bean pudding.', tags: ['veg'] },
  { id: 'ewa-aganyin', category: 'rice-mains', name: 'Ewa Aganyin', description: 'Beans served with rich pepper sauce.', tags: ['spicy'] },

  // Sides & Extras
  { id: 'ofada-sauce', category: 'sides', name: 'Ofada sauce', localName: 'Ayamase', description: 'Peppery green-pepper sauce with assorted.', image: serving('ofada-rice-and-sauce-complimented-with-moimoi-egg-plantain-a', 'Ofada sauce with rice, moi-moi and egg'), tags: ['spicy'] },
  { id: 'moi-moi', category: 'sides', name: 'Moi-moi', description: 'Steamed bean pudding.', image: serving('plantain-moin-moin', 'Moi-moi in a bowl'), tags: ['veg'] },
  { id: 'dodo', category: 'sides', name: 'Dodo', localName: 'Fried plantain', description: 'Sweet ripe plantain, fried.', image: serving('dodo-fried', 'Slices of fried ripe plantain'), tags: ['veg'] },
  { id: 'takeaway-pack', category: 'sides', name: 'Takeaway pack', description: 'Extra pack for sharing.', tags: [] },

  // Drinks (official menu board)
  { id: 'parfait', category: 'drinks', name: 'Parfait', description: 'Cold parfait.', unit: 'per portion', tags: [] },
  { id: 'zobo', category: 'drinks', name: 'Zobo', description: 'Chilled hibiscus drink.', unit: 'per bottle', tags: [] },
  { id: 'soda', category: 'drinks', name: 'Soda', description: 'Chilled soda.', unit: 'per bottle', tags: [] },
  { id: 'yoghurt', category: 'drinks', name: 'Yoghurt', description: 'Chilled yoghurt.', unit: 'per bottle', tags: [] },
  { id: 'tigernut', category: 'drinks', name: 'Tigernut', description: 'Chilled tigernut drink.', unit: 'per bottle', tags: [] },
  { id: 'ice-cream', category: 'drinks', name: 'Ice Cream', description: 'Cold ice cream.', unit: 'per portion', tags: [] },
  { id: 'bigi-water', category: 'drinks', name: 'Bigi water', description: 'Bottled water.', unit: 'per bottle', tags: [], active: false },
  { id: 'coca-cola', category: 'drinks', name: 'Coca-Cola', description: 'Cold bottle.', unit: 'per bottle', tags: [], active: false },
  { id: 'fanta', category: 'drinks', name: 'Fanta', description: 'Cold bottle.', unit: 'per bottle', tags: [], active: false },
  { id: 'pepsi', category: 'drinks', name: 'Pepsi', description: 'Cold bottle.', unit: 'per bottle', tags: [], active: false },
]

const priceMode = process.env.NEXT_PUBLIC_PRICE_MODE === 'demo' ? 'demo' : 'production'
export const isDemoPricing = priceMode === 'demo'

const priceFor = (id: string): number => (isDemoPricing ? (demoPricesKobo[id] ?? 0) : 0)

export const modifierGroups: readonly ModifierGroup[] = groupSeeds.map((group) => ({
  ...group,
  options: group.options.map(({ id, name, priceRef }) => {
    const priceKobo = priceRef ? priceFor(priceRef) : 0
    return { id, name, priceKobo, extra: Boolean(priceRef), priceRef, available: !priceRef || priceKobo > 0 }
  }),
}))

export const menuItems: readonly MenuItem[] = itemSeeds.map((seed) => ({
  tags: [],
  modifierGroupIds: [],
  active: true,
  ...seed,
  basePriceKobo: priceFor(seed.id),
}))

export const activeMenuItems = menuItems.filter((item) => item.active)

const itemsById = new Map(menuItems.map((item) => [item.id, item]))
const groupsById = new Map(modifierGroups.map((group) => [group.id, group]))

export const findItem = (id: string) => itemsById.get(id)
export const findGroup = (id: string) => groupsById.get(id)
export const groupsForItem = (item: MenuItem) =>
  item.modifierGroupIds.flatMap((id) => {
    const group = groupsById.get(id)
    return group ? [group] : []
  })
