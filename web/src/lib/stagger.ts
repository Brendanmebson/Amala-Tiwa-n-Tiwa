import type { CSSProperties } from 'react'

/** Sets --i for the [data-reveal] stagger (60ms per step, see globals.css). */
export const stagger = (index: number) => ({ '--i': index }) as CSSProperties
