/*
 * PREVIEW / TEST ONLY. Loaded when NEXT_PUBLIC_PRICE_MODE=demo so the pitch
 * preview and the Paystack test flow show a complete, orderable menu.
 *
 * Receipt-backed (GB Amala TNT Ikorodu, 8 Apr 2025): amala, assorted,
 * small-beef, peppered-goat, moi-moi, bigi-water, fanta, pepsi.
 * Everything else is an illustrative estimate for the preview. Never ship
 * these as live prices: production stays at 0 until the client sends a list.
 */
export const demoPricesKobo: Readonly<Record<string, number>> = {
  // Combos
  'combo-abula-ogunfe': 4_000_00,
  'combo-efo-assorted': 2_800_00,
  'combo-ofada': 3_500_00,
  // Swallow
  amala: 300_00,
  eba: 300_00,
  'pounded-yam': 500_00,
  semovita: 300_00,
  fufu: 300_00,
  // Soups
  abula: 600_00,
  gbegiri: 300_00,
  ewedu: 300_00,
  'efo-riro': 800_00,
  egusi: 800_00,
  okro: 700_00,
  'goat-pepper-soup': 3_000_00,
  // Proteins
  ogunfe: 2_500_00,
  assorted: 300_00,
  'small-beef': 300_00,
  'big-beef': 700_00,
  'peppered-goat': 2_500_00,
  chicken: 2_500_00,
  turkey: 3_500_00,
  'small-turkey': 2_000_00,
  croaker: 3_500_00,
  tilapia: 3_000_00,
  titus: 1_200_00,
  panla: 1_000_00,
  egg: 300_00,
  // Rice & mains
  'ofada-rice': 1_200_00,
  'jollof-rice': 1_500_00,
  'fried-rice': 1_500_00,
  'white-rice': 1_000_00,
  'rice-and-beans': 1_200_00,
  'village-rice': 1_800_00,
  spaghetti: 1_200_00,
  'beans-porridge': 1_000_00,
  'yam-porridge': 1_500_00,
  'yam-egg-sauce': 1_500_00,
  // Sides
  'ofada-sauce': 1_500_00,
  'moi-moi': 700_00,
  dodo: 500_00,
  'takeaway-pack': 200_00,
  // Drinks
  'bigi-water': 250_00,
  'coca-cola': 500_00,
  fanta: 650_00,
  pepsi: 500_00,
  // Board items without a receipt price (sample estimates for the preview)
  'afang-soup': 800_00,
  'atama-soup': 800_00,
  'bitter-leaf-soup': 700_00,
  'ogbono-soup': 700_00,
  'oha-soup': 700_00,
  'white-soup': 700_00,
  'peppered-panla': 1_000_00,
  'boiled-egg': 300_00,
  'jollof-spaghetti': 1_200_00,
  'ofada-sauce-main': 1_500_00,
  'moin-moin-main': 700_00,
  'ewa-aganyin': 1_500_00,
  parfait: 500_00,
  zobo: 250_00,
  soda: 300_00,
  yoghurt: 400_00,
  tigernut: 300_00,
  'ice-cream': 500_00,
}
