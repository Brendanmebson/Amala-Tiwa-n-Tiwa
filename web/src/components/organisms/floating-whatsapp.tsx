'use client'

import { usePathname } from 'next/navigation'
import { WhatsAppIcon } from '@/components/atoms/icons'
import { site } from '@/content/site'
import { whatsappLink } from '@/lib/whatsapp'

/* Ordering pages carry their own inline WhatsApp fallback and a cart bar in this corner. */
const HIDDEN_ON = ['/menu', '/cart', '/checkout', '/admin', '/styleguide']

export const FloatingWhatsApp = () => {
  const pathname = usePathname()
  if (HIDDEN_ON.some((path) => pathname.startsWith(path))) return null
  return (
    <a
      href={whatsappLink(site.whatsapp, `Hello ${site.name}! I want to order.`)}
      aria-label="Order on WhatsApp"
      className="fixed bottom-20 right-4 z-30 grid size-14 place-items-center rounded-full bg-ewedu text-paper drop-shadow-[0_8px_16px_rgb(30_26_23/0.25)] transition-transform duration-150 ease-out-soft active:scale-[0.94] md:bottom-6 md:right-6"
    >
      <WhatsAppIcon className="relative size-6.5" />
    </a>
  )
}
