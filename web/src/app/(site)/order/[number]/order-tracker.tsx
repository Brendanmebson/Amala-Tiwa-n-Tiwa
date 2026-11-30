'use client'

import { useEffect, useState, type FC } from 'react'
import { Badge } from '@/components/atoms/badge'
import { ButtonLink } from '@/components/atoms/button'
import { WhatsAppIcon } from '@/components/atoms/icons'
import { useCatalog } from '@/components/organisms/catalog-provider'
import { findBranchIn } from '@/domain/catalog'
import { CUSTOMER_STATUS_LABEL, type OrderStatus, type PublicOrder } from '@/domain/order'
import { cn } from '@/lib/cn'
import { formatNaira } from '@/lib/format'
import { whatsappLink } from '@/lib/whatsapp'
import { useCart } from '@/stores/cart'

type Props = { initial: PublicOrder; token: string; paystackReference: string | null; justPlaced: boolean }

const timelineFor = (order: PublicOrder): OrderStatus[] => [
  ...(order.paymentMethod === 'paystack' ? (['pending_payment'] as const) : []),
  'received',
  'confirmed',
  'preparing',
  order.fulfilment === 'delivery' ? 'out_for_delivery' : 'ready',
  'completed',
]

const time = (iso: string) => new Date(iso).toLocaleTimeString('en-NG', { hour: 'numeric', minute: '2-digit', timeZone: 'Africa/Lagos' })

