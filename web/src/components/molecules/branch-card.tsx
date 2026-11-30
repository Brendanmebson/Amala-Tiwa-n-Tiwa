'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import type { FC } from 'react'
import { ArrowIcon, PinIcon } from '@/components/atoms/icons'
import type { BranchWithSettings } from '@/domain/branch-settings'
import { hoursSummary } from '@/lib/hours'
import { useCart } from '@/stores/cart'
import { OpenBadge } from './open-badge'

export const mapsUrl = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`

export const BranchCard: FC<{ branch: BranchWithSettings }> = ({ branch }) => {
  const router = useRouter()
  const setBranch = useCart((state) => state.setBranch)
  const orderHere = () => {
    setBranch(branch.slug)
    router.push('/menu')
  }
  return (
    <article className="flex flex-col rounded-panel bg-peach p-5 md:p-6">
      <div className="flex items-start justify-between gap-3">
        <h2 className="font-chunky text-title text-ink">
          <Link href={`/branches/${branch.slug}`} className="hover:text-ata">{branch.name}</Link>
        </h2>
        <OpenBadge hours={branch.hours} confirmed={branch.hoursConfirmed} />
      </div>
      <p className="mt-3">{branch.address}</p>
      <p className="mt-1 text-small font-bold text-clay">Landmark: {branch.landmark}</p>
      {!branch.hoursConfirmed ? <p className="eyebrow mt-4 text-muted">Usual hours</p> : null}
      <ul className={branch.hoursConfirmed ? 'mt-3 text-small text-ink' : 'mt-1 text-small text-ink'}>
        {hoursSummary(branch.hours).map((line) => <li key={line}>{line}</li>)}
      </ul>
      <div className="mt-auto flex flex-wrap gap-2 pt-5">
        <button type="button" onClick={orderHere} className="inline-flex h-11 items-center gap-2 rounded-full bg-ata px-5 text-small font-bold text-paper transition-[background-color,transform] duration-150 hover:bg-ata-deep active:scale-[0.97]">
          Order from here <ArrowIcon className="size-4" />
        </button>
        <a href={mapsUrl(branch.mapsQuery)} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full bg-paper px-5 text-small font-bold text-ink transition-colors duration-150 hover:bg-peach-deep">
          <PinIcon className="size-4" /> Directions
        </a>
      </div>
    </article>
  )
}
