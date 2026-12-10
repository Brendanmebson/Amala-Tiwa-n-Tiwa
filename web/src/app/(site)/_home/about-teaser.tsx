import Image from 'next/image'
import Link from 'next/link'
import type { FC } from 'react'
import { ArrowIcon } from '@/components/atoms/icons'
import { Yo } from '@/components/atoms/yo'

export const AboutTeaser: FC = () => (
  <section aria-labelledby="about-title" className="bg-clay py-16 text-paper md:py-24">
    <div className="mx-auto grid max-w-[78rem] items-center gap-12 px-4 md:grid-cols-12 md:px-8">
      <div className="relative aspect-[4/5] md:col-span-5">
        <div className="absolute inset-0 overflow-hidden rounded-[2rem]">
          <Image quality={90} src="/images/place/serving.jpg" alt="Staff in Ankara-print aprons serving from steel pots at the Ikorodu counter" fill sizes="(min-width: 768px) 40vw, 92vw" className="object-cover" />
        </div>
      </div>
      <div className="md:col-span-6 md:col-start-7">
        <h2 id="about-title" className="font-condensed text-display">
          <Yo className="font-condensed not-italic">Tiwa n tiwa</Yo>: ours is ours.
        </h2>
        <p className="mt-6 max-w-[42ch] text-[1.0625rem]">
          This is Lagos&apos;s own amala, cooked like home and served like family. Born in 2024, cooked fresh every day
          at prices wey make sense.
        </p>
        <Link href="/about" className="mt-8 inline-flex min-h-11 items-center gap-2 font-bold text-paper underline-offset-4 hover:underline">
          Our story <ArrowIcon className="size-5" />
        </Link>
      </div>
    </div>
  </section>
)
