'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/atoms/button'
import { FieldShell, Input, Select, Textarea } from '@/components/atoms/fields'
import { useCatalog } from '@/components/organisms/catalog-provider'
import { bulkSchema, type BulkInput } from '@/domain/bulk-schema'

export const BulkForm = () => {
  const { catalog } = useCatalog()
  const [sent, setSent] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<BulkInput>({ resolver: zodResolver(bulkSchema), mode: 'onTouched' })

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null)
    const response = await fetch('/api/bulk', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values) }).catch(() => null)
    const body = (await response?.json().catch(() => null)) as { ok: boolean; message?: string } | null
    if (!body?.ok) return setServerError(body?.message ?? 'We could not send that. Try again or message us on WhatsApp.')
    setSent(true)
  })

  if (sent) return <p role="status" className="mt-10 max-w-xl rounded-panel bg-ewedu p-6 font-bold text-paper">We don receive am! We&apos;ll message you on WhatsApp with a quote.</p>

  const aria = (name: keyof BulkInput) => ({ id: name, 'aria-invalid': errors[name] ? true : undefined, 'aria-describedby': errors[name] ? `${name}-error` : undefined })
  return (
    <form onSubmit={onSubmit} noValidate className="mt-10 grid max-w-xl gap-5">
      <FieldShell id="name" label="Your name" error={errors.name?.message}><Input {...register('name')} {...aria('name')} autoComplete="name" /></FieldShell>
      <FieldShell id="phone" label="WhatsApp number" error={errors.phone?.message}><Input {...register('phone')} {...aria('phone')} type="tel" inputMode="tel" placeholder="0803 123 4567" /></FieldShell>
      <div className="grid gap-5 sm:grid-cols-2">
        <FieldShell id="eventDate" label="Event date" error={errors.eventDate?.message}><Input {...register('eventDate')} {...aria('eventDate')} type="date" /></FieldShell>
        <FieldShell id="guests" label="How many people?" error={errors.guests?.message}><Input {...register('guests')} {...aria('guests')} type="number" inputMode="numeric" min={10} /></FieldShell>
      </div>
      <FieldShell id="branchSlug" label="Nearest branch (optional)">
        <Select {...register('branchSlug')} id="branchSlug" defaultValue=""><option value="">Not sure</option>{catalog.branches.map((branch) => <option key={branch.slug} value={branch.slug}>{branch.name}</option>)}</Select>
      </FieldShell>
      <FieldShell id="details" label="What do you want?" error={errors.details?.message}><Textarea {...register('details')} {...aria('details')} placeholder="Amala, abula and ogunfe for 60 people, delivered to…" /></FieldShell>
      {serverError ? <p role="alert" className="font-bold text-ata">{serverError}</p> : null}
      <Button type="submit" size="lg" disabled={isSubmitting}>{isSubmitting ? 'Sending…' : 'Send enquiry'}</Button>
    </form>
  )
}
