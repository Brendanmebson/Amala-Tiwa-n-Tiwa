import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ButtonLink } from '@/components/atoms/button'
import { BranchCard } from '@/components/molecules/branch-card'
import { findBranchIn } from '@/domain/catalog'
import { site } from '@/content/site'
import { getCatalog } from '@/server/catalog'

type Props = { params: Promise<{ slug: string }> }

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const branch = findBranchIn(await getCatalog(), (await params).slug)
  return branch ? { title: `Amala in ${branch.area}`, description: `Àmàlà Tiwa n Tiwa ${branch.name}: ${branch.address}. Order online or on WhatsApp.` } : {}
}

const DAY_KEYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'] as const

const BranchPage = async ({ params }: Props) => {
  const catalog = await getCatalog()
  const branch = findBranchIn(catalog, (await params).slug)
  if (!branch) notFound()

  const openingHours = Object.entries(branch.hours)
    .filter(([, slot]) => slot)
    .map(([day, slot]) => `${DAY_KEYS[Number(day)]} ${slot!.open}-${slot!.close}`)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: `${site.name} ${branch.name}`,
    servesCuisine: 'Nigerian, Yoruba',
    priceRange: '₦₦',
    telephone: `+${branch.whatsapp}`,
    address: { '@type': 'PostalAddress', streetAddress: branch.address, addressLocality: branch.area, addressRegion: 'Lagos', addressCountry: 'NG' },
    ...(branch.hoursConfirmed && { openingHours }),
  }

  return (
    <div className="mx-auto max-w-[78rem] px-4 pb-32 pt-8 md:px-8 md:pt-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <p className="text-small font-bold text-clay">Àmàlà Tiwa n Tiwa branch</p>
      <h1 className="font-condensed text-display-xl text-ink">{branch.area}</h1>
      {branch.note ? <p className="mt-4 max-w-[52ch] rounded-panel bg-peach px-4 py-3 text-small">{branch.note}</p> : null}
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5"><BranchCard branch={branch} /></div>
        <div className="grid gap-4 lg:col-span-7">
          <iframe
            title={`Map of ${branch.name}`}
            src={`https://www.google.com/maps?q=${encodeURIComponent(branch.mapsQuery)}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="aspect-[4/3] w-full rounded-panel border-0 bg-peach"
          />
          {branch.slug === 'ikorodu' ? (
            <div className="relative aspect-[16/9] overflow-hidden rounded-panel">
              <Image quality={90} src="/images/place/dining-room.jpg" alt="The dining room at the Ikorodu branch, full of customers" fill sizes="(min-width: 1024px) 55vw, 92vw" className="object-cover" />
            </div>
          ) : null}
        </div>
      </div>
      <ButtonLink href="/branches" intent="ghost" className="mt-10">All branches</ButtonLink>
    </div>
  )
}

export default BranchPage
