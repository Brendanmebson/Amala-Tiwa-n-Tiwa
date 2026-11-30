'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import type { FC } from 'react'
import { Logo } from '@/components/atoms/logo'
import { cn } from '@/lib/cn'

const LINKS = [
  { href: '/admin', label: 'Live orders' },
  { href: '/admin/menu', label: 'Menu & prices' },
  { href: '/admin/branches', label: 'Branches' },
  { href: '/admin/reports', label: 'Reports' },
  { href: '/admin/enquiries', label: 'Bulk enquiries' },
] as const

export const AdminNav: FC<{ staffName: string }> = ({ staffName }) => {
  const pathname = usePathname()
  const router = useRouter()
  const signOut = async () => {
    await fetch('/api/admin/logout', { method: 'POST' })
    router.replace('/admin/login')
    router.refresh()
  }
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper">
      <div className="mx-auto flex max-w-[96rem] flex-wrap items-center gap-x-4 gap-y-1 px-4 py-2 md:flex-nowrap md:px-6">
        <Logo size={40} />
        <nav aria-label="Admin" className="no-scrollbar -mx-4 order-last flex w-[calc(100%+2rem)] gap-1 overflow-x-auto px-4 pb-1 md:order-none md:mx-0 md:w-auto md:flex-1 md:px-0 md:pb-0">
          {LINKS.map((link) => {
            const active = link.href === '/admin' ? pathname === '/admin' : pathname.startsWith(link.href)
            return (
              <Link key={link.href} href={link.href} aria-current={active ? 'page' : undefined} className={cn('inline-flex h-11 shrink-0 items-center rounded-full px-4 text-small font-bold transition-colors duration-150', active ? 'bg-ink text-paper' : 'text-ink hover:bg-peach')}>
                {link.label}
              </Link>
            )
          })}
        </nav>
        <span className="ml-auto truncate text-small text-muted md:ml-0">{staffName}</span>
        <button type="button" onClick={signOut} className="inline-flex h-11 items-center rounded-full px-4 text-small font-bold text-ata hover:bg-peach">Sign out</button>
      </div>
    </header>
  )
}
