import Image from 'next/image'
import Link from 'next/link'
import type { FC } from 'react'
import { ButtonLink } from '@/components/atoms/button'
import { ArrowIcon } from '@/components/atoms/icons'
import { Price } from '@/components/atoms/price'
import { Yo } from '@/components/atoms/yo'
import { branches } from '@/content/branches'
import { getCatalog } from '@/server/catalog'

const PROOF = [
  { value: `${branches.length}`, label: 'branches across Lagos' },
  { value: 'Daily', label: 'cooked fresh every morning' },
  { value: '2 ways', label: 'delivery or pickup' },
] as const

/** Headline left, the real ofada plate right in a rounded box with a vermilion offset block. */
export const Hero = async () => {
  const catalog = await getCatalog()
  const ofada = catalog.items.find((item) => item.id === 'combo-ofada')
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-[78rem] px-5 md:min-h-[clamp(38rem,calc(100dvh-5rem),54rem)] md:grid-cols-12 md:items-center md:px-8">
        <div className="relative z-10 pt-10 md:col-span-7 md:py-16 lg:col-span-6">
          <h1 id="hero-title" className="font-condensed text-[clamp(3.25rem,7.4vw,7rem)] leading-[0.86] text-ink">
            Korrect <span lang="yo">Àmàlà.</span>
            <br />
            Korrect <span lang="yo" className="text-vermilion">Ògúnfẹ̀.</span>
          </h1>
          <p className="mt-6 max-w-[34ch] text-[1.125rem] leading-relaxed text-ink md:text-[1.1875rem]">
            Soft amala, rich gbegiri, fresh ewedu and goat meat in pepper stew, the way e suppose be.{' '}
            <Yo className="text-clay">À jẹ pọ́nu lá.</Yo>
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href="/menu" size="lg">
              Order now <ArrowIcon className="size-5" />
            </ButtonLink>
            <ButtonLink href="#branches-title" size="lg" intent="secondary">Find a branch</ButtonLink>
          </div>
          <dl className="mt-12 hidden max-w-[34rem] grid-cols-3 divide-x divide-line border-t border-line pt-5 md:grid">
            {PROOF.map((fact) => (
              <div key={fact.label} className="px-4 first:pl-0">
                <dt className="sr-only">{fact.label}</dt>
                <dd>
                  <span className="block font-condensed text-[2rem] leading-none text-ink">{fact.value}</span>
                  <span className="mt-1.5 block text-small text-muted">{fact.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mt-12 pb-10 md:col-span-5 md:mt-0 md:py-16 lg:col-span-5 lg:col-start-8">
          <div className="relative mx-auto w-full max-w-[30rem] md:max-w-none">
            <span aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] bg-vermilion md:translate-x-6 md:translate-y-6" />
            <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-peach shadow-[0_30px_60px_-24px_rgb(30_26_23/0.45)]">
              <Image
                src="/images/hero/foods-displayed-for-sale-in-nigerian-canteen.jpg"
                alt="A Nigerian buka with trays of freshly cooked food"
                fill
                priority
                sizes="(min-width: 768px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
            {ofada ? (
              <Link
                href="/menu#item-combo-ofada"
                className="group absolute -bottom-6 left-4 z-10 flex items-center gap-3 rounded-[1.25rem] bg-paper p-2.5 pr-4 shadow-float transition-transform duration-200 ease-out-soft hover:-translate-y-0.5 md:-left-8 md:bottom-8"
              >
                <span className="relative size-14 overflow-hidden rounded-xl bg-peach">
                  <Image src="/images/dishes/ofada-and-sauce.jpg" alt="" fill sizes="56px" className="object-cover" />
                </span>
                <span className="grid">
                  <span className="eyebrow text-clay">Today&apos;s pick</span>
                  <span className="font-chunky text-[1.0625rem] leading-tight text-ink">Ofada rice + sauce</span>
                  <Price kobo={ofada.basePriceKobo} className="text-small" />
                </span>
                <span aria-hidden className="ml-2 grid size-10 place-items-center rounded-full bg-ata text-paper transition-colors group-hover:bg-ata-deep">
                  <ArrowIcon className="size-5" />
                </span>
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
