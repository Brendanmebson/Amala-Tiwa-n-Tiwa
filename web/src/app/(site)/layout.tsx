import type { ReactNode } from 'react'
import { FloatingWhatsApp } from '@/components/organisms/floating-whatsapp'
import { MobileBottomBar } from '@/components/organisms/mobile-bottom-bar'
import { PwaInstallPrompt } from '@/components/organisms/pwa-install-prompt'
import { RevealObserver } from '@/components/organisms/reveal'
import { SiteFooter } from '@/components/organisms/site-footer'
import { SiteHeader } from '@/components/organisms/site-header'

const SiteLayout = ({ children }: { children: ReactNode }) => (
  <>
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-paper">
      Skip to content
    </a>
    <SiteHeader />
    <main id="main">{children}</main>
    <SiteFooter />
    <MobileBottomBar />
    <FloatingWhatsApp />
    <PwaInstallPrompt />
    <RevealObserver />
  </>
)

export default SiteLayout
