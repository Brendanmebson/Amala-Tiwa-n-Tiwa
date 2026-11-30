/** ATT-2411-0042: year+month, then a per-month sequence. */
export const formatOrderNumber = (date: Date, sequence: number) => {
  const lagos = new Date(date.getTime() + 60 * 60 * 1000)
  const yy = String(lagos.getUTCFullYear()).slice(-2)
  const mm = String(lagos.getUTCMonth() + 1).padStart(2, '0')
  return `ATT-${yy}${mm}-${String(sequence).padStart(4, '0')}`
}

export const monthKey = (date: Date) => formatOrderNumber(date, 0).slice(4, 8)
