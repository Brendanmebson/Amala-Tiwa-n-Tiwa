import type { Metadata } from 'next'
import Image from 'next/image'
import { Yo } from '@/components/atoms/yo'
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
    <section className="bg-vermilion px-3 py-5 sm:px-5 md:py-8">
      <div className="mx-auto max-w-[82rem] border-[5px] border-[#eee6ad] bg-vermilion p-2.5 shadow-float sm:p-4">
        <header className="relative flex min-h-32 items-center justify-between gap-4 overflow-hidden rounded-[1.5rem] bg-ink px-5 py-5 text-paper sm:px-8 md:min-h-44 md:px-12">
          <span aria-hidden className="pointer-events-none absolute -right-10 -top-16 size-40 rounded-full border-[18px] border-vermilion/50 md:size-64" />
          <div className="relative z-10 flex items-center gap-3 sm:gap-5">
            <p className="hidden -rotate-90 text-small font-bold tracking-[0.3em] text-paper/80 sm:block">OUR</p>
            <div>
              <p className="text-[0.65rem] font-extrabold tracking-[0.28em] text-peach sm:hidden">OUR</p>
              <h1 className="font-condensed text-[2.4rem] uppercase leading-[0.88] tracking-tight sm:text-[3.5rem] md:text-[5.5rem]">
                Food<br className="sm:hidden" /> Menu
              </h1>
              <p className="mt-2 hidden text-small font-medium text-paper/75 sm:block">Everything is cooked fresh every day. <Yo>À jẹ pọ́nu lá.</Yo></p>
            </div>
          </div>
          <Image
            src="/images/brand/logo.png"
            alt="Àmàlà Tiwa n Tiwa"
            width={128}
            height={128}
            priority
            className="relative z-10 size-[4.5rem] shrink-0 rounded-full object-contain sm:size-24 md:size-28"
          />
        </header>
        <p className="px-2 pt-3 text-small font-medium text-ink-deep sm:hidden">
          Fresh every day. <Yo>À jẹ pọ́nu lá.</Yo>
        </p>
        <p className="px-2 pt-3 text-small font-medium text-ink-deep">
          {anyPriced
            ? 'Prices can change. The total is confirmed at checkout.'
            : 'Prices are coming soon. Order on WhatsApp and the branch will confirm.'}
        </p>
      </div>
    </section>
    <MenuScreen />
  </>
  )
}

export default MenuPage
