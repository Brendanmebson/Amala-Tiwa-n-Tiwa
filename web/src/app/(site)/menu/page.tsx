import type { Metadata } from 'next'
import { Yo } from '@/components/atoms/yo'
import { isDemoPricing } from '@/content/menu'
import { getCatalog } from '@/server/catalog'
import { MenuScreen } from './_components/menu-screen'

export const metadata: Metadata = {
  title: 'Menu & Prices',
  description: 'Amala, gbegiri, ewedu, ogunfe, ofada rice and more. Order online from the Àmàlà Tiwa n Tiwa branch near you.',
}

const MenuPage = async () => {
  const catalog = await getCatalog()
  const anyPriced = catalog.items.some((item) => item.active && item.basePriceKobo > 0)
  return (
  <>
    <section className="mx-auto max-w-[78rem] px-4 pb-2 pt-6 md:px-8 md:pt-10">
      <h1 className="font-condensed text-display text-ink">Our menu</h1>
      <p className="mt-3 max-w-[52ch] text-ink">
        Everything is cooked fresh every day. <Yo className="text-clay">À jẹ pọ́nu lá.</Yo>{' '}
        {isDemoPricing ? (
          <span className="text-muted">Sample prices, for preview only. Final prices to be confirmed.</span>
        ) : anyPriced ? (
          <span className="text-muted">Prices can change. The total you pay is confirmed at checkout.</span>
        ) : (
          <span className="text-muted">Prices are coming soon. Until then, order on WhatsApp and the branch will confirm.</span>
        )}
      </p>
    </section>
    <MenuScreen />
  </>
  )
}

export default MenuPage
