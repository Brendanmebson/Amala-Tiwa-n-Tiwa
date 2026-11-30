import type { FC } from 'react'

/** The logo's smile, drawn as one thick arc. Replaces the Build Pack's adire strip. */
export const SmileArc: FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden className={className}>
    <path d="M8 10C120 58 280 58 392 10" fill="none" stroke="currentColor" strokeWidth="12" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
  </svg>
)
