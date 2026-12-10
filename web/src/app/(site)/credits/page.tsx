import type { Metadata } from 'next'
import Image from 'next/image'
import { photoCredits } from '@/content/photo-credits'

export const metadata: Metadata = { title: 'Photo credits', robots: { index: false } }

const CreditsPage = () => (
  <section className="mx-auto max-w-[78rem] px-5 py-12 md:px-8 md:py-20">
    <h1 className="font-condensed text-display text-ink">Photo credits</h1>
    <p className="mt-4 max-w-[60ch] text-ink">
      Some menu photos are serving suggestions from Wikimedia Commons, used under their licences until our own photos are ready.
      Your plate will look like ours, not theirs.
    </p>
    <h2 className="mt-12 font-chunky text-title text-ink">From our Ikorodu branch</h2>
    <p className="mt-2 max-w-[60ch] text-ink">
      Photos of our amala, gbegiri, assorted and beef are stills from food creators&apos; review videos filmed at our Ikorodu branch.
      Thank you for coming to eat with us.
    </p>
    <h2 className="mt-12 font-chunky text-title text-ink">Serving suggestions</h2>
    <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {photoCredits.map((credit) => (
        <li key={credit.file} className="flex items-center gap-4 rounded-panel bg-cream p-3">
          <span className="relative size-16 shrink-0 overflow-hidden rounded-full">
            <Image quality={90} src={`/images/dishes/serving/${credit.file}.jpg`} alt="" fill sizes="64px" className="object-cover" />
          </span>
          <span className="min-w-0 text-small">
            <a href={credit.url} className="font-bold text-ink underline-offset-4 hover:underline">{credit.title}</a>
            <span className="block text-muted">{credit.author} · {credit.licence}</span>
          </span>
        </li>
      ))}
    </ul>
  </section>
)

export default CreditsPage
