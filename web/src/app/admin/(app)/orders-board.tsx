'use client'

import { useCallback, useEffect, useRef, useState, type FC } from 'react'
import { useCatalog } from '@/components/organisms/catalog-provider'
import { NEXT_STATUSES, STAFF_STATUS_LABEL, type Order, type OrderStatus } from '@/domain/order'
import { cn } from '@/lib/cn'
import { formatNaira } from '@/lib/format'

const COLUMNS: { title: string; statuses: OrderStatus[] }[] = [
  { title: 'New', statuses: ['received'] },
  { title: 'Accepted', statuses: ['confirmed'] },
  { title: 'Preparing', statuses: ['preparing'] },
  { title: 'Ready / on the way', statuses: ['ready', 'out_for_delivery'] },
]

const time = (iso: string) => new Date(iso).toLocaleTimeString('en-NG', { hour: 'numeric', minute: '2-digit', timeZone: 'Africa/Lagos' })

/** Two short tones. AudioContext needs one user tap first (browser autoplay rules). */
const useAlertSound = () => {
  const context = useRef<AudioContext | null>(null)
  const [enabled, setEnabled] = useState(false)
  const enable = () => {
    context.current ??= new AudioContext()
    void context.current.resume()
    setEnabled(true)
  }
  const play = useCallback(() => {
    const audio = context.current
    if (!audio || !enabled) return
    ;[0, 0.22].forEach((offset, index) => {
      const oscillator = audio.createOscillator()
      const gain = audio.createGain()
      oscillator.frequency.value = index === 0 ? 880 : 1175
      gain.gain.setValueAtTime(0.0001, audio.currentTime + offset)
      gain.gain.exponentialRampToValueAtTime(0.4, audio.currentTime + offset + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + offset + 0.2)
      oscillator.connect(gain).connect(audio.destination)
      oscillator.start(audio.currentTime + offset)
      oscillator.stop(audio.currentTime + offset + 0.22)
    })
  }, [enabled])
  return { enabled, enable, play }
}

const NEXT_LABEL: Partial<Record<OrderStatus, string>> = { confirmed: 'Accept', preparing: 'Start cooking', ready: 'Ready for pickup', out_for_delivery: 'Rider left', completed: 'Completed' }

