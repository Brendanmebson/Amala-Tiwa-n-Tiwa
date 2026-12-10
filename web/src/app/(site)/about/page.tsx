import type { Metadata } from 'next'
import Image from 'next/image'
import { ButtonLink } from '@/components/atoms/button'
import { Yo } from '@/components/atoms/yo'
import { SpeechPill } from '@/components/molecules/speech-pill'

export const metadata: Metadata = { title: 'About us', description: "Àmàlà Tiwa n Tiwa is Lagos's own amala spot, born in 2024, with branches across the city." }

const PHOTOS = [
  { src: '/images/place/counter.jpg', alt: 'The hot food counter with trays of stew, meat and fish', span: 'md:col-span-7' },
  { src: '/images/place/goat-mural.jpg', alt: 'Customers queueing under the goat mural on opening day', span: 'md:col-span-5' },
  { src: '/images/place/graffiti.jpg', alt: 'Graffiti AMALA lettering in pink, yellow and green on the dining room wall', span: 'md:col-span-5' },
  { src: '/images/place/mural.jpg', alt: 'Mural of a woman turning amala in a pot over a fire', span: 'md:col-span-7' },
] as const

const DISHES = ['Àmàlà', 'Gbègìrì', 'Ewédú', 'Ògúnfẹ̀', 'Ẹ̀fọ́ rírò', 'Ẹ̀gúsí', 'Ofada rice', 'Àsáró']

const AboutPage = () => (
  <>
    <section className="mx-auto max-w-[78rem] px-4 pb-16 pt-8 md:px-8 md:pt-12">
      <h1 className="font-condensed text-display-xl text-ink">
        <Yo className="font-condensed not-italic">Tiwa n tiwa</Yo>.<br />
        <span className="text-vermilion">Ours is ours.</span>
      </h1>
      <div className="mt-10 grid gap-8 md:grid-cols-12">
        <p className="text-title font-bold md:col-span-6">Àmàlà Tiwa n Tiwa is Lagos&apos;s own amala spot, born in 2024.</p>
        <div className="grid gap-4 text-[1.0625rem] md:col-span-6">
          <p>We serve korrect amala with gbegiri, ewedu and our famous ogunfe, plus efo riro, egusi, ofada rice and more, cooked fresh every day at prices wey make sense.</p>
          <p>Tiwa n tiwa means &ldquo;ours is ours&rdquo;, and that&apos;s how we treat every customer: like family. Find the branch near you, or order online and we go deliver am hot.</p>
        </div>
      </div>
    </section>

    <section aria-label="Inside our Ikorodu branch" className="mx-auto grid max-w-[78rem] gap-3 px-4 md:grid-cols-12 md:px-8">
      {PHOTOS.map((photo) => (
        <div key={photo.src} data-reveal className={`relative aspect-[16/10] overflow-hidden rounded-panel md:aspect-auto md:h-[26rem] ${photo.span}`}>
          <Image quality={90} src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 55vw, 92vw" className="object-cover" />
        </div>
      ))}
    </section>

    <section className="mx-auto max-w-[78rem] px-4 py-16 md:px-8 md:py-24">
      <SpeechPill>What we cook</SpeechPill>
      <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
        {DISHES.map((dish) => <li key={dish} lang="yo" className="font-condensed text-display text-ink">{dish}</li>)}
      </ul>
      <div className="mt-16 grid gap-6 rounded-panel bg-clay p-6 text-paper md:grid-cols-12 md:p-10">
        <h2 className="font-chunky text-title md:col-span-4">We dey your area</h2>
        <p className="md:col-span-8">Akesan, Agbara, Egbeda, Ajah, Ikorodu, and more coming. Every branch cooks fresh every day, and you can order online from the one closest to you.</p>
      </div>
      <ButtonLink href="/menu" size="lg" className="mt-10">See the menu</ButtonLink>
    </section>
  </>
)

export default AboutPage
