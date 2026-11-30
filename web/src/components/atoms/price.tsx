import type { FC } from 'react'
import { cn } from '@/lib/cn'
import { formatNaira } from '@/lib/format'

type PriceProps = { kobo: number; unit?: string; pill?: boolean; className?: string }

/** 0 kobo = price not confirmed by the client. Never show ₦0. */
export const Price: FC<PriceProps> = ({ kobo, unit, pill = false, className }) => {
  if (kobo <= 0) return <span className={cn('text-small font-medium text-muted', className)}>Price coming soon</span>
  return (
    <span className={cn('tabular inline-flex items-baseline gap-1 font-bold', pill && 'rounded-full bg-gbegiri px-3 py-1 text-ink-deep', className)}>
      {formatNaira(kobo)}
      {unit ? <span className="text-[0.75rem] font-medium opacity-80">{unit}</span> : null}
    </span>
  )
}
