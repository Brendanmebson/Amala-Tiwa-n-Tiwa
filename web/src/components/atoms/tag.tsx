import type { FC } from 'react'
import { createTV } from 'tailwind-variants'
import { brandTwMerge } from '@/lib/cn'

const tv = createTV({ twMerge: brandTwMerge })
import type { ItemTag } from '@/domain/types'

const tagStyles = tv({
  base: 'inline-flex h-6 items-center rounded-full px-2.5 text-[0.75rem] font-bold leading-none',
  variants: {
    tag: {
      signature: 'bg-gbegiri text-ink-deep',
      spicy: 'bg-peach text-ata',
      veg: 'bg-[#e4eedc] text-ewedu',
      new: 'bg-peach text-clay',
    },
  },
})

const LABELS: Record<ItemTag, string> = { signature: 'Signature', spicy: 'Spicy', veg: 'Veg', new: 'New' }

export const Tag: FC<{ tag: ItemTag; className?: string }> = ({ tag, className }) => (
  <span className={tagStyles({ tag, class: className })}>{LABELS[tag]}</span>
)
