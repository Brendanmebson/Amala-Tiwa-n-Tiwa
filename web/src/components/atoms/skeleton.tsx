import type { FC } from 'react'
import { cn } from '@/lib/cn'

export const Skeleton: FC<{ className?: string }> = ({ className }) => (
  <span aria-hidden className={cn('block animate-pulse rounded-full bg-line motion-reduce:animate-none', className)} />
)