export const OrderTracker: FC<Props> = ({ initial, token, paystackReference, justPlaced }) => {
  const [order, setOrder] = useState(initial)
  const [live, setLive] = useState<'connecting' | 'live' | 'paused'>('connecting')
  const [verifying, setVerifying] = useState(Boolean(paystackReference) && initial.paymentStatus !== 'paid')
  const { catalog } = useCatalog()
  const add = useCart((state) => state.add)
  const setBranch = useCart((state) => state.setBranch)
  const branch = findBranchIn(catalog, order.branchSlug)

  useEffect(() => {
    const source = new EventSource(`/api/orders/${order.number}/stream?k=${encodeURIComponent(token)}`)
    source.addEventListener('update', (event) => {
      setOrder(JSON.parse((event as MessageEvent<string>).data) as PublicOrder)
      setLive('live')
    })
    source.addEventListener('open', () => setLive('live'))
    source.addEventListener('error', () => setLive('paused'))
    return () => source.close()
  }, [order.number, token])

  // Back from Paystack: confirm with the server in case the webhook is late.
  useEffect(() => {
    if (!paystackReference || initial.paymentStatus === 'paid') return
    let cancelled = false
    const verify = async () => {
      await fetch(`/api/paystack/verify?reference=${encodeURIComponent(paystackReference)}`).catch(() => null)
      if (!cancelled) setVerifying(false)
    }
    void verify()
    return () => {
      cancelled = true
    }
  }, [paystackReference, initial.paymentStatus])

  const steps = timelineFor(order)
  const currentIndex = steps.indexOf(order.status)
  const cancelled = order.status === 'cancelled'
  const reachedAt = (status: OrderStatus) => order.events.find((event) => event.status === status)?.at

  const orderAgain = () => {
    setBranch(order.branchSlug)
    order.lines.forEach((line) => add({ itemId: line.itemId, optionIds: line.optionIds, qty: line.qty, note: line.note }))
    window.location.assign('/cart')
  }

  const paymentBadge =
    order.paymentStatus === 'paid' ? <Badge tone="open">Paid</Badge>
    : order.paymentStatus === 'failed' ? <Badge tone="soldOut">Payment failed</Badge>
    : order.paymentStatus === 'pending' ? <Badge tone="warning">{verifying ? 'Checking payment…' : 'Waiting for payment'}</Badge>
    : <Badge tone="closed">{order.fulfilment === 'delivery' ? 'Pay on delivery' : 'Pay at the counter'}</Badge>

  return (
    <div className="mx-auto max-w-[56rem] px-4 pb-32 pt-8 md:px-8 md:pt-12">
      {justPlaced || (paystackReference && order.paymentStatus === 'paid') ? (
        <p role="status" className="mb-6 rounded-panel bg-ewedu px-5 py-4 font-bold text-paper">
          {order.paymentStatus === 'paid' ? `Payment don land! Your order number is ${order.number}.` : `Order placed! Your order number is ${order.number}.`}
        </p>
      ) : null}
      {order.paymentStatus === 'failed' ? (
        <p role="alert" className="mb-6 rounded-panel bg-ink px-5 py-4 font-bold text-paper">Payment no go through. Try again or pick pay on delivery.</p>
      ) : null}

      <p className="text-small font-bold text-clay">Order</p>
      <h1 className="tabular font-condensed text-display-xl text-ink">{order.number}</h1>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {paymentBadge}
        <span className={cn('inline-flex items-center gap-1.5 text-small', live === 'live' ? 'text-ewedu' : 'text-muted')}>
          <span aria-hidden className={cn('size-2 rounded-full', live === 'live' ? 'bg-ewedu' : 'bg-muted')} />
          {live === 'live' ? 'Live' : live === 'connecting' ? 'Connecting…' : 'Reconnecting…'}
        </span>
      </div>

      <div className="mt-10 grid gap-10 md:grid-cols-12">
        <section aria-labelledby="status-title" className="md:col-span-6">
          <h2 id="status-title" className="sr-only">Status</h2>
          {cancelled ? (
            <div className="rounded-panel bg-ink p-5 text-paper">
              <p className="font-chunky text-title">Order cancelled</p>
              <p className="mt-2">{order.events.at(-1)?.note ?? 'The branch cancelled this order.'}</p>
              {order.paymentStatus === 'paid' ? <p className="mt-2 text-small">You paid online, so the branch will contact you about your refund. See the <a href="/refunds" className="underline">refund policy</a>.</p> : null}
            </div>
          ) : (
            <ol aria-live="polite" className="relative grid gap-0">
              {steps.map((status, index) => {
                const done = index < currentIndex
                const current = index === currentIndex
                const at = reachedAt(status)
                return (
                  <li key={status} className="relative grid grid-cols-[2rem_1fr] gap-4 pb-7 last:pb-0">
                    {index < steps.length - 1 ? <span aria-hidden className={cn('absolute left-[0.9375rem] top-8 h-[calc(100%-2rem)] w-0.5', done ? 'bg-ewedu' : 'bg-line')} /> : null}
                    <span
                      aria-hidden
                      className={cn('relative grid size-8 place-items-center rounded-full', done && 'bg-ewedu text-paper', current && 'bg-gbegiri text-ink-deep', !done && !current && 'bg-line')}
                      style={current ? { animation: 'status-pulse 1.6s var(--ease-out-soft) infinite' } : undefined}
                    >
                      {done ? <svg viewBox="0 0 16 16" className="size-4"><path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg> : null}
                    </span>
                    <div className="pt-1">
                      <p className={cn('font-bold', !done && !current && 'text-muted')}>{CUSTOMER_STATUS_LABEL[status]}{current ? <span className="sr-only"> (current)</span> : null}</p>
                      {at ? <p className="text-small text-muted">{time(at)}</p> : null}
                    </div>
                  </li>
                )
              })}
            </ol>
          )}
        </section>

        <section aria-labelledby="items-title" className="md:col-span-6">
          <div className="rounded-panel bg-peach p-5 md:p-6">
            <h2 id="items-title" className="font-chunky text-title">Your order</h2>
            <p className="mt-1 text-small">{branch?.name ?? order.branchSlug} · {order.fulfilment === 'delivery' ? `Delivery to ${order.zoneName ?? 'your address'}` : `Pickup · ${order.scheduledFor ?? 'As soon as ready'}`}</p>
            <ul className="mt-4 grid gap-2">
              {order.lines.map((line, index) => (
                <li key={`${line.itemId}-${index}`} className="flex justify-between gap-4 text-small">
                  <span><span className="tabular font-bold">{line.qty}×</span> <span lang="yo">{line.name}</span>{line.optionNames.length > 0 ? <span className="block text-muted">{line.optionNames.join(' · ')}</span> : null}</span>
                  <span className="tabular shrink-0 font-bold">{formatNaira(line.totalKobo)}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-4 grid gap-1 border-t border-peach-deep pt-4 text-small">
              <div className="flex justify-between"><dt>Subtotal</dt><dd className="tabular">{formatNaira(order.subtotalKobo)}</dd></div>
              {order.packagingFeeKobo > 0 ? <div className="flex justify-between"><dt>Packaging</dt><dd className="tabular">{formatNaira(order.packagingFeeKobo)}</dd></div> : null}
              {order.fulfilment === 'delivery' ? <div className="flex justify-between"><dt>Delivery</dt><dd className="tabular">{formatNaira(order.deliveryFeeKobo)}</dd></div> : null}
              <div className="mt-1 flex justify-between text-body font-bold"><dt>Total</dt><dd className="tabular">{formatNaira(order.totalKobo)}</dd></div>
            </dl>
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <a href={whatsappLink(branch?.whatsapp ?? '2349160444329', `Hello! About my order ${order.number}.`)} className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ewedu px-5 font-bold text-paper">
              <WhatsAppIcon className="size-5" /> Chat with branch
            </a>
            <button type="button" onClick={orderAgain} className="inline-flex h-12 items-center justify-center rounded-full font-bold text-ink shadow-[inset_0_0_0_2px_var(--color-ink)] transition-colors duration-150 hover:bg-peach active:scale-[0.97]">
              Order again
            </button>
          </div>
          <ButtonLink href="/menu" intent="ghost" className="mt-2 w-full">Back to menu</ButtonLink>
        </section>
      </div>
    </div>
  )
}
