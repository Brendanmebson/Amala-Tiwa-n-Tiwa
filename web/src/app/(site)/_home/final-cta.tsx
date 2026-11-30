import Image from 'next/image'
import type { FC } from 'react'
import { SmileArc } from '@/components/atoms/bubble'
import { ButtonLink } from '@/components/atoms/button'
import { ArrowIcon } from '@/components/atoms/icons'

export const FinalCta: FC = () => (
  <section aria-labelledby="cta-title" className="relative overflow-hidden py-24 md:py-32">
    <SmileArc className="absolute inset-x-0 top-0 h-10 w-full text-vermilion md:h-14" />
    <div className="relative z-10 mx-auto grid max-w-[78rem] items-center gap-12 px-5 md:grid-cols-12 md:px-8">
      <div className="md:col-span-7">
        <h2 id="cta-title" className="font-condensed text-display-xl text-ink">
          Hungry?<br />Your amala<br /><span className="text-vermilion">dey wait.</span>
        </h2>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/menu" size="lg">Order now <ArrowIcon className="size-5" /></ButtonLink>
          <ButtonLink href="/branches" size="lg" intent="secondary">Visit a branch</ButtonLink>
        </div>
      </div>
      <div className="relative mx-auto hidden w-full max-w-[26rem] md:col-span-5 md:block">
        <span aria-hidden className="absolute inset-0 -translate-x-5 translate-y-5 rounded-[2rem] bg-peach" />
        <div className="relative aspect-square overflow-hidden rounded-[2rem]">
          <Image src="/images/dishes/jollof-plantain-turkey.jpg" alt="Jollof rice with fried plantain and turkey in pepper sauce" fill sizes="30vw" className="object-cover" />
        </div>
      </div>
    </div>
  </section>
)