const OrderCard: FC<{ order: Order; branchName: string; isNew: boolean; onMove: (number: string, status: OrderStatus, note?: string) => Promise<void> }> = ({ order, branchName, isNew, onMove }) => {
  const [busy, setBusy] = useState(false)
  const next = NEXT_STATUSES[order.status].filter((status) => status !== 'cancelled' && (order.fulfilment === 'delivery' ? status !== 'ready' : status !== 'out_for_delivery'))
  const move = async (status: OrderStatus, note?: string) => {
    setBusy(true)
    await onMove(order.number, status, note)
    setBusy(false)
  }
  const cancel = () => {
    const reason = window.prompt(`Why are you cancelling ${order.number}? The customer sees this.`)
    if (reason && reason.trim().length > 1) void move('cancelled', reason.trim())
  }
  return (
    <article className={cn('rounded-panel bg-paper p-4 shadow-[inset_0_0_0_1.5px_var(--color-line)]', order.status === 'received' && 'shadow-[inset_0_0_0_3px_var(--color-ata)]', isNew && 'animate-[pop-in_300ms_var(--ease-out-soft)]')}>
      <header className="flex items-start justify-between gap-2">
        <div>
          <p className="tabular font-chunky text-[1.0625rem]">{order.number}</p>
          <p className="text-small text-muted">{time(order.createdAt)} · {branchName}</p>
        </div>
        <span className={cn('rounded-full px-2.5 py-1 text-[0.75rem] font-bold', order.paymentStatus === 'paid' ? 'bg-ewedu text-paper' : order.paymentStatus === 'unpaid' ? 'bg-gbegiri text-ink-deep' : 'bg-line text-ink')}>
          {order.paymentStatus === 'paid' ? 'Paid' : order.paymentStatus === 'unpaid' ? 'Collect payment' : order.paymentStatus === 'failed' ? 'Payment failed' : 'Awaiting payment'}
        </span>
      </header>
      <ul className="mt-3 grid gap-1 text-small">
        {order.lines.map((line, index) => (
          <li key={`${line.itemId}-${index}`}>
            <span className="tabular font-bold">{line.qty}×</span> <span lang="yo">{line.name}</span>
            {line.optionNames.length > 0 ? <span className="text-muted"> · {line.optionNames.join(', ')}</span> : null}
            {line.note ? <span className="block italic text-clay">&ldquo;{line.note}&rdquo;</span> : null}
          </li>
        ))}
      </ul>
      <div className="mt-3 border-t border-line pt-3 text-small">
        <p className="font-bold">{order.customer.name} · <a href={`tel:${order.customer.phone}`} className="tabular text-ata underline underline-offset-2">{order.customer.phone}</a></p>
        <p>{order.fulfilment === 'delivery' ? `Delivery · ${order.zoneName ?? ''} · ${order.address ?? ''}` : `Pickup · ${order.scheduledFor ?? 'ASAP'}`}</p>
        {order.notes ? <p className="mt-1 italic text-clay">&ldquo;{order.notes}&rdquo;</p> : null}
        <p className="tabular mt-2 text-body font-bold">{formatNaira(order.totalKobo)}</p>
      </div>
      {next.length > 0 || NEXT_STATUSES[order.status].includes('cancelled') ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {next.map((status) => (
            <button key={status} type="button" disabled={busy} onClick={() => void move(status)} className="inline-flex h-11 flex-1 items-center justify-center rounded-full bg-ata px-4 text-small font-bold text-paper transition-[background-color,transform] duration-150 hover:bg-ata-deep active:scale-[0.97] disabled:opacity-50">
              {NEXT_LABEL[status] ?? STAFF_STATUS_LABEL[status]}
            </button>
          ))}
          {NEXT_STATUSES[order.status].includes('cancelled') ? (
            <button type="button" disabled={busy} onClick={cancel} className="inline-flex h-11 items-center rounded-full px-4 text-small font-bold text-ata hover:bg-peach">Cancel</button>
          ) : null}
        </div>
      ) : null}
    </article>
  )
}

