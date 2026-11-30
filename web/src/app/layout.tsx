import type { Metadata, Viewport } from 'next'
import { Anybody, Fraunces, Plus_Jakarta_Sans } from 'next/font/google'
import type { ReactNode } from 'react'
import { CartHydrator } from '@/components/organisms/cart-hydrator'
import { CatalogProvider } from '@/components/organisms/catalog-provider'
import { getCatalog } from '@/server/catalog'
import './globals.css'

/* Prices, sold-out flags and branch settings are edited live by staff. */
export const dynamic = 'force-dynamic'

/*
 * Subsets: latin-ext carries ṣ (U+1E63); vietnamese carries ẹ (U+1EB9) and ọ (U+1ECD).
 * Without vietnamese, ẹ and ọ silently fall back to a system font (design-direction §3).
 */
const anybody = Anybody({ subsets: ['latin', 'latin-ext', 'vietnamese'], axes: ['wdth'], variable: '--font-anybody', display: 'swap' })
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin', 'latin-ext', 'vietnamese'], weight: ['400', '500', '700', '800'], variable: '--font-jakarta', display: 'swap' })
const fraunces = Fraunces({ subsets: ['latin', 'latin-ext', 'vietnamese'], style: 'italic', weight: '500', variable: '--font-fraunces', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: { default: 'Àmàlà Tiwa n Tiwa | Korrect Amala & Ogunfe in Lagos', template: '%s | Àmàlà Tiwa n Tiwa' },
  description: 'Korrect amala, gbegiri, ewedu and ogunfe from Àmàlà Tiwa n Tiwa branches across Lagos. Order online from the branch near you.',
  icons: { icon: '/images/brand/logo.png' },
}

export const viewport: Viewport = { themeColor: '#FC3E02', width: 'device-width', initialScale: 1 }

const RootLayout = async ({ children }: { children: ReactNode }) => (
  <html lang="en-NG" className={`${anybody.variable} ${jakarta.variable} ${fraunces.variable}`}>
    <body className="min-h-dvh">
      <noscript>
        <style>{'[data-reveal]{opacity:1!important;translate:none!important}'}</style>
      </noscript>
      <CatalogProvider catalog={await getCatalog()}>
        {children}
        <CartHydrator />
      </CatalogProvider>
    </body>
  </html>
)

export default RootLayout
