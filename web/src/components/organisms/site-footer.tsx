import Link from 'next/link'
import type { FC } from 'react'
import { Yo } from '@/components/atoms/yo'
import { WhatsAppIcon } from '@/components/atoms/icons'
import { branches } from '@/content/branches'
import { site } from '@/content/site'
import { isBulkEnabled } from '@/lib/features'
import { whatsappLink } from '@/lib/whatsapp'

const LINKS = [
  { href: '/menu', label: 'Menu' },
  { href: '/track', label: 'Track your order' },
  ...(isBulkEnabled() ? [{ href: '/bulk-orders', label: 'Party & bulk orders' }] : []),
  { href: '/branches', label: 'Branches' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact & FAQ' },
  { href: '/terms', label: 'Terms' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/refunds', label: 'Refunds' },
  { href: '/credits', label: 'Photo credits' },
]

const linkStyle = 'inline-flex min-h-11 items-center font-bold text-ink-deep underline-offset-4 hover:underline'

/** The mark, built large: the footer is the logo's vermilion field. */
export const SiteFooter: FC = () => (
  <footer className="overflow-hidden bg-vermilion pb-24 text-ink-deep md:pb-0">
    <div className="mx-auto max-w-[78rem] px-4 pt-16 md:px-8 md:pt-24">
      <p className="font-condensed text-display-xl text-paper" aria-hidden>
        Àmàlà<br />Tiwa n Tiwa
      </p>
      <p className="mt-4 text-title font-bold text-paper">
        <Yo>{site.logoLine}</Yo>
      </p>

      <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 border-t-2 border-ink-deep/20 pt-10 md:grid-cols-6 lg:grid-cols-12">
        <div className="col-span-2 md:col-span-6 lg:col-span-4">
          <h2 className="text-small font-bold uppercase tracking-[0.08em]">Order on WhatsApp</h2>
          <a href={whatsappLink(site.whatsapp)} className="tabular mt-3 inline-flex min-h-11 items-center gap-2 whitespace-nowrap text-title font-bold text-ink-deep hover:underline">
            <WhatsAppIcon className="size-6" />
            {site.whatsappDisplay}
          </a>
          <p className="mt-3 max-w-xs text-small">Branches across Lagos. Order from the one near you.</p>
        </div>
        <nav aria-label="Footer" className="col-span-2 md:col-span-3 lg:col-span-3">
          <h2 className="text-small font-bold uppercase tracking-[0.08em]">Pages</h2>
          <ul className="mt-2 grid grid-cols-2 gap-x-6 lg:grid-cols-1">
            {LINKS.map((link) => (
              <li key={link.href}><Link href={link.href} className={linkStyle}>{link.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-2 lg:col-span-3">
          <h2 className="text-small font-bold uppercase tracking-[0.08em]">Branches</h2>
          <ul className="mt-2 grid">
            {branches.map((branch) => (
              <li key={branch.slug}><Link href={`/branches/${branch.slug}`} className={linkStyle}>{branch.name}</Link></li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-1 lg:col-span-2">
          <h2 className="text-small font-bold uppercase tracking-[0.08em]">Follow</h2>
          <ul className="mt-2 grid">
            <li><a href={site.socials.instagram} className={linkStyle}>Instagram</a></li>
            <li><a href={site.socials.tiktok} className={linkStyle}>TikTok</a></li>
            <li><a href={site.socials.facebook} className={linkStyle}>Facebook</a></li>
          </ul>
        </div>
      </div>
      <p className="mt-12 border-t-2 border-ink-deep/20 py-6 text-small">
        © {new Date().getFullYear()} {site.name}. #amalatiwantiwa
      </p>
    </div>
  </footer>
)
