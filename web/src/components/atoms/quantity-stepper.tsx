'use client'

import type { FC } from 'react'
import { cn } from '@/lib/cn'

type QuantityStepperProps = {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  label: string
  size?: 'sm' | 'md'
  className?: string
}

export const QuantityStepper: FC<QuantityStepperProps> = ({ value, onChange, min = 0, max = 50, label, size = 'md', className }) => {
  const control = cn(
    'grid place-items-center rounded-full text-ata transition-[background-color,transform] duration-150 ease-out-soft hover:bg-peach active:scale-[0.92] disabled:text-muted disabled:opacity-40',
    size === 'sm' ? 'size-9' : 'size-11',
  )
  return (
    <div role="group" aria-label={label} className={cn('inline-flex items-center rounded-full bg-paper shadow-[inset_0_0_0_1.5px_var(--color-line)]', className)}>
      <button type="button" className={control} onClick={() => onChange(value - 1)} disabled={value <= min} aria-label={`One less ${label}`}>
        <svg viewBox="0 0 16 16" className="size-4" aria-hidden><path d="M3 8h10" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" /></svg>
      </button>
      <output aria-live="polite" className={cn('tabular text-center font-bold', size === 'sm' ? 'w-6 text-small' : 'w-8')}>{value}</output>
      <button type="button" className={control} onClick={() => onChange(value + 1)} disabled={value >= max} aria-label={`One more ${label}`}>
        <svg viewBox="0 0 16 16" className="size-4" aria-hidden><path d="M3 8h10M8 3v10" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" /></svg>
      </button>
    </div>
  )
}
