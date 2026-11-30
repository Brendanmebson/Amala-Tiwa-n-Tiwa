'use client'

import { useState } from 'react'
import { BranchCard } from '@/components/molecules/branch-card'
import { useCatalog } from '@/components/organisms/catalog-provider'
import { cn } from '@/lib/cn'

export const BranchesFilter = () => {
  const { catalog } = useCatalog()
  const [area, setArea] = useState<string | null>(null)
  const shown = area ? catalog.branches.filter((branch) => branch.area === area) : catalog.branches
  const chip = (active: boolean) => cn('inline-flex h-11 shrink-0 items-center rounded-full px-4 text-small font-bold transition-colors duration-150 active:scale-[0.97]', active ? 'bg-ink text-paper' : 'bg-peach text-ink hover:bg-peach-deep')
  return (
    <>
      <div role="group" aria-label="Filter by area" className="no-scrollbar -mx-4 mt-8 flex gap-2 overflow-x-auto px-4">
        <button type="button" aria-pressed={area === null} onClick={() => setArea(null)} className={chip(area === null)}>All areas</button>
        {catalog.branches.map((branch) => (
          <button key={branch.slug} type="button" aria-pressed={area === branch.area} onClick={() => setArea(branch.area)} className={chip(area === branch.area)}>{branch.area}</button>
        ))}
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((branch) => <BranchCard key={branch.slug} branch={branch} />)}
      </div>
    </>
  )
}
