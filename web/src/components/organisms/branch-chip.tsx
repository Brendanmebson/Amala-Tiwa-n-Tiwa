'use client'

import { useEffect, useState } from 'react'
import { PinIcon } from '@/components/atoms/icons'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/molecules/sheet'
import { findBranchIn } from '@/domain/catalog'
import { useCart } from '@/stores/cart'
import { BranchFinder } from './branch-finder'
import { useCatalog } from './catalog-provider'

/** Header chip: which branch you're ordering from. Tap to change. */
export const BranchChip = () => {
  const { catalog } = useCatalog()
  const branchSlug = useCart((state) => state.branchSlug)
  const [mounted, setMounted] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => setMounted(true), [])
  const branch = mounted ? findBranchIn(catalog, branchSlug) : null

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="inline-flex h-11 min-w-0 max-w-36 items-center sm:max-w-44 gap-1.5 rounded-full bg-peach px-3.5 text-small font-bold text-ink transition-[background-color,transform] duration-150 hover:bg-peach-deep active:scale-[0.97]">
        <PinIcon className="size-4.5 shrink-0 text-ata" />
        <span className="truncate">{branch ? branch.area : 'Choose branch'}</span>
      </SheetTrigger>
      <SheetContent className="max-h-[88dvh] overflow-y-auto p-5 md:p-7">
        <SheetTitle className="pr-14 font-condensed text-[2rem] leading-none">Order from the branch near you</SheetTitle>
        <div className="mt-5">
          <BranchFinder goTo={null} onPicked={() => setOpen(false)} compact />
        </div>
      </SheetContent>
    </Sheet>
  )
}
