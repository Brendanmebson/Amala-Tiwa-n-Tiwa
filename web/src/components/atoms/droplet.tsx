import type { FC } from 'react'
import { cn } from '@/lib/cn'

/** Teardrop splash from the printed board. Takes its colour from the text colour class. */
export const Droplet: FC<{ className?: string }> = ({ className }) => (
  <svg aria-hidden viewBox="0 0 40 52" className={cn('pointer-events-none absolute', className)}>
    <path d="M20 2C20 2 4 24 4 34a16 16 0 0 0 32 0C36 24 20 2 20 2Z" fill="currentColor" />
  </svg>
)
