import type { PricedLine } from '@/domain/pricing'
import { site } from '@/content/site'
import { formatNaira } from './format'

export const whatsappLink = (number: string, text?: string) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`

type OrderMessageInput = {
  lines: readonly PricedLine[]
  subtotalKobo: number
  branchName?: string
  mode?: 'delivery' | 'pickup'
  name?: string
  address?: string
}

export const buildOrderMessage = ({ lines, subtotalKobo, branchName, mode, name, address }: OrderMessageInput) => {
  const items = lines.map((line, index) => {
    const extras = line.optionNames.length > 0 ? ` (${line.optionNames.join(', ')})` : ''
    return `${index + 1}. ${line.item.name}${extras} x${line.qty} - ${formatNaira(line.totalKobo)}`
  })
  return [
    `Hello ${site.name}! I want to order:`,
    ...items,
    `Subtotal: ${formatNaira(subtotalKobo)}`,
    branchName && `Branch: ${branchName}`,
    mode === 'delivery' && address ? `Delivery to: ${address}` : mode === 'pickup' ? 'Pickup' : undefined,
    name && `Name: ${name}`,
  ]
    .filter(Boolean)
    .join('\n')
}
