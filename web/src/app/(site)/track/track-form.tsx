'use client'

import { useRouter } from 'next/navigation'
import { useState, type FC, type FormEvent } from 'react'
import { Button } from '@/components/atoms/button'
import { FieldShell, Input } from '@/components/atoms/fields'

export const TrackForm: FC<{ defaultNumber?: string }> = ({ defaultNumber = '' }) => {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setBusy(true)
    setError(null)
    const response = await fetch('/api/orders/lookup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ number: String(data.get('number') ?? ''), phoneLast4: String(data.get('phoneLast4') ?? '') }) }).catch(() => null)
    const body = (await response?.json().catch(() => null)) as { ok: boolean; number?: string; token?: string; message?: string } | null
    setBusy(false)
    if (!body?.ok || !body.number || !body.token) return setError(body?.message ?? 'We could not check right now. Try again.')
    router.push(`/order/${body.number}?k=${encodeURIComponent(body.token)}`)
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 grid gap-5">
      <FieldShell id="number" label="Order number">
        <Input id="number" name="number" defaultValue={defaultNumber} placeholder="ATT-2611-0042" autoCapitalize="characters" required />
      </FieldShell>
      <FieldShell id="phoneLast4" label="Last 4 digits of your phone">
        <Input id="phoneLast4" name="phoneLast4" inputMode="numeric" pattern="\d{4}" maxLength={4} required />
      </FieldShell>
      {error ? <p role="alert" className="font-bold text-ata">{error}</p> : null}
      <Button type="submit" size="lg" disabled={busy}>{busy ? 'Checking…' : 'Track order'}</Button>
    </form>
  )
}