export const OrdersBoard = () => {
  const { catalog } = useCatalog()
  const [branch, setBranch] = useState('')
  const [orders, setOrders] = useState<Order[] | null>(null)
  const [live, setLive] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const seen = useRef<Set<string> | null>(null)
  const [fresh, setFresh] = useState<Set<string>>(new Set())
  const sound = useAlertSound()
  const playRef = useRef(sound.play)
  playRef.current = sound.play

  useEffect(() => {
    seen.current = null
    setOrders(null)
    const source = new EventSource(`/api/admin/orders/stream${branch ? `?branch=${branch}` : ''}`)
    source.addEventListener('update', (event) => {
      const next = JSON.parse((event as MessageEvent<string>).data) as Order[]
      const incoming = next.filter((order) => order.status === 'received').map((order) => order.number)
      if (seen.current) {
        const brandNew = incoming.filter((number) => !seen.current!.has(number))
        if (brandNew.length > 0) {
          playRef.current()
          setFresh(new Set(brandNew))
          document.title = `(${incoming.length}) New orders · Staff`
        }
      }
      seen.current = new Set([...(seen.current ?? []), ...incoming])
      if (incoming.length === 0) document.title = 'Live orders · Staff'
      setOrders(next)
      setLive(true)
    })
    source.addEventListener('error', () => setLive(false))
    return () => source.close()
  }, [branch])

  const move = async (number: string, status: OrderStatus, note?: string) => {
    setError(null)
    const response = await fetch(`/api/admin/orders/${number}/status`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status, note }) }).catch(() => null)
    const body = (await response?.json().catch(() => null)) as { ok: boolean; message?: string } | null
    if (!body?.ok) setError(body?.message ?? 'Could not update the order. Check your connection.')
    if (response?.status === 401) window.location.assign('/admin/login')
  }

  const branchName = (slug: string) => catalog.branches.find((candidate) => candidate.slug === slug)?.name ?? slug
  const awaiting = orders?.filter((order) => order.status === 'pending_payment') ?? []
  const finished = orders?.filter((order) => order.status === 'completed' || order.status === 'cancelled') ?? []

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="font-condensed text-[2.25rem] leading-none">Live orders</h1>
        <span className={cn('inline-flex items-center gap-1.5 text-small font-bold', live ? 'text-ewedu' : 'text-muted')}>
          <span aria-hidden className={cn('size-2 rounded-full', live ? 'bg-ewedu' : 'bg-muted')} />{live ? 'Live' : 'Connecting…'}
        </span>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <label htmlFor="board-branch" className="sr-only">Branch</label>
          <select id="board-branch" value={branch} onChange={(event) => setBranch(event.target.value)} className="h-11 rounded-full bg-paper px-4 font-bold shadow-[inset_0_0_0_1.5px_var(--color-line)]">
            <option value="">All branches</option>
            {catalog.branches.map((option) => <option key={option.slug} value={option.slug}>{option.name}</option>)}
          </select>
          <button type="button" onClick={sound.enable} aria-pressed={sound.enabled} className={cn('inline-flex h-11 items-center rounded-full px-4 text-small font-bold', sound.enabled ? 'bg-ewedu text-paper' : 'bg-gbegiri text-ink-deep')}>
            {sound.enabled ? 'Sound on' : 'Tap to turn on sound alerts'}
          </button>
        </div>
      </div>
      {error ? <p role="alert" className="mt-4 rounded-panel bg-ink px-4 py-3 font-bold text-paper">{error}</p> : null}

      {orders === null ? (
        <p className="mt-10 text-muted">Loading today&apos;s orders…</p>
      ) : (
        <>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {COLUMNS.map((column) => {
              const list = orders.filter((order) => column.statuses.includes(order.status)).sort((a, b) => a.createdAt.localeCompare(b.createdAt))
              return (
                <section key={column.title} aria-label={column.title} className="rounded-panel bg-peach/60 p-3">
                  <h2 className="flex items-center justify-between px-1 pb-3 font-bold">{column.title}<span className="tabular rounded-full bg-paper px-2.5 py-0.5 text-small">{list.length}</span></h2>
                  <div className="grid gap-3">
                    {list.length === 0 ? <p className="px-1 py-6 text-center text-small text-muted">Nothing here.</p> : list.map((order) => <OrderCard key={order.number} order={order} branchName={branchName(order.branchSlug)} isNew={fresh.has(order.number)} onMove={move} />)}
                  </div>
                </section>
              )
            })}
          </div>
          {awaiting.length > 0 ? (
            <details className="mt-6 rounded-panel bg-paper p-4">
              <summary className="cursor-pointer font-bold">Awaiting online payment ({awaiting.length})</summary>
              <div className="mt-3 grid gap-3 md:grid-cols-3">{awaiting.map((order) => <OrderCard key={order.number} order={order} branchName={branchName(order.branchSlug)} isNew={false} onMove={move} />)}</div>
            </details>
          ) : null}
          <details className="mt-3 rounded-panel bg-paper p-4">
            <summary className="cursor-pointer font-bold">Done today ({finished.length})</summary>
            <ul className="mt-3 grid gap-1 text-small">
              {finished.map((order) => (
                <li key={order.number} className="tabular">{order.number} · {time(order.createdAt)} · {branchName(order.branchSlug)} · {formatNaira(order.totalKobo)} · <strong>{STAFF_STATUS_LABEL[order.status]}</strong>{order.status === 'cancelled' ? ` (${order.events.at(-1)?.note ?? ''})` : ''}</li>
              ))}
            </ul>
          </details>
        </>
      )}
    </div>
  )
}
