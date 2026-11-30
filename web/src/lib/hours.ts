import type { WeeklyHours } from '@/domain/types'

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const

const toMinutes = (hhmm: string) => {
  const [hours = 0, minutes = 0] = hhmm.split(':').map(Number)
  return hours * 60 + minutes
}

/** Lagos is UTC+1 all year (no DST), so we derive Lagos wall time without Intl time zones. */
export const lagosNow = (now = new Date()) => {
  const lagos = new Date(now.getTime() + 60 * 60 * 1000)
  return { day: lagos.getUTCDay() as 0 | 1 | 2 | 3 | 4 | 5 | 6, minutes: lagos.getUTCHours() * 60 + lagos.getUTCMinutes() }
}

const formatTime = (hhmm: string) => {
  const minutes = toMinutes(hhmm)
  const hours24 = Math.floor(minutes / 60)
  const mins = minutes % 60
  const suffix = hours24 >= 12 ? 'pm' : 'am'
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12
  return mins === 0 ? `${hours12}${suffix}` : `${hours12}:${String(mins).padStart(2, '0')}${suffix}`
}

export type OpenState = { open: true; closesAt: string } | { open: false; nextOpen: string | null }

export const openState = (hours: WeeklyHours, now = new Date()): OpenState => {
  const { day, minutes } = lagosNow(now)
  const today = hours[day]
  if (today && minutes >= toMinutes(today.open) && minutes < toMinutes(today.close)) {
    return { open: true, closesAt: formatTime(today.close) }
  }
  if (today && minutes < toMinutes(today.open)) return { open: false, nextOpen: `today ${formatTime(today.open)}` }
  for (let offset = 1; offset <= 7; offset += 1) {
    const nextDay = ((day + offset) % 7) as 0 | 1 | 2 | 3 | 4 | 5 | 6
    const slot = hours[nextDay]
    if (slot) return { open: false, nextOpen: `${offset === 1 ? 'tomorrow' : DAY_NAMES[nextDay]} ${formatTime(slot.open)}` }
  }
  return { open: false, nextOpen: null }
}

/** Compact weekly summary, e.g. ["Mon–Sat 8:30am–8:30pm", "Sun 9:30am–8:30pm"]. */
export const hoursSummary = (hours: WeeklyHours) => {
  const order = [1, 2, 3, 4, 5, 6, 0] as const
  const short = (day: number) => DAY_NAMES[day]?.slice(0, 3) ?? ''
  const label = (day: (typeof order)[number]) => {
    const slot = hours[day]
    return slot ? `${formatTime(slot.open)}–${formatTime(slot.close)}` : 'Closed'
  }
  const runs: { from: number; to: number; text: string }[] = []
  for (const day of order) {
    const text = label(day)
    const last = runs.at(-1)
    if (last && last.text === text) last.to = day
    else runs.push({ from: day, to: day, text })
  }
  return runs.map((run) => `${short(run.from)}${run.from === run.to ? '' : `–${short(run.to)}`} ${run.text}`)
}
