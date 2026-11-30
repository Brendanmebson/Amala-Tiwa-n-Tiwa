'use client'

import { useEffect, useRef, useState } from 'react'
import { CloseIcon, PinIcon } from '@/components/atoms/icons'
import { findBranchIn } from '@/domain/catalog'
import { useCart } from '@/stores/cart'
import { BranchFinder } from './branch-finder'
import { useCatalog } from './catalog-provider'

/** Header chip: which branch you're ordering from. Tap to change. */
export const BranchChip = () => {
  const { catalog } = useCatalog()
  const branchSlug = useCart((state) => state.branchSlug)
  const [mounted, setMounted] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)
  useEffect(() => setMounted(true), [])
  const branch = mounted ? findBranchIn(catalog, branchSlug) : null
  const close = () => dialogRef.current?.close()

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="inline-flex h-11 max-w-44 items-center gap-1.5 rounded-full bg-peach px-3.5 text-small font-bold text-ink transition-[background-color,transform] duration-150 hover:bg-peach-deep active:scale-[0.97]"
      >
        <PinIcon className="size-4.5 shrink-0 text-ata" />
        <span className="truncate">{branch ? branch.area : 'Choose branch'}</span>
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby="branch-dialog-title"
        onClick={(event) => event.target === dialogRef.current && close()}
        className="m-0 mt-auto max-h-[88dvh] w-full max-w-none overflow-y-auto rounded-t-[1.75rem] bg-paper p-5 text-ink shadow-float backdrop:bg-ink-deep/50 open:animate-[sheet-up_280ms_var(--ease-out-soft)] md:m-auto md:max-w-[34rem] md:rounded-[1.75rem] md:p-7 md:open:animate-[pop-in_220ms_var(--ease-out-soft)]"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="branch-dialog-title" className="font-condensed text-[2rem] leading-none">Order from the branch near you</h2>
          <button type="button" onClick={close} aria-label="Close" className="grid size-11 shrink-0 place-items-center rounded-full bg-peach"><CloseIcon className="size-5" /></button>
        </div>
        <div className="mt-5">
          <BranchFinder goTo={null} onPicked={close} compact />
        </div>
      </dialog>
    </>
  )
}
