import { describe, expect, it } from 'vitest'
import type { WeeklyHours } from '@/domain/types'
import { hoursSummary, openState } from './hours'

const hours: WeeklyHours = {
  0: null,
  1: { open: '09:00', close: '21:00' },
  2: { open: '09:00', close: '21:00' },
  3: { open: '09:00', close: '21:00' },
  4: { open: '09:00', close: '21:00' },
  5: { open: '09:00', close: '21:00' },
  6: { open: '10:00', close: '18:30' },
}

/* Lagos is UTC+1: 12:00 Lagos = 11:00 UTC. 2026-11-23 is a Monday. */
const lagos = (iso: string) => new Date(`${iso}+01:00`)

describe('openState', () => {
  it('is open inside hours', () => {
    expect(openState(hours, lagos('2026-11-23T12:00:00'))).toEqual({ open: true, closesAt: '9pm' })
  })
  it('says today before opening', () => {
    expect(openState(hours, lagos('2026-11-23T07:30:00'))).toEqual({ open: false, nextOpen: 'today 9am' })
  })
  it('skips a closed Sunday to Monday', () => {
    expect(openState(hours, lagos('2026-11-28T19:00:00'))).toEqual({ open: false, nextOpen: 'Monday 9am' })
  })
})

describe('hoursSummary', () => {
  it('groups runs of equal days', () => {
    expect(hoursSummary(hours)).toEqual(['Mon–Fri 9am–9pm', 'Sat 10am–6:30pm', 'Sun Closed'])
  })
})
