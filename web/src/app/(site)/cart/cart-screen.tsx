'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ButtonLink } from '@/components/atoms/button'
import { Select } from '@/components/atoms/fields'
import { CloseIcon, WhatsAppIcon } from '@/components/atoms/icons'
import { QuantityStepper } from '@/components/atoms/quantity-stepper'
import { Skeleton } from '@/components/atoms/skeleton'
import { DishPhoto } from '@/components/molecules/dish-photo'
import { useCatalog } from '@/components/organisms/catalog-provider'
import { findBranchIn, isSoldOut } from '@/domain/catalog'
import { useCartSummary } from '@/hooks/use-cart-summary'
import { formatNaira, pluralise } from '@/lib/format'
import { buildOrderMessage, whatsappLink } from '@/lib/whatsapp'
import { useCart } from '@/stores/cart'

const useHydrated = () => {
  const [hydrated, setHydrated] = useState(() => useCart.persist.hasHydrated())
  useEffect(() => useCart.persist.onFinishHydration(() => setHydrated(true)), [])
  useEffect(() => setHydrated(useCart.persist.hasHydrated()), [])
  return hydrated
}

export const CartScreen = () => {
  const hydrated = useHydrated()
  const { catalog } = useCatalog()
  const { lines, count, subtotalKobo, droppedCount } = useCartSummary()
  const branchSlug = useCart((state) => state.branchSlug)
  const setBranch = useCart((state) => state.setBranch)
  const setQty = useCart((state) => state.setQty)
  const remove = useCart((state) => state.remove)
  const branch = findBranchIn(catalog, branchSlug)
  const soldOutLines = lines.filter((line) => isSoldOut(catalog, branchSlug, line.itemId))

  if (!hydrated) {
    return (
      <div className="mx-auto grid max-w-[48rem] gap-4 px-4 py-10" aria-busy="true" aria-label="Loading your cart">
        <Skeleton className="h-12 w-1/2" />
        {[0, 1, 2].map((key) => <Skeleton key={key} className="h-24 w-full rounded-panel" />)}
      </div>
    )
  }

  if (count === 0) {
    return (
      <section className="mx-auto flex max-w-[40rem] flex-col items-center px-4 py-20 text-center md:py-28">
        <DishPhoto item={{ name: 'Empty plate' }} sizes="160px" className="w-36" />
        <h1 className="mt-8 font-condensed text-display text-ink">Your plate empty o.</h1>
        <p className="mt-3 text-[1.0625rem]">Go fill am.</p>
        {droppedCount > 0 ? <p className="mt-3 max-w-[40ch] text-small text-muted">Some items left the menu or changed, so we took them out of your cart.</p> : null}
        <ButtonLink href="/menu" size="lg" className="mt-8">See menu</ButtonLink>
      </section>
    )
  }

  const whatsappText = buildOrderMessage({ lines, subtotalKobo, branchName: branch?.name })
  const canCheckout = Boolean(branch) && soldOutLines.length === 0

  return (
    <div className="mx-auto max-w-[78rem] px-4 pb-40 pt-6 md:px-8 md:pb-24 md:pt-10">
      <h1 className="font-condensed text-display text-ink">Your cart</h1>
      <p className="mt-2 text-muted">{pluralise(count, 'item')}</p>
      {droppedCount > 0 ? (
        <p role="status" className="mt-4 rounded-panel bg-peach px-4 py-3 text-small font-medium">
          {pluralise(droppedCount, 'item')} left the menu or changed price setup, so we took {droppedCount === 1 ? 'it' : 'them'} out.
        </p>
      ) : null}

      <div className="mt-8 grid gap-10 lg:grid-cols-12">
        <ul className="grid content-start gap-2 lg:col-span-7">
          {lines.map((line) => {
            const soldOut = isSoldOut(catalog, branchSlug, line.itemId)
            return (
              <li key={line.key} className="grid grid-cols-[4.5rem_1fr] gap-4 rounded-panel bg-paper p-3 shadow-[inset_0_0_0_1.5px_var(--color-line)] md:grid-cols-[5.5rem_1fr] md:p-4">
                <DishPhoto item={line.item} sizes="88px" />
                <div className="grid min-w-0 gap-1">
                  <div className="flex items-start justify-between gap-3">
                    <Link href={`/menu#item-${line.itemId}`} lang="yo" className="font-chunky text-[1.0625rem] leading-tight text-ink hover:text-ata">{line.item.name}</Link>
                    <button type="button" onClick={() => remove(line.key)} aria-label={`Remove ${line.item.name}`} className="-mr-2 -mt-2 grid size-11 shrink-0 place-items-center rounded-full text-muted transition-colors duration-150 hover:bg-peach hover:text-ata">
                      <CloseIcon className="size-4.5" />
                    </button>
                  </div>
                  {line.optionNames.length > 0 ? <p lang="yo" className="text-small text-ink">{line.optionNames.join(' · ')}</p> : null}
                  {line.note ? <p className="text-small italic text-muted">&ldquo;{line.note}&rdquo;</p> : null}
                  {soldOut ? <p className="text-small font-bold text-ata">Finished for today at {branch?.name}. Remove it or pick another branch.</p> : null}
                  <div className="mt-2 flex items-center justify-between gap-3">
                    <QuantityStepper size="sm" value={line.qty} onChange={(qty) => setQty(line.key, qty)} min={0} label={line.item.name} />
                    <span className="tabular font-bold">{formatNaira(line.totalKobo)}</span>
                  </div>
                </div>
              </li>
            )
          })}
          <li>
            <Link href="/menu" className="inline-flex min-h-11 items-center px-2 font-bold text-ata hover:underline">+ Add more food</Link>
          </li>
        </ul>

        <aside className="lg:col-span-5">
          <div className="grid gap-5 rounded-panel bg-peach p-5 md:p-6 lg:sticky lg:top-28">
            <div>
              <label htmlFor="cart-branch" className="pl-1 text-small font-bold">Branch</label>
              <Select id="cart-branch" className="mt-1.5 font-bold" value={branchSlug ?? ''} onChange={(event) => setBranch(event.target.value)}>
                <option value="" disabled>Pick your branch</option>
                {catalog.branches.map((option) => <option key={option.slug} value={option.slug}>{option.name}</option>)}
              </Select>
            </div>
            <dl className="grid gap-2">
              <div className="flex justify-between"><dt>Subtotal</dt><dd className="tabular font-bold">{formatNaira(subtotalKobo)}</dd></div>
              <div className="flex justify-between text-small text-muted"><dt>Packaging and delivery</dt><dd>Calculated at checkout</dd></div>
            </dl>
            {canCheckout ? (
              <ButtonLink href="/checkout" size="lg" full className="tabular">Checkout · {formatNaira(subtotalKobo)}</ButtonLink>
            ) : (
              <p className="rounded-panel bg-paper px-4 py-3 text-small font-bold">{branch ? 'Remove the finished items to continue.' : 'Pick a branch to continue.'}</p>
            )}
            <a href={whatsappLink(branch?.whatsapp ?? '2349160444329', whatsappText)} className="inline-flex min-h-11 items-center justify-center gap-2 font-bold text-ewedu hover:underline">
              <WhatsAppIcon className="size-5" /> Send this order on WhatsApp instead
            </a>
          </div>
        </aside>
      </div>
    </div>
  )
}
