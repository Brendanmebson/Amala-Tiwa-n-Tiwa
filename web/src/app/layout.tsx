import type { Metadata, Viewport } from 'next'
import { Montserrat } from 'next/font/google'
import type { ReactNode } from 'react'
import { CartHydrator } from '@/components/organisms/cart-hydrator'
import { CatalogProvider } from '@/components/organisms/catalog-provider'
import { getCatalog } from '@/server/catalog'
import './globals.css'

/* Prices, sold-out flags and branch settings are edited live by staff. */
export const dynamic = 'force-dynamic'

/*
 * One family site-wide: Montserrat, as on the in-store menu board.
 * Subsets: latin-ext carries ṣ (U+1E63); vietnamese carries ẹ (U+1EB9) and ọ (U+1ECD).
 * Without vietnamese, ẹ and ọ silently fall back to a system font (design-direction §3).
 */
const montserrat = Montserrat({ subsets: ['latin', 'latin-ext', 'vietnamese'], style: ['normal', 'italic'], variable: '--font-montserrat', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: { default: 'Àmàlà Tiwa n Tiwa | Korrect Amala & Ogunfe in Lagos', template: '%s | Àmàlà Tiwa n Tiwa' },
  description: 'Korrect amala, gbegiri, ewedu and ogunfe from Àmàlà Tiwa n Tiwa branches across Lagos. Order online from the branch near you.',
  applicationName: 'Àmàlà Tiwa n Tiwa',
  appleWebApp: { capable: true, title: 'Àmàlà Tiwa', statusBarStyle: 'default' },
  icons: {
    icon: [
      { url: '/icons/pwa-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/pwa-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/icons/apple-touch-icon.png',
  },
}

export const viewport: Viewport = { themeColor: '#FC3E02', width: 'device-width', initialScale: 1 }

const RootLayout = async ({ children }: { children: ReactNode }) => (
  <html lang="en-NG" className={montserrat.variable}>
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
