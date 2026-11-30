'use client'

import { useEffect, useState, type FC } from 'react'
import { Badge } from '@/components/atoms/badge'
import type { WeeklyHours } from '@/domain/types'
import { openState, type OpenState } from '@/lib/hours'

/** Computed on the client so a statically built page never shows a stale "Open now". */
export const OpenBadge: FC<{ hours: WeeklyHours; confirmed: boolean; className?: string }> = ({ hours, confirmed, className }) => {
  const [state, setState] = useState<OpenState | null>(null)
  useEffect(() => {
    const update = () => setState(openState(hours))
    update()
    const timer = window.setInterval(update, 60_000)
    return () => window.clearInterval(timer)
  }, [hours])
  if (!state) return <span className={className} />
  // Unconfirmed hours: say nothing rather than show a placeholder badge (TODO_CLIENT).
  if (!confirmed) return null
  return state.open ? (
    <Badge tone="open" dot className={className}>Open now · till {state.closesAt}</Badge>
  ) : (
    <Badge tone="closed" className={className}>Closed{state.nextOpen ? ` · opens ${state.nextOpen}` : ''}</Badge>
  )
}
