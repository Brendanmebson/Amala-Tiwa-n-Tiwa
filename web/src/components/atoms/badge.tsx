import type { FC, ReactNode } from 'react'
import { createTV, type VariantProps } from 'tailwind-variants'
import { brandTwMerge } from '@/lib/cn'

const tv = createTV({ twMerge: brandTwMerge })

const badgeStyles = tv({
  base: 'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.75rem] font-bold leading-none',
  variants: {
    tone: {
      open: 'bg-ewedu text-paper',
      closed: 'bg-line text-ink',
      warning: 'bg-gbegiri text-ink-deep',
      soldOut: 'bg-ink text-paper',
    },
  },
  defaultVariants: { tone: 'closed' },
})

type BadgeProps = VariantProps<typeof badgeStyles> & { children: ReactNode; className?: string; dot?: boolean }

export const Badge: FC<BadgeProps> = ({ tone, children, className, dot = false }) => (
  <span className={badgeStyles({ tone, class: className })}>
    {dot ? <span aria-hidden className="size-1.5 rounded-full bg-current" /> : null}
    {children}
  </span>
)
