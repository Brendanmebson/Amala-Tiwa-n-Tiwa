'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BagIcon, MenuIcon, PinIcon } from '@/components/atoms/icons'
import { cn } from '@/lib/cn'

const TABS = [
  { href: '/menu', label: 'Menu', Icon: MenuIcon },
  { href: '/branches', label: 'Branches', Icon: PinIcon },
  { href: '/cart', label: 'Order', Icon: BagIcon },
] as const

/** Always visible under 768px (Build Pack component spec). */
export const MobileBottomBar = () => {
  const pathname = usePathname()
  if (pathname.startsWith('/admin') || pathname.startsWith('/styleguide')) return null
  return (
    <nav aria-label="Quick" className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper md:hidden">
      <ul className="grid h-16 grid-cols-3">
        {TABS.map(({ href, label, Icon }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`)
          return (
            <li key={href}>
              <Link href={href} aria-current={active ? 'page' : undefined} className={cn('flex h-full flex-col items-center justify-center gap-0.5 text-[0.75rem] font-bold transition-colors duration-150', active ? 'text-ata' : 'text-muted')}>
                <Icon className="size-5.5" />
                {label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
