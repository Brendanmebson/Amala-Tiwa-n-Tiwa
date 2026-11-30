'use client'

import { memo, type FC } from 'react'
import { PlusIcon } from '@/components/atoms/icons'
import { Price } from '@/components/atoms/price'
import { Tag } from '@/components/atoms/tag'
import { DishPhoto } from '@/components/molecules/dish-photo'
import { isPriced } from '@/domain/pricing'
import type { MenuItem } from '@/domain/types'
import { cn } from '@/lib/cn'

type MenuRowProps = { item: MenuItem; soldOut: boolean; inCart: number; onOpen: (id: string) => void }

/** Ref 3's calm list row: round thumb, name, price + Add as one unit. The whole row opens the sheet. */
const MenuRowBase: FC<MenuRowProps> = ({ item, soldOut, inCart, onOpen }) => {
  const priced = isPriced(item)
  const disabled = soldOut || !priced
  return (
    <li className="[content-visibility:auto] [contain-intrinsic-size:auto_8rem]">
      <button
        type="button"
        onClick={() => onOpen(item.id)}
        className={cn(
          'group grid w-full grid-cols-[5.5rem_1fr] items-start gap-4 rounded-panel p-3 text-left transition-colors duration-150 hover:bg-peach md:grid-cols-[6.5rem_1fr] md:p-4',
          soldOut && 'opacity-60',
        )}
      >
        <DishPhoto item={item} sizes="104px" />
        <span className="grid min-w-0 gap-1">
          <span className="flex flex-wrap items-baseline gap-x-2">
            <span lang="yo" className="font-chunky text-[1.125rem] leading-tight text-ink">{item.name}</span>
            {item.localName ? <span className="text-small font-medium text-clay">{item.localName}</span> : null}
          </span>
          <span className="line-clamp-2 text-small text-ink">{item.description}</span>
          <span className="mt-1.5 flex flex-wrap items-center gap-2">
            {soldOut ? <span className="rounded-full bg-ink px-2.5 py-1 text-[0.75rem] font-bold text-paper">Finished for today</span> : null}
            {item.tags.map((tag) => <Tag key={tag} tag={tag} />)}
          </span>
          <span className="mt-2 flex items-center justify-between gap-3">
            <Price kobo={item.basePriceKobo} unit={item.unit} />
            <span
              aria-hidden
              className={cn(
                'inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-small font-bold transition-[background-color,transform] duration-150 ease-out-soft group-active:scale-[0.97]',
                disabled ? 'bg-line text-muted' : 'bg-ata text-paper group-hover:bg-ata-deep',
              )}
            >
              {inCart > 0 && !disabled ? <span className="tabular">{inCart} in cart</span> : <><PlusIcon className="size-4" />Add</>}
            </span>
          </span>
        </span>
      </button>
    </li>
  )
}

export const MenuRow = memo(MenuRowBase)
