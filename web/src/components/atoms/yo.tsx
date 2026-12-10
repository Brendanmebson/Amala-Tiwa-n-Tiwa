import type { FC, ReactNode } from 'react'
import { cn } from '@/lib/cn'

/** Yoruba phrase: Montserrat italic, marked lang="yo" for screen readers. */
export const Yo: FC<{ children: ReactNode; className?: string; plain?: boolean }> = ({ children, className, plain = false }) => (
  <span lang="yo" className={cn(!plain && 'font-yoruba font-medium italic', className)}>{children}</span>
)
