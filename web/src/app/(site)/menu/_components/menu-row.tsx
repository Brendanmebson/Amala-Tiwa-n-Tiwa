'use client'

import { memo, type FC } from 'react'
import { PlusIcon } from '@/components/atoms/icons'
import { Price } from '@/components/atoms/price'
import { isPriced } from '@/domain/pricing'
import type { MenuItem } from '@/domain/types'
import { cn } from '@/lib/cn'

type MenuRowProps = { item: MenuItem; soldOut: boolean; inCart: number; onOpen: (id: string) => void }

/** Board-style menu line; opening the row shows the full item details. */
const MenuRowBase: FC<MenuRowProps> = ({ item, soldOut, inCart, onOpen }) => {
  const priced = isPriced(item)
  const disabled = soldOut || !priced
  return (
    <li className="border-b border-[#cbd9d7] last:border-0">
      <button
        type="button"
        onClick={() => onOpen(item.id)}
        className={cn(
          'group flex min-h-11 w-full items-center justify-between gap-2 py-2 text-left transition-colors duration-150 hover:text-ata sm:gap-3 sm:py-2.5',
          soldOut && 'opacity-60',
        )}
      >
        <span className="min-w-0">
          <span lang="yo" className="block font-chunky text-[0.98rem] leading-tight text-ink sm:text-[1.05rem]">{item.name}</span>
          {soldOut ? <span className="mt-0.5 block text-xs font-bold text-ata">Finished for today</span> : null}
          <span className="sr-only">{item.description}</span>
          {item.localName ? <span className="sr-only"> Also known as {item.localName}.</span> : null}
        </span>
        <span className="flex shrink-0 items-center gap-2">
          <span className="text-right">
            <Price kobo={item.basePriceKobo} unit={item.unit} />
            {inCart > 0 && !disabled ? <span className="block text-[0.65rem] font-bold text-ata">{inCart} in cart</span> : null}
          </span>
          <span
            aria-hidden
            className={cn(
              'grid size-8 shrink-0 place-items-center rounded-full transition-[background-color,transform] duration-150 ease-out-soft group-active:scale-[0.97] sm:size-9',
              disabled ? 'bg-line text-muted' : 'bg-ata text-paper group-hover:bg-ata-deep',
            )}
          >
            <PlusIcon className="size-4" />
          </span>
        </span>
      </button>
    </li>
  )
}

export const MenuRow = memo(MenuRowBase)
