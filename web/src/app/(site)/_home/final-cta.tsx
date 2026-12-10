import Image from 'next/image'
import type { FC } from 'react'
import { WaveEdge } from '@/components/molecules/wave-edge'
import { ButtonLink } from '@/components/atoms/button'
import { ArrowIcon } from '@/components/atoms/icons'

/** Closing call to order: a vermilion panel with the headline on the left and a round plate bleeding off the right. */
export const FinalCta: FC = () => (
  <section aria-labelledby="cta-title" className="relative overflow-hidden pt-44 md:pt-60">
    <WaveEdge className="h-32 text-ink-deep md:h-52" />
    <div className="relative z-10 mx-auto max-w-[78rem] px-5 pb-16 md:px-8 md:pb-24">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-vermilion px-7 py-12 text-paper md:px-14 md:py-20">
        <div className="relative z-10 max-w-[28rem]">
          <h2 id="cta-title" className="font-condensed text-display text-paper">
            Hungry? Your amala <span className="text-ink-deep">dey wait.</span>
          </h2>
          <p className="mt-5 max-w-[36ch] text-[1.125rem] text-paper/90">
            Hot from the pot, packed and on its way. Order online or walk into any branch.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/menu" size="lg" intent="onVermilion">
              Order now <ArrowIcon className="size-5" />
            </ButtonLink>
            <ButtonLink href="/branches" size="lg" intent="secondary" className="shadow-none">
              Visit a branch
            </ButtonLink>
          </div>
        </div>
        <div aria-hidden className="pointer-events-none absolute -right-24 top-1/2 hidden size-[34rem] -translate-y-1/2 lg:block xl:-right-10">
          <span className="absolute inset-0 rounded-full bg-paper/15" />
          <div className="absolute inset-6 overflow-hidden rounded-full shadow-[0_30px_60px_-20px_rgb(30_26_23/0.55)]">
            <Image quality={90} src="/images/dishes/real/amala-gbegiri-assorted.jpg" alt="" fill sizes="34rem" className="object-cover" />
          </div>
        </div>
      </div>
    </div>
  </section>
)
