'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, type FC } from 'react'
import { buttonStyles } from '@/components/atoms/button'
import { ArrowIcon, ChevronIcon, HamburgerIcon, WhatsAppIcon } from '@/components/atoms/icons'
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/molecules/sheet'
import { site } from '@/content/site'
import { cn } from '@/lib/cn'
import { whatsappLink } from '@/lib/whatsapp'

export type NavLink = { href: string; label: string }

type MobileNavProps = { primary: readonly NavLink[]; secondary: readonly NavLink[] }

/**
 * Under 768px the header has no room for the nav, and the bottom bar only
 * carries Menu / Branches / Order. This sheet holds everything else.
 */
export const MobileNav: FC<MobileNavProps> = ({ primary, secondary }) => {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label="Open navigation"
        className="grid size-11 shrink-0 place-items-center rounded-full text-ink transition-[background-color,transform] duration-150 hover:bg-peach active:scale-[0.94] md:hidden"
      >
        <HamburgerIcon className="size-6" />
      </SheetTrigger>
      <SheetContent className="overflow-y-auto">
        <div className="px-5 pb-2 pt-6">
          <SheetTitle className="pr-14 font-condensed text-[2rem] leading-none">Where to?</SheetTitle>
        </div>

        <nav aria-label="Mobile" className="px-3">
          <ul className="grid">
            {primary.map((link) => {
              const current = isCurrent(link.href)
              return (
                <li key={link.href}>
                  <SheetClose asChild>
                    <Link
                      href={link.href}
                      aria-current={current ? 'page' : undefined}
                      className={cn(
                        'flex min-h-14 items-center justify-between rounded-full px-4 font-chunky text-title transition-colors duration-150 hover:bg-peach',
                        current ? 'text-ata' : 'text-ink',
                      )}
                    >
                      {link.label}
                      <ChevronIcon className="size-5 text-muted" />
                    </Link>
                  </SheetClose>
                </li>
              )
            })}
          </ul>

          <ul className="mt-2 grid border-t border-line pt-2">
            {secondary.map((link) => (
              <li key={link.href}>
                <SheetClose asChild>
                  <Link
                    href={link.href}
                    aria-current={isCurrent(link.href) ? 'page' : undefined}
                    className="flex min-h-12 items-center rounded-full px-4 font-bold text-ink transition-colors duration-150 hover:bg-peach aria-[current=page]:text-ata"
                  >
                    {link.label}
                  </Link>
                </SheetClose>
              </li>
            ))}
          </ul>
        </nav>

        <div className="pb-safe mt-4 grid gap-2 border-t border-line bg-cream px-5 pb-5 pt-4">
          <SheetClose asChild>
            <Link href="/menu" className={buttonStyles({ size: 'lg', full: true })}>
              Order now <ArrowIcon className="size-5" />
            </Link>
          </SheetClose>
          <a href={whatsappLink(site.whatsapp)} className={buttonStyles({ intent: 'whatsapp', size: 'lg', full: true })}>
            <WhatsAppIcon className="size-5" /> Order on WhatsApp
          </a>
        </div>
      </SheetContent>
    </Sheet>
  )
}
