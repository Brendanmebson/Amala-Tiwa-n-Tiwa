import type { FC } from 'react'
import { cn } from '@/lib/cn'

const SOFT_PATH = 'M0 0H1000V150C860 88 700 70 560 118C430 162 300 178 170 120C110 94 52 92 0 118Z'
const DEEP_PATH = 'M0 0H1000V120C930 30 860 180 740 120C620 60 560 10 430 60C300 110 240 190 120 130C70 105 30 60 0 100Z'

/**
 * Wavy band from the printed board. Fills with its text colour, so pass a
 * `text-*` class. `position="bottom"` flips it to wave into the next section.
 * `intensity="deep"` gives a bigger, more undulating edge.
 */
export const WaveEdge: FC<{ className?: string; position?: 'top' | 'bottom'; intensity?: 'soft' | 'deep' }> = ({
  className,
  position = 'top',
  intensity = 'soft',
}) => (
  <svg
    aria-hidden
    viewBox={intensity === 'deep' ? '0 0 1000 200' : '0 0 1000 260'}
    preserveAspectRatio="none"
    className={cn('pointer-events-none absolute inset-x-0 w-full', position === 'bottom' ? 'bottom-0 rotate-180' : 'top-0', className)}
  >
    <path d={intensity === 'deep' ? DEEP_PATH : SOFT_PATH} fill="currentColor" />
  </svg>
)
