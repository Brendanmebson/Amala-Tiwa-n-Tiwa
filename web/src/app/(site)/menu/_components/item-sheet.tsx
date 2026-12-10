'use client'

import Image from 'next/image'
import { useEffect, useMemo, useRef, useState, type FC } from 'react'
import { Button } from '@/components/atoms/button'
import { Choice, Textarea } from '@/components/atoms/fields'
import { Price } from '@/components/atoms/price'
import { QuantityStepper } from '@/components/atoms/quantity-stepper'
import { Tag } from '@/components/atoms/tag'
import { DishPhoto } from '@/components/molecules/dish-photo'
import { Sheet, SheetContent, SheetTitle } from '@/components/molecules/sheet'
import { isPriced, unitPriceKobo, validateSelection } from '@/domain/pricing'
import type { MenuItem, ModifierGroup } from '@/domain/types'
import { formatNaira } from '@/lib/format'
import { useCart } from '@/stores/cart'

/** The dish photo, edge to edge. No photo yet: the branded placeholder, centred on peach. */
const SheetPhoto: FC<{ item: MenuItem; sizes: string }> = ({ item, sizes }) =>
  item.image ? (
    <Image quality={90} src={item.image.src} alt={item.image.alt} fill sizes={sizes} className="object-cover" />
  ) : (
    <div className="absolute inset-0 grid place-items-center bg-[linear-gradient(145deg,var(--color-peach),var(--color-peach-deep))]">
      <DishPhoto item={item} sizes="160px" className="w-32 lg:w-40" />
    </div>
  )

type ItemSheetProps = {
  item: MenuItem | null
  groups: readonly ModifierGroup[]
  soldOut: boolean
  onClose: () => void
}

type Snapshot = { item: MenuItem; groups: readonly ModifierGroup[]; soldOut: boolean; session: number }

/**
 * Bottom sheet on mobile, modal on desktop (see molecules/sheet).
 * Keeps the last item on screen while the sheet animates out, and starts a
 * fresh session (qty, options, note) every time it opens.
 */
export const ItemSheet: FC<ItemSheetProps> = ({ item, groups, soldOut, onClose }) => {
  const [previous, setPrevious] = useState<MenuItem | null>(item)
  const [snapshot, setSnapshot] = useState<Snapshot | null>(item ? { item, groups, soldOut, session: 0 } : null)
  if (item !== previous) {
    setPrevious(item)
    if (item) setSnapshot({ item, groups, soldOut, session: (snapshot?.session ?? 0) + 1 })
  }

  return (
    <Sheet open={item !== null} onOpenChange={(open) => !open && onClose()}>
      {snapshot ? (
        <SheetContent className="lg:h-[min(88dvh,44rem)] md:max-w-[40rem] lg:max-w-[60rem]" onOpenAutoFocus={(event) => event.preventDefault()}>
          <ItemSheetBody key={snapshot.session} {...snapshot} soldOut={item ? soldOut : snapshot.soldOut} onClose={onClose} />
        </SheetContent>
      ) : null}
    </Sheet>
  )
}

type ItemSheetBodyProps = Omit<Snapshot, 'session'> & { onClose: () => void }

