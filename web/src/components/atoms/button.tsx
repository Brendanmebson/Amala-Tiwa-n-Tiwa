import Link from 'next/link'
import type { ComponentProps, FC } from 'react'
import { createTV, type VariantProps } from 'tailwind-variants'
import { brandTwMerge } from '@/lib/cn'

const tv = createTV({ twMerge: brandTwMerge })

export const buttonStyles = tv({
  base: [
    'inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-bold',
    'transition-[background-color,color,box-shadow,transform] duration-150 ease-out-soft',
    'active:scale-[0.97] disabled:pointer-events-none disabled:opacity-45',
  ],
  variants: {
    intent: {
      primary: 'bg-ata text-paper hover:bg-ata-deep',
      secondary: 'bg-paper text-ink shadow-[inset_0_0_0_2px_var(--color-ink)] hover:bg-peach',
      ghost: 'text-ata hover:bg-peach',
      onVermilion: 'bg-ink-deep text-paper hover:bg-ink',
      whatsapp: 'bg-ewedu text-paper hover:bg-[#355a23]',
    },
    size: {
      sm: 'h-10 px-4 text-small',
      md: 'h-12 px-6 text-body',
      lg: 'h-14 px-8 text-[1.0625rem]',
    },
    full: { true: 'w-full' },
  },
  defaultVariants: { intent: 'primary', size: 'md' },
})

type ButtonVariants = VariantProps<typeof buttonStyles>

export type ButtonProps = ComponentProps<'button'> & ButtonVariants

export const Button: FC<ButtonProps> = ({ className, intent, size, full, type = 'button', ...props }) => (
  <button type={type} className={buttonStyles({ intent, size, full, class: className })} {...props} />
)

export type ButtonLinkProps = ComponentProps<typeof Link> & ButtonVariants

export const ButtonLink: FC<ButtonLinkProps> = ({ className, intent, size, full, ...props }) => (
  <Link className={buttonStyles({ intent, size, full, class: className })} {...props} />
)
