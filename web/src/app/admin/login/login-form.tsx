'use client'

import { useRouter } from 'next/navigation'
import { useState, type FormEvent } from 'react'
import { Button } from '@/components/atoms/button'
import { FieldShell, Input } from '@/components/atoms/fields'

export const LoginForm = () => {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setBusy(true)
    const response = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: data.get('name'), password: data.get('password') }) }).catch(() => null)
    const body = (await response?.json().catch(() => null)) as { ok: boolean; message?: string } | null
    setBusy(false)
    if (!body?.ok) return setError(body?.message ?? 'Could not sign in.')
    router.replace('/admin')
    router.refresh()
  }
  return (
    <form onSubmit={onSubmit} className="mt-6 grid gap-4">
      <FieldShell id="name" label="Your name" hint="Shown on the orders you move."><Input id="name" name="name" autoComplete="name" required minLength={2} /></FieldShell>
      <FieldShell id="password" label="Staff password"><Input id="password" name="password" type="password" autoComplete="current-password" required /></FieldShell>
      {error ? <p role="alert" className="font-bold text-ata">{error}</p> : null}
      <Button type="submit" size="lg" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</Button>
    </form>
  )
}
