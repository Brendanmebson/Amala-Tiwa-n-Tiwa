'use client'

import { useRouter } from 'next/navigation'
import { useState, useTransition, type FC } from 'react'
import { useCatalog } from '@/components/organisms/catalog-provider'
import { cn } from '@/lib/cn'
import { adminPost } from '../admin-fetch'

const toNaira = (kobo: number) => (kobo > 0 ? String(kobo / 100) : '')

const PriceInput: FC<{ label: string; kobo: number; onSave: (naira: number) => Promise<boolean> }> = ({ label, kobo, onSave }) => {
  const [value, setValue] = useState(toNaira(kobo))
  const [state, setState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')
  const commit = async () => {
    const naira = value.trim() === '' ? 0 : Number(value.replace(/[,₦\s]/g, ''))
    if (!Number.isInteger(naira) || naira < 0) return setState('error')
    if (naira * 100 === kobo) return
    setState('saving')
    setState((await onSave(naira)) ? 'saved' : 'error')
  }
  return (
    <span className="relative inline-flex items-center">
      <span aria-hidden className="pointer-events-none absolute left-3 text-muted">₦</span>
      <input
        aria-label={`${label} price in naira`}
        inputMode="numeric"
        value={value}
        placeholder="0"
        onChange={(event) => {
          setValue(event.target.value)
          setState('idle')
        }}
        onBlur={() => void commit()}
        onKeyDown={(event) => event.key === 'Enter' && (event.currentTarget as HTMLInputElement).blur()}
        className={cn('tabular h-11 w-28 rounded-full bg-paper pl-7 pr-3 text-right font-bold shadow-[inset_0_0_0_1.5px_var(--color-line)] focus:shadow-[inset_0_0_0_2px_var(--color-ink)] focus:outline-none', state === 'error' && 'shadow-[inset_0_0_0_2px_var(--color-ata)]')}
      />
      <span className="ml-2 w-12 text-[0.75rem] font-bold" aria-live="polite">{state === 'saving' ? '…' : state === 'saved' ? <span className="text-ewedu">Saved</span> : state === 'error' ? <span className="text-ata">Error</span> : null}</span>
    </span>
  )
}

const Toggle: FC<{ on: boolean; label: string; onChange: (on: boolean) => void; tone?: 'green' | 'dark' }> = ({ on, label, onChange, tone = 'green' }) => (
  <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={() => onChange(!on)} className={cn('relative h-8 w-14 shrink-0 rounded-full transition-colors duration-200', on ? (tone === 'green' ? 'bg-ewedu' : 'bg-ink') : 'bg-line')}>
    <span aria-hidden className={cn('absolute left-0 top-1 size-6 rounded-full bg-paper shadow transition-transform duration-200 ease-out-soft', on ? 'translate-x-7' : 'translate-x-1')} />
  </button>
)

export const MenuManager = () => {
  const { catalog } = useCatalog()
  const router = useRouter()
  const [, startTransition] = useTransition()
  const [branch, setBranch] = useState(catalog.branches[0]?.slug ?? '')
  const [error, setError] = useState<string | null>(null)
  const refresh = () => startTransition(() => router.refresh())

  const save = async (body: unknown) => {
    setError(null)
    const result = await adminPost('/api/admin/menu', body)
    if (!result.ok) setError(result.message ?? 'Could not save.')
    else refresh()
    return result.ok
  }
  const soldOut = new Set(catalog.soldOut[branch] ?? [])

  return (
    <div>
      <h1 className="font-condensed text-[2.25rem] leading-none">Menu & prices</h1>
      <p className="mt-2 max-w-[70ch] text-small text-muted">Prices are in naira and apply to every branch. An item with no price shows &ldquo;Price coming soon&rdquo; and can&apos;t be ordered. &ldquo;Finished today&rdquo; is per branch and clears itself overnight.</p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <label htmlFor="mm-branch" className="text-small font-bold">Sold-out toggles for</label>
        <select id="mm-branch" value={branch} onChange={(event) => setBranch(event.target.value)} className="h-11 rounded-full bg-paper px-4 font-bold shadow-[inset_0_0_0_1.5px_var(--color-line)]">
          {catalog.branches.map((option) => <option key={option.slug} value={option.slug}>{option.name}</option>)}
        </select>
      </div>
      {error ? <p role="alert" className="mt-4 rounded-panel bg-ink px-4 py-3 font-bold text-paper">{error}</p> : null}

      {catalog.categories.map((category) => (
        <section key={category.slug} className="mt-8">
          <h2 className="font-chunky text-title">{category.name}</h2>
          {/* One row per item: a table on wide screens, a stacked card on phones (no hidden sideways scroll). */}
          <div className="mt-3 rounded-panel bg-paper text-small shadow-[inset_0_0_0_1.5px_var(--color-line)]">
            <div aria-hidden className="hidden grid-cols-[minmax(0,1fr)_11rem_7rem_8rem] gap-4 px-4 py-3 font-bold text-muted md:grid">
              <span>Item</span><span>Price</span><span>On menu</span><span>Finished today</span>
            </div>
            <ul>
              {catalog.items.filter((item) => item.category === category.slug).map((item) => (
                <li key={item.id} className="grid grid-cols-2 items-center gap-x-4 gap-y-3 border-t border-line px-4 py-3 first:border-t-0 md:grid-cols-[minmax(0,1fr)_11rem_7rem_8rem] md:py-2 md:first:border-t">
                  <span className="col-span-2 md:col-span-1"><span lang="yo" className="font-bold">{item.name}</span>{item.unit ? <span className="text-muted"> · {item.unit}</span> : null}</span>
                  <span className="col-span-2 md:col-span-1"><PriceInput label={item.name} kobo={item.basePriceKobo} onSave={(naira) => save({ kind: 'item', itemId: item.id, priceNaira: naira })} /></span>
                  <span className="flex items-center gap-2.5">
                    <Toggle on={item.active} label={`${item.name} on menu`} onChange={(on) => void save({ kind: 'item', itemId: item.id, active: on })} />
                    <span aria-hidden className="font-bold text-muted md:hidden">On menu</span>
                  </span>
                  <span className="flex items-center gap-2.5">
                    <Toggle tone="dark" on={soldOut.has(item.id)} label={`${item.name} finished today`} onChange={(on) => void save({ kind: 'soldOut', itemId: item.id, branchSlug: branch, soldOut: on })} />
                    <span aria-hidden className="whitespace-nowrap font-bold text-muted md:hidden">Finished today</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section className="mt-12">
        <h2 className="font-chunky text-title">Options and extras</h2>
        <p className="mt-1 text-small text-muted">Included choices (like which swallow comes with a combo) stay at ₦0. Paid extras follow the matching item&apos;s price unless you set one here, and need a price before customers can pick them.</p>
        <div className="mt-3 grid gap-4 lg:grid-cols-2">
          {catalog.groups.map((group) => (
            <div key={group.id} className="rounded-panel bg-paper p-4 shadow-[inset_0_0_0_1.5px_var(--color-line)]">
              <h3 className="font-bold">{group.name} <span className="font-medium text-muted">· {group.minSelect > 0 ? 'required choice' : 'optional extras'}</span></h3>
              <ul className="mt-2 grid gap-1">
                {group.options.map((option) => (
                  <li key={option.id} className="flex items-center justify-between gap-3 text-small">
                    <span lang="yo">{option.name}</span>
                    {option.extra ? <PriceInput label={option.name} kobo={option.priceKobo} onSave={(naira) => save({ kind: 'option', optionId: option.id, priceNaira: naira })} /> : <span className="text-muted">Included</span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
