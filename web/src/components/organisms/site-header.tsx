import Link from 'next/link'
import type { FC } from 'react'
import { ButtonLink } from '@/components/atoms/button'
import { Logo } from '@/components/atoms/logo'
import { CartButton } from './cart-button'
import { MobileNav, type NavLink } from './mobile-nav'
import { isBulkEnabled } from '@/lib/features'

const NAV = [
  { href: '/menu', label: 'Menu' },
  { href: '/branches', label: 'Branches' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const satisfies readonly NavLink[]

const MOBILE_EXTRA: readonly NavLink[] = [
  { href: '/track', label: 'Track your order' },
  ...(isBulkEnabled() ? [{ href: '/bulk-orders', label: 'Party & bulk orders' }] : []),
]

export const SiteHeader: FC = () => (
  <header className="sticky top-0 z-40 border-b border-line/0 bg-paper/95 backdrop-blur-sm supports-[backdrop-filter]:bg-paper/85">
    <div className="mx-auto flex h-16 max-w-[78rem] items-center gap-3 px-4 md:h-20 md:gap-4 md:px-6 lg:gap-6 lg:px-8">
      <Logo size={48} />
      <nav aria-label="Main" className="hidden flex-1 md:block">
        <ul className="flex items-center gap-1">
          {NAV.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="inline-flex h-11 items-center rounded-full px-3 font-bold lg:px-4 text-ink transition-colors duration-150 hover:bg-peach">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="ml-auto flex min-w-0 items-center gap-1.5 sm:gap-2 md:gap-3">
        <ButtonLink href="/menu" size="sm" className="hidden lg:inline-flex">Order now</ButtonLink>
        <CartButton />
        <MobileNav primary={NAV} secondary={MOBILE_EXTRA} />
      </div>
    </div>
  </header>
)
