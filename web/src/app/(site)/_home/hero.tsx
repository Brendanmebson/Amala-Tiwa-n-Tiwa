import Image from 'next/image'
import type { FC } from 'react'
import { ButtonLink } from '@/components/atoms/button'
import { ArrowIcon } from '@/components/atoms/icons'
import { Yo } from '@/components/atoms/yo'
import { WaveEdge } from '@/components/molecules/wave-edge'
import { cn } from '@/lib/cn'

const HERO_PHOTOS = [
  { src: '/images/dishes/real/amala-gbegiri-assorted.jpg', alt: 'Amala with gbegiri and assorted meat' },
  { src: '/images/dishes/serving/efo-riro-with-fried-mackerel-fishes-and-roasted-cowskin.jpg', alt: 'Eforiro with fried fish and ponmo' },
  { src: '/images/dishes/real/beef-in-stew.jpg', alt: 'Beef in pepper stew' },
  { src: '/images/dishes/serving/jollof-rice-served-with-fish.jpg', alt: 'Jollof rice served with fish' },
] as const

/** Red hero: headline and actions on the left, a staggered grid of dish photos on the right. */
export const Hero: FC = () => (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-paper pb-28 md:pb-40">
      <div className="mx-auto grid max-w-[78rem] items-center gap-12 px-5 pt-10 md:grid-cols-12 md:px-8 md:pt-16">
        <div className="relative z-10 md:col-span-8">
          <h1 id="hero-title" className="mt-6 font-extrabold text-[clamp(2.1rem,5.6vw,5rem)] leading-[1.04] tracking-[-0.025em] text-ink">
            <span className="block whitespace-nowrap">Korrect <span lang="yo">Àmàlà.</span></span>
            <span className="block whitespace-nowrap text-clay">Korrect <span lang="yo" className="text-vermilion">Ògúnfẹ̀.</span></span>
          </h1>
          <p className="mt-6 max-w-[40ch] text-[1.375rem] leading-relaxed text-ink/80 md:text-[1.5rem]">
            Soft amala, rich gbegiri, fresh ewedu and goat meat in pepper stew, the way e suppose be.{' '}
            <Yo className="text-clay">À jẹ pọ́nu lá.</Yo>
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <ButtonLink href="/menu" size="lg">
              Order now <ArrowIcon className="size-5" />
            </ButtonLink>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[30rem] md:col-span-4 md:col-start-9 md:origin-right md:scale-110 md:justify-self-end">
          <span aria-hidden className="absolute -inset-x-6 -inset-y-8 rounded-[46%_54%_42%_58%/52%_44%_56%_48%] bg-cream md:-inset-x-10 md:-inset-y-12" />
          <ul className="relative grid grid-cols-2 gap-3 md:gap-4">
            {HERO_PHOTOS.map((photo, index) => (
              <li
                key={photo.src}
                className={cn('relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-peach shadow-[0_24px_48px_-24px_rgb(30_26_23/0.4)]', index % 2 === 1 && 'mt-10 md:mt-16')}
              >
                <Image quality={90} src={photo.src} alt={photo.alt} fill priority={index === 0} sizes="(min-width: 768px) 20vw, 45vw" className="object-cover" />
              </li>
            ))}
          </ul>
        </div>
      </div>
      <WaveEdge position="bottom" intensity="deep" className="h-9 text-vermilion md:h-12" />
    </section>
  )
