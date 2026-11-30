'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useMemo, useState, type FC } from 'react'
import { ArrowIcon, PinIcon } from '@/components/atoms/icons'
import { OpenBadge } from '@/components/molecules/open-badge'
import { cn } from '@/lib/cn'
import { distanceKm } from '@/lib/geo'
import { useCart } from '@/stores/cart'
import { useCatalog } from './catalog-provider'

type Locate = { state: 'idle' } | { state: 'finding' } | { state: 'found'; lat: number; lng: number } | { state: 'error'; message: string }

type BranchFinderProps = {
  /** Where to go after picking. null = stay (e.g. inside the header dialog). */
  goTo?: string | null
  onPicked?: () => void
  compact?: boolean
}

/** "Order from the branch near you": pick from the list, or let the browser suggest the closest. */
export const BranchFinder: FC<BranchFinderProps> = ({ goTo = '/menu', onPicked, compact = false }) => {
  const { catalog } = useCatalog()
  const router = useRouter()
  const current = useCart((state) => state.branchSlug)
  const setBranch = useCart((state) => state.setBranch)
  const [locate, setLocate] = useState<Locate>({ state: 'idle' })

  const ranked = useMemo(() => {
    if (locate.state !== 'found') return catalog.branches.map((branch) => ({ branch, km: null as number | null }))
    return catalog.branches
      .map((branch) => ({ branch, km: distanceKm(locate, branch.approxGeo) }))
      .sort((a, b) => a.km - b.km)
  }, [catalog.branches, locate])

  const findMe = () => {
    if (!('geolocation' in navigator)) return setLocate({ state: 'error', message: 'Your browser cannot share location. Pick your branch below.' })
    setLocate({ state: 'finding' })
    navigator.geolocation.getCurrentPosition(
      (position) => setLocate({ state: 'found', lat: position.coords.latitude, lng: position.coords.longitude }),
      () => setLocate({ state: 'error', message: 'We could not get your location. Pick your branch below.' }),
      { enableHighAccuracy: false, timeout: 10_000, maximumAge: 600_000 },
    )
  }

  const pick = (slug: string) => {
    setBranch(slug)
    onPicked?.()
    if (goTo) router.push(goTo)
  }

  return (
    <div>
      <button
        type="button"
        onClick={findMe}
        disabled={locate.state === 'finding'}
        className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-5 font-bold text-paper transition-[background-color,transform] duration-150 hover:bg-ink-deep active:scale-[0.97] disabled:opacity-60"
      >
        <PinIcon className="size-5" />
        {locate.state === 'finding' ? 'Finding you…' : locate.state === 'found' ? 'Sorted by distance' : 'Use my location'}
      </button>
      {locate.state === 'error' ? <p role="status" className="mt-2 text-small font-medium text-ata">{locate.message}</p> : null}
      {locate.state === 'found' ? <p role="status" className="mt-2 text-small text-muted">Closest first. Distances are approximate.</p> : null}

      <ul className={cn('mt-4 grid gap-2', !compact && 'md:grid-cols-1')}>
        {ranked.map(({ branch, km }, index) => {
          const nearest = locate.state === 'found' && index === 0
          const selected = branch.slug === current
          return (
            <li key={branch.slug}>
              <div className={cn('grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 rounded-panel px-5 py-4 transition-colors duration-150', nearest ? 'bg-vermilion text-ink-deep' : 'bg-peach', selected && !nearest && 'shadow-[inset_0_0_0_2px_var(--color-ata)]')}>
                <div className="min-w-0">
                  <p className="flex flex-wrap items-baseline gap-x-2">
                    <span className="font-chunky text-title">{branch.area}</span>
                    {nearest ? <span className="text-small font-bold">Closest to you</span> : null}
                    {selected ? <span className="text-small font-bold text-ata">{nearest ? '' : 'Your branch'}</span> : null}
                  </p>
                  {km !== null ? <p className="tabular text-small font-bold">About {Math.round(km)} km away</p> : null}
                  <p className="truncate text-small">{branch.landmark}</p>
                  {!compact ? <OpenBadge hours={branch.hours} confirmed={branch.hoursConfirmed} className="mt-2" /> : null}
                </div>
                <div className="row-span-2 flex flex-col items-end gap-1">
                  <button
                    type="button"
                    onClick={() => pick(branch.slug)}
                    className={cn('inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-small font-bold transition-[background-color,transform] duration-150 active:scale-[0.97]', nearest ? 'bg-ink-deep text-paper' : 'bg-ata text-paper hover:bg-ata-deep')}
                  >
                    {selected && !goTo ? 'Selected' : 'Order here'} <ArrowIcon className="size-4" />
                  </button>
                  {!compact ? <Link href={`/branches/${branch.slug}`} className="inline-flex min-h-9 items-center px-2 text-small font-bold underline-offset-4 hover:underline">Details</Link> : null}
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
