import { describe, expect, it } from 'vitest'
import { cn } from './cn'

describe('cn', () => {
  it('keeps a custom font size next to a custom colour', () => {
    expect(cn('text-small', 'text-paper')).toBe('text-small text-paper')
  })
  it('still resolves real conflicts', () => {
    expect(cn('text-ink', 'text-paper')).toBe('text-paper')
    expect(cn('text-small', 'text-title')).toBe('text-title')
  })
})
