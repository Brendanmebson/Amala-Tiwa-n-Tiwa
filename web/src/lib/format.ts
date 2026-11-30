const naira = new Intl.NumberFormat('en-NG', { maximumFractionDigits: 0 })

/** 150000 kobo → "₦1,500". Uses ₦ directly: every chosen font has the glyph. */
export const formatNaira = (kobo: number) => `₦${naira.format(Math.round(kobo / 100))}`

export const pluralise = (count: number, one: string, many = `${one}s`) =>
  `${count} ${count === 1 ? one : many}`
