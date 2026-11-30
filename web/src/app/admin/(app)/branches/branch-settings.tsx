'use client'

import { useRouter } from 'next/navigation'
import { useState, type FC } from 'react'
import { useCatalog } from '@/components/organisms/catalog-provider'
import type { BranchWithSettings } from '@/domain/branch-settings'
import type { WeeklyHours } from '@/domain/types'
import { adminPost } from '../admin-fetch'

const DAYS = [1, 2, 3, 4, 5, 6, 0] as const
const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

type ZoneDraft = { id: string; name: string; feeNaira: string; etaMinutes: string; active: boolean }

const field = 'h-11 rounded-full bg-paper px-4 shadow-[inset_0_0_0_1.5px_var(--color-line)] focus:shadow-[inset_0_0_0_2px_var(--color-ink)] focus:outline-none'

const Check: FC<{ label: string; checked: boolean; onChange: (value: boolean) => void }> = ({ label, checked, onChange }) => (
  <label className="flex min-h-11 cursor-pointer items-center gap-3 font-medium">
    <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} className="size-5 accent-[var(--color-ata)]" />
    {label}
  </label>
)

const BranchEditor: FC<{ branch: BranchWithSettings }> = ({ branch }) => {
  const router = useRouter()
  const [hours, setHours] = useState<WeeklyHours>(branch.hours)
  const [hoursConfirmed, setHoursConfirmed] = useState(branch.hoursConfirmed)
  const [online, setOnline] = useState(branch.acceptsOnlineOrders)
  const [pod, setPod] = useState(branch.allowsPayOnDelivery)
  const [minOrder, setMinOrder] = useState(String(branch.minOrderKobo / 100))
  const [packaging, setPackaging] = useState(String(branch.packagingFeeKobo / 100))
  const [zones, setZones] = useState<ZoneDraft[]>(branch.zones.map((zone) => ({ id: zone.id, name: zone.name, feeNaira: String(zone.feeKobo / 100), etaMinutes: String(zone.etaMinutes), active: zone.active })))
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null)
  const [busy, setBusy] = useState(false)

  const setDay = (day: (typeof DAYS)[number], patch: Partial<{ open: string; close: string }> | null) =>
    setHours((current) => ({ ...current, [day]: patch === null ? null : { open: '09:00', close: '20:00', ...current[day], ...patch } }))

  const save = async () => {
    setBusy(true)
    setStatus(null)
    const result = await adminPost(`/api/admin/branches/${branch.slug}`, {
      hours,
      hoursConfirmed,
      acceptsOnlineOrders: online,
      allowsPayOnDelivery: pod,
      minOrderNaira: Number(minOrder || 0),
      packagingFeeNaira: Number(packaging || 0),
      zones: zones.map((zone) => ({ id: zone.id, name: zone.name, feeNaira: Number(zone.feeNaira || 0), etaMinutes: Number(zone.etaMinutes || 45), active: zone.active })),
    })
    setBusy(false)
    setStatus({ ok: result.ok, text: result.ok ? 'Saved. Customers see it now.' : (result.message ?? 'Could not save.') })
    if (result.ok) router.refresh()
  }

  return (
    <section className="rounded-panel bg-paper p-5 shadow-[inset_0_0_0_1.5px_var(--color-line)] md:p-6">
      <h2 className="font-chunky text-title">{branch.name}</h2>
      <p className="text-small text-muted">{branch.address}</p>
      <div className="mt-4 grid gap-1">
        <Check label="Taking online orders" checked={online} onChange={setOnline} />
        <Check label="Allow pay on delivery / at the counter" checked={pod} onChange={setPod} />
      </div>

      <fieldset className="mt-5">
        <legend className="font-bold">Opening hours (Lagos time)</legend>
        <div className="mt-2 grid gap-2">
          {DAYS.map((day) => {
            const slot = hours[day]
            return (
              <div key={day} className="flex flex-wrap items-center gap-x-2 gap-y-1 text-small">
                <span className="w-full font-bold sm:w-24">{DAY_NAMES[day]}</span>
                {slot ? (
                  <span className="flex items-center gap-2">
                    <input type="time" aria-label={`${DAY_NAMES[day]} opens`} value={slot.open} onChange={(event) => setDay(day, { open: event.target.value })} className={`${field} w-[6.75rem] px-3 sm:w-auto sm:px-4`} />
                    <span>to</span>
                    <input type="time" aria-label={`${DAY_NAMES[day]} closes`} value={slot.close} onChange={(event) => setDay(day, { close: event.target.value })} className={`${field} w-[6.75rem] px-3 sm:w-auto sm:px-4`} />
                    <button type="button" onClick={() => setDay(day, null)} className="h-11 rounded-full px-2 font-bold text-ata hover:bg-peach sm:px-3">Closed</button>
                  </span>
                ) : (
                  <button type="button" onClick={() => setDay(day, {})} className="h-11 rounded-full px-3 font-bold text-ewedu hover:bg-peach">Closed · set hours</button>
                )}
              </div>
            )
          })}
        </div>
        <Check label="These hours are confirmed (hides the “Hours to confirm” badge)" checked={hoursConfirmed} onChange={setHoursConfirmed} />
      </fieldset>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1 text-small font-bold">Minimum order (₦)<input inputMode="numeric" value={minOrder} onChange={(event) => setMinOrder(event.target.value.replace(/\D/g, ''))} className={field} /></label>
        <label className="grid gap-1 text-small font-bold">Packaging fee per order (₦)<input inputMode="numeric" value={packaging} onChange={(event) => setPackaging(event.target.value.replace(/\D/g, ''))} className={field} /></label>
      </div>

      <fieldset className="mt-5">
        <legend className="font-bold">Delivery areas</legend>
        {zones.length === 0 ? <p className="mt-1 text-small text-muted">No delivery areas yet, so customers can only pick up online.</p> : null}
        <div className="mt-2 grid gap-2">
          {zones.map((zone, index) => (
            <div key={zone.id} className="flex flex-wrap items-center gap-2 text-small">
              <input aria-label="Area name" placeholder="Area name" value={zone.name} onChange={(event) => setZones((list) => list.map((item, i) => (i === index ? { ...item, name: event.target.value } : item)))} className={`${field} min-w-40 flex-1`} />
              <input aria-label="Fee in naira" placeholder="Fee ₦" inputMode="numeric" value={zone.feeNaira} onChange={(event) => setZones((list) => list.map((item, i) => (i === index ? { ...item, feeNaira: event.target.value.replace(/\D/g, '') } : item)))} className={`${field} w-24`} />
              <input aria-label="Minutes" placeholder="Mins" inputMode="numeric" value={zone.etaMinutes} onChange={(event) => setZones((list) => list.map((item, i) => (i === index ? { ...item, etaMinutes: event.target.value.replace(/\D/g, '') } : item)))} className={`${field} w-20`} />
              <Check label="On" checked={zone.active} onChange={(value) => setZones((list) => list.map((item, i) => (i === index ? { ...item, active: value } : item)))} />
              <button type="button" onClick={() => setZones((list) => list.filter((_, i) => i !== index))} className="h-11 rounded-full px-3 font-bold text-ata hover:bg-peach">Remove</button>
            </div>
          ))}
        </div>
        <button type="button" onClick={() => setZones((list) => [...list, { id: `${branch.slug}-${crypto.randomUUID().slice(0, 8)}`, name: '', feeNaira: '', etaMinutes: '45', active: true }])} className="mt-2 h-11 rounded-full px-4 font-bold text-ata hover:bg-peach">+ Add area</button>
      </fieldset>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => void save()} disabled={busy} className="inline-flex h-12 items-center rounded-full bg-ata px-6 font-bold text-paper hover:bg-ata-deep disabled:opacity-50">{busy ? 'Saving…' : 'Save branch'}</button>
        {status ? <p role="status" className={status.ok ? 'font-bold text-ewedu' : 'font-bold text-ata'}>{status.text}</p> : null}
      </div>
    </section>
  )
}

export const BranchSettingsList = () => {
  const { catalog } = useCatalog()
  return (
    <div>
      <h1 className="font-condensed text-[2.25rem] leading-none">Branches</h1>
      <p className="mt-2 text-small text-muted">Hours, delivery areas and fees per branch. Changes show on the site straight away.</p>
      <div className="mt-6 grid gap-4 xl:grid-cols-2">
        {catalog.branches.map((branch) => <BranchEditor key={branch.slug} branch={branch} />)}
      </div>
    </div>
  )
}