const ItemSheetBody: FC<ItemSheetBodyProps> = ({ item, groups, soldOut, onClose }) => {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const add = useCart((state) => state.add)
  const [optionIds, setOptionIds] = useState<string[]>([])
  const [qty, setQty] = useState(1)
  const [note, setNote] = useState('')
  const [showErrors, setShowErrors] = useState(false)

  // Land focus on the title, not the close button, so no focus ring flashes on open.
  useEffect(() => {
    const frame = requestAnimationFrame(() => titleRef.current?.focus({ preventScroll: true }))
    return () => cancelAnimationFrame(frame)
  }, [])

  const problems = useMemo(() => validateSelection(groups, optionIds), [groups, optionIds])
  const unit = unitPriceKobo(item, groups, optionIds)
  const canOrder = isPriced(item) && !soldOut

  const toggle = (group: ModifierGroup, optionId: string) => {
    setOptionIds((current) => {
      const inGroup = new Set(group.options.map((option) => option.id))
      if (group.maxSelect === 1) return [...current.filter((id) => !inGroup.has(id)), optionId]
      if (current.includes(optionId)) return current.filter((id) => id !== optionId)
      const chosenInGroup = current.filter((id) => inGroup.has(id)).length
      return chosenInGroup >= group.maxSelect ? current : [...current, optionId]
    })
  }

  const submit = () => {
    if (!canOrder) return
    if (problems.length > 0) {
      setShowErrors(true)
      document.getElementById(`group-${problems[0]?.groupId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    add({ itemId: item.id, optionIds, qty, note: note.trim() || undefined })
    onClose()
  }

  return (
    <div className="relative flex max-h-[inherit] min-h-0 flex-1 flex-col lg:grid lg:h-full lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)]">
      {/* Laptop and up: the plate gets its own column and never scrolls away. */}
      <div aria-hidden className="relative hidden overflow-hidden bg-peach lg:block">
        <SheetPhoto item={item} sizes="384px" />
      </div>

      <div className="flex min-h-0 flex-col lg:h-full">
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <div className="relative aspect-[16/10] overflow-hidden bg-peach md:aspect-[2/1] lg:hidden">
          <SheetPhoto item={item} sizes="(min-width: 768px) 640px, 100vw" />
          <span aria-hidden className="absolute left-1/2 top-2.5 z-10 h-1.5 w-10 -translate-x-1/2 rounded-full bg-paper/80 md:hidden" />
        </div>
        <div className="px-6 pt-6 lg:pr-20 lg:pt-10">
          <SheetTitle ref={titleRef} tabIndex={-1} lang="yo" className="pr-12 outline-none font-chunky text-title text-ink md:pr-14 lg:pr-0 lg:text-[2rem] lg:leading-[1.05]">{item.name}</SheetTitle>
          {item.localName ? <p className="mt-1 font-medium text-clay">{item.localName}</p> : null}
          <p className="mt-3">{item.description}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Price kobo={item.basePriceKobo} unit={item.unit} pill />
            {item.tags.map((tag) => <Tag key={tag} tag={tag} />)}
          </div>
          {soldOut ? <p className="mt-4 rounded-panel bg-ink px-4 py-3 font-bold text-paper">Finished for today at this branch. Try another branch or come back tomorrow.</p> : null}
          {!isPriced(item) ? (
            <p className="mt-4 rounded-panel bg-peach px-4 py-3 text-small">
              We&apos;re still confirming this price. Order it on WhatsApp and the branch will tell you the price.
            </p>
          ) : null}
        </div>

        {groups.map((group) => {
          const required = group.minSelect > 0
          const problem = showErrors ? problems.find((p) => p.groupId === group.id) : undefined
          return (
            <fieldset key={group.id} id={`group-${group.id}`} className="mt-6 px-4 lg:mt-8" aria-describedby={problem ? `${group.id}-problem` : undefined}>
              <legend className="flex w-full items-center justify-between gap-3 px-2">
                <span className="font-bold">{group.name}</span>
                <span className={required ? 'rounded-full bg-ink px-2.5 py-1 text-[0.75rem] font-bold text-paper' : 'text-small text-muted'}>
                  {required ? 'Required' : `Optional · up to ${group.maxSelect}`}
                </span>
              </legend>
              {problem ? <p id={`${group.id}-problem`} className="mt-1 px-2 text-small font-bold text-ata">{problem.message}</p> : null}
              <div className="mt-2 grid gap-1">
                {group.options.map((option) => (
                  <Choice
                    key={option.id}
                    kind={group.maxSelect === 1 ? 'radio' : 'checkbox'}
                    name={group.id}
                    value={option.id}
                    checked={optionIds.includes(option.id)}
                    disabled={!option.available || !canOrder}
                    onChange={() => toggle(group, option.id)}
                    label={<span lang="yo">{option.name}</span>}
                    aside={option.available ? (option.priceKobo > 0 ? <span className="tabular font-bold">+{formatNaira(option.priceKobo)}</span> : <span className="text-muted">Included</span>) : <span className="text-muted">Price soon</span>}
                  />
                ))}
              </div>
            </fieldset>
          )
        })}

        {canOrder ? (
          <div className="mt-6 px-6 pb-6">
            <label htmlFor="item-note" className="text-small font-bold">Note for the kitchen <span className="font-medium text-muted">(optional)</span></label>
            <Textarea id="item-note" value={note} maxLength={140} onChange={(event) => setNote(event.target.value)} placeholder="Less pepper, extra stew…" className="mt-1.5" />
          </div>
        ) : (
          <div className="h-6" />
        )}
      </div>

      <div className="pb-safe flex shrink-0 items-center gap-3 border-t border-line bg-paper px-4 py-3 md:px-6 md:py-4">
        {canOrder ? (
          <>
            <QuantityStepper value={qty} onChange={setQty} min={1} label={item.name} />
            <Button size="lg" full onClick={submit} className="tabular min-w-0 px-5 md:px-8">
              <span>Add<span className="sr-only sm:not-sr-only"> to order</span> · {formatNaira(unit * qty)}</span>
            </Button>
          </>
        ) : (
          <Button size="lg" full intent="secondary" onClick={onClose}>Back to menu</Button>
        )}
      </div>
      </div>
    </div>
  )
}
