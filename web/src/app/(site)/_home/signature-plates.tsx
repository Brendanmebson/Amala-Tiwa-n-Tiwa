import Link from 'next/link'
import { stagger } from '@/lib/stagger'
import { Price } from '@/components/atoms/price'
import { ArrowIcon } from '@/components/atoms/icons'
import { DishPhoto } from '@/components/molecules/dish-photo'
import { SpeechPill } from '@/components/molecules/speech-pill'
import { getCatalog } from '@/server/catalog'

/* Plate lines from the Build Pack copy deck. */
const PLATES = [
  { id: 'combo-abula-ogunfe', title: 'Àmàlà + Abula', line: 'Amala with gbegiri and ewedu, the way e suppose be.' },
  { id: 'ogunfe', title: 'Ògúnfẹ̀', line: 'Goat meat in pepper stew wey go make you lick your mouth.' },
  { id: 'combo-ofada', title: 'Ofada rice', line: 'Local rice with bold, peppery ofada sauce.' },
  { id: 'efo-riro', title: 'Ẹ̀fọ́ rírò', line: 'Rich vegetable soup loaded with assorted.' },
  { id: 'yam-porridge', title: 'Àsáró', line: 'Yam porridge, soft and peppery, with fish if you like.' },
] as const

export const SignaturePlates = async () => {
  const catalog = await getCatalog()
  const findItem = (id: string) => catalog.items.find((item) => item.id === id)
  return (
    <section aria-labelledby="plates-title" className="border-t border-line bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-[78rem] px-5 md:px-8">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <SpeechPill as="p" tone="paper">Wetin you go chop today?</SpeechPill>
            <h2 id="plates-title" className="mt-8 font-condensed text-display text-ink">The plates people come back for.</h2>
          </div>
          <div className="flex items-end justify-between gap-6 md:col-span-5 md:flex-col md:items-end">
            <p className="max-w-[34ch] text-ink md:text-right">Five signatures, cooked from morning. Tap any plate to add it to your order.</p>
            <Link href="/menu" className="inline-flex min-h-11 shrink-0 items-center gap-2 font-bold text-ata hover:underline">
              Full menu <ArrowIcon className="size-5" />
            </Link>
          </div>
        </div>
      </div>
      <ul className="no-scrollbar mt-14 flex snap-x snap-mandatory scroll-px-5 gap-6 overflow-x-auto px-5 pb-4 md:scroll-px-8 md:px-8 lg:mx-auto lg:grid lg:max-w-[78rem] lg:grid-cols-5 lg:gap-7 lg:overflow-visible">
        {PLATES.map((plate, index) => {
          const item = findItem(plate.id)
          if (!item) return null
          return (
            <li key={plate.id} data-reveal style={stagger(index)} className="w-[66vw] max-w-64 shrink-0 snap-start pt-3 md:w-[15rem] lg:w-auto lg:max-w-none">
              <Link href={`/menu#item-${item.id}`} className="group block rounded-panel focus-visible:outline-offset-4">
                <DishPhoto item={{ ...item, name: plate.title }} sizes="(min-width: 1024px) 18vw, 60vw" className="rounded-[1.5rem] transition-transform duration-300 ease-out-soft group-hover:-translate-y-1" />
                <div className="mt-5 flex items-baseline justify-between gap-3">
                  <h3 lang="yo" className="font-chunky text-[1.3125rem] leading-tight text-board-pink group-hover:text-ata">{plate.title}</h3>
                  <Price kobo={item.basePriceKobo} className="shrink-0 text-small text-clay" />
                </div>
                <p className="mt-2 text-small leading-relaxed text-muted">{plate.line}</p>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
