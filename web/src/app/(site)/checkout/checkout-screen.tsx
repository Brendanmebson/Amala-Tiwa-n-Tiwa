'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useState, type FC, type ReactNode } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { Button, ButtonLink } from '@/components/atoms/button'
import { Choice, FieldShell, Input, Select, Textarea } from '@/components/atoms/fields'
import { Skeleton } from '@/components/atoms/skeleton'
import { useCatalog } from '@/components/organisms/catalog-provider'
import { findBranchIn, isSoldOut } from '@/domain/catalog'
import { isDemoPricing } from '@/content/menu'
import { checkoutSchema, type CheckoutInput } from '@/domain/checkout-schema'
import { useCartSummary } from '@/hooks/use-cart-summary'
import { cn } from '@/lib/cn'
import { formatNaira, pluralise } from '@/lib/format'
import { openState } from '@/lib/hours'
import { useCart } from '@/stores/cart'

const Section: FC<{ step: string; title: string; children: ReactNode }> = ({ step, title, children }) => (
  <section className="rounded-panel bg-paper p-5 shadow-[inset_0_0_0_1.5px_var(--color-line)] md:p-7">
    <h2 className="flex items-baseline gap-3 font-chunky text-title text-ink">
      <span className="font-condensed text-[1.75rem] text-vermilion" aria-hidden>{step}</span>
      {title}
    </h2>
    <div className="mt-5 grid gap-5">{children}</div>
  </section>
)

const errorProps = (id: string, message: string | undefined) => ({ id, 'aria-invalid': message ? true : undefined, 'aria-describedby': message ? `${id}-error` : `${id}-hint` })

export const CheckoutScreen: FC<{ paystackEnabled: boolean }> = ({ paystackEnabled }) => {
  const router = useRouter()
  const { catalog } = useCatalog()
  const { lines, count, subtotalKobo } = useCartSummary()
  const branchSlug = useCart((state) => state.branchSlug)
  const clear = useCart((state) => state.clear)
  const [hydrated, setHydrated] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
  const [now, setNow] = useState<Date | null>(null)
  const [summaryOpen, setSummaryOpen] = useState(false)

  useEffect(() => {
    if (useCart.persist.hasHydrated()) setHydrated(true)
    const unsubscribe = useCart.persist.onFinishHydration(() => setHydrated(true))
    setNow(new Date())
    const timer = window.setInterval(() => setNow(new Date()), 60_000)
    return () => {
      unsubscribe()
      window.clearInterval(timer)
    }
  }, [])

  const branch = findBranchIn(catalog, branchSlug)
  const cartLines = useMemo(() => lines.map(({ itemId, optionIds, qty, note }) => ({ itemId, optionIds: [...optionIds], qty, note })), [lines])

  const form = useForm<CheckoutInput>({
    resolver: zodResolver(checkoutSchema),
    mode: 'onTouched',
    defaultValues: { branchSlug: branchSlug ?? '', lines: cartLines, name: '', phone: '', email: '', fulfilment: 'pickup', zoneId: '', address: '', pickupTime: '', notes: '', paymentMethod: paystackEnabled ? 'paystack' : 'pay_on_delivery' },
  })
  const { register, handleSubmit, setValue, control, formState } = form
  const { errors, isSubmitting } = formState

  useEffect(() => setValue('branchSlug', branchSlug ?? ''), [branchSlug, setValue])
  useEffect(() => setValue('lines', cartLines), [cartLines, setValue])

  const fulfilment = useWatch({ control, name: 'fulfilment' })
  const zoneId = useWatch({ control, name: 'zoneId' })
  const paymentMethod = useWatch({ control, name: 'paymentMethod' })

  const zones = branch?.zones.filter((zone) => zone.active) ?? []
  const zone = zones.find((candidate) => candidate.id === zoneId)
  const deliveryFee = fulfilment === 'delivery' ? (zone?.feeKobo ?? 0) : 0
  const packaging = branch?.packagingFeeKobo ?? 0
  const total = subtotalKobo + deliveryFee + packaging
  const open = branch && now ? openState(branch.hours, now) : null
  const belowMinimum = branch ? subtotalKobo < branch.minOrderKobo : false
  const soldOut = lines.some((line) => isSoldOut(catalog, branchSlug, line.itemId))
  const blocked = !branch || !branch.acceptsOnlineOrders || (open !== null && !open.open) || belowMinimum || soldOut
  const payOptions = [
    (paystackEnabled || isDemoPricing) && { value: 'paystack' as const, label: 'Pay now: card, transfer or USSD', aside: 'Paystack' },
    branch?.allowsPayOnDelivery && { value: 'pay_on_delivery' as const, label: fulfilment === 'delivery' ? 'Pay when the food lands' : 'Pay at the counter', aside: 'Cash, POS or transfer' },
  ].filter(Boolean) as { value: CheckoutInput['paymentMethod']; label: string; aside: string }[]

  useEffect(() => {
    if (payOptions.length > 0 && !payOptions.some((option) => option.value === paymentMethod)) setValue('paymentMethod', payOptions[0]!.value)
  }, [payOptions, paymentMethod, setValue])

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null)
    const response = await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values) }).catch(() => null)
    const body = (await response?.json().catch(() => null)) as { ok: boolean; message?: string; number?: string; token?: string; paymentUrl?: string | null } | null
    if (!response || !body?.ok || !body.number || !body.token) {
      setServerError(body?.message ?? 'We could not reach the kitchen. Check your connection and try again.')
      return
    }
    try {
      window.localStorage.setItem('att-last-order', JSON.stringify({ number: body.number, token: body.token }))
    } catch {}
    clear()
    if (body.paymentUrl) window.location.assign(body.paymentUrl)
    else router.push(`/order/${body.number}?k=${encodeURIComponent(body.token)}&placed=1`)
  })

  if (!hydrated) {
    return (
      <div className="mx-auto grid max-w-[48rem] gap-4 px-4 py-10" aria-busy="true" aria-label="Loading checkout">
        <Skeleton className="h-12 w-1/2" />
        <Skeleton className="h-64 w-full rounded-panel" />
      </div>
    )
  }

  if (count === 0) {
    return (
      <section className="mx-auto max-w-[40rem] px-4 py-24 text-center">
        <h1 className="font-condensed text-display">Your plate empty o.</h1>
        <p className="mt-3">Add food before you check out.</p>
        <ButtonLink href="/menu" size="lg" className="mt-8">See menu</ButtonLink>
      </section>
    )
  }

  const summary = (
    <div className="grid gap-4">
      <ul className="grid gap-2">
        {lines.map((line) => (
          <li key={line.key} className="flex justify-between gap-4 text-small">
            <span><span className="tabular font-bold">{line.qty}×</span> <span lang="yo">{line.item.name}</span>{line.optionNames.length > 0 ? <span className="block text-muted">{line.optionNames.join(' · ')}</span> : null}</span>
            <span className="tabular shrink-0 font-bold">{formatNaira(line.totalKobo)}</span>
          </li>
        ))}
      </ul>
      <dl className="grid gap-1.5 border-t border-peach-deep pt-4">
        <div className="flex justify-between"><dt>Subtotal</dt><dd className="tabular">{formatNaira(subtotalKobo)}</dd></div>
        {packaging > 0 ? <div className="flex justify-between"><dt>Packaging</dt><dd className="tabular">{formatNaira(packaging)}</dd></div> : null}
        {fulfilment === 'delivery' ? <div className="flex justify-between"><dt>Delivery</dt><dd className="tabular">{zone ? formatNaira(deliveryFee) : 'Pick your area'}</dd></div> : null}
        <div className="mt-2 flex justify-between text-title font-bold"><dt>Total</dt><dd className="tabular">{formatNaira(total)}</dd></div>
      </dl>
    </div>
  )

  return (
    <form onSubmit={onSubmit} noValidate className="mx-auto max-w-[78rem] px-4 pb-40 pt-6 md:px-8 md:pb-24 md:pt-10">
      <Link href="/cart" className="inline-flex min-h-11 items-center text-small font-bold text-ata hover:underline">← Back to cart</Link>
      <h1 className="font-condensed text-display text-ink">Checkout</h1>
      {branch ? <p className="mt-2">Ordering from <strong>{branch.name}</strong> · <Link href="/cart" className="font-bold text-ata underline underline-offset-4">change</Link></p> : null}

      {!branch ? <p role="alert" className="mt-6 rounded-panel bg-peach px-5 py-4 font-bold">Pick a branch in your cart first.</p> : null}
      {branch && !branch.acceptsOnlineOrders ? <p role="alert" className="mt-6 rounded-panel bg-ink px-5 py-4 font-bold text-paper">{branch.name} is not taking online orders right now. Order on WhatsApp instead.</p> : null}
      {branch && open && !open.open ? <p role="alert" className="mt-6 rounded-panel bg-ink px-5 py-4 font-bold text-paper">This branch don close for today. We open again {open.nextOpen ?? 'soon'}.</p> : null}
      {belowMinimum && branch ? <p role="alert" className="mt-6 rounded-panel bg-peach px-5 py-4 font-bold">Minimum order at {branch.name} is {formatNaira(branch.minOrderKobo)}.</p> : null}
      {soldOut ? <p role="alert" className="mt-6 rounded-panel bg-peach px-5 py-4 font-bold">Some items don finish for today. <Link href="/cart" className="underline">Update your cart</Link>.</p> : null}

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="grid content-start gap-5 lg:col-span-7">
          {/* Mobile: collapsible summary */}
          <div className="rounded-panel bg-peach lg:hidden">
            <button type="button" onClick={() => setSummaryOpen((value) => !value)} aria-expanded={summaryOpen} className="flex min-h-14 w-full items-center justify-between px-5 font-bold">
              <span>{pluralise(count, 'item')}</span>
              <span className="tabular">{formatNaira(total)} {summaryOpen ? '▴' : '▾'}</span>
            </button>
            {summaryOpen ? <div className="px-5 pb-5">{summary}</div> : null}
          </div>

          <Section step="1" title="Your details">
            <FieldShell id="name" label="Your name" error={errors.name?.message}>
              <Input {...register('name')} {...errorProps('name', errors.name?.message)} autoComplete="name" />
            </FieldShell>
            <FieldShell id="phone" label="Phone number" hint="The branch calls this number if anything changes." error={errors.phone?.message}>
              <Input {...register('phone')} {...errorProps('phone', errors.phone?.message)} type="tel" inputMode="tel" autoComplete="tel" placeholder="0803 123 4567" />
            </FieldShell>
            <FieldShell id="email" label={paymentMethod === 'paystack' ? 'Email (for your Paystack receipt)' : 'Email (optional)'} error={errors.email?.message}>
              <Input {...register('email')} {...errorProps('email', errors.email?.message)} type="email" autoComplete="email" inputMode="email" />
            </FieldShell>
          </Section>

          <Section step="2" title="Delivery or pickup">
            <div role="radiogroup" aria-label="Delivery or pickup" className="grid grid-cols-2 gap-2 rounded-full bg-peach p-1">
              {(['pickup', 'delivery'] as const).map((value) => (
                <label key={value} className={cn('flex h-12 cursor-pointer items-center justify-center rounded-full font-bold transition-colors duration-150 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-gbegiri', fulfilment === value ? 'bg-paper text-ink shadow-float' : 'text-ink/75')}>
                  <input type="radio" value={value} {...register('fulfilment')} className="sr-only" />
                  {value === 'pickup' ? 'Pickup' : 'Delivery'}
                </label>
              ))}
            </div>
            {fulfilment === 'delivery' ? (
              zones.length === 0 ? (
                <p className="rounded-panel bg-peach px-4 py-3 text-small font-medium">Online delivery from this branch is coming soon. Choose pickup, or send your order on WhatsApp for delivery.</p>
              ) : (
                <>
                  <FieldShell id="zoneId" label="Delivery area" error={errors.zoneId?.message} hint={zone ? `About ${zone.etaMinutes} minutes · ${formatNaira(zone.feeKobo)}` : 'The fee shows once you pick.'}>
                    <Select {...register('zoneId')} {...errorProps('zoneId', errors.zoneId?.message)}>
                      <option value="">Pick your area</option>
                      {zones.map((option) => <option key={option.id} value={option.id}>{option.name} · {formatNaira(option.feeKobo)}</option>)}
                    </Select>
                  </FieldShell>
                  <FieldShell id="address" label="Address and landmark" error={errors.address?.message}>
                    <Textarea {...register('address')} {...errorProps('address', errors.address?.message)} autoComplete="street-address" placeholder="House number, street, area. Nearest bus stop or landmark." />
                  </FieldShell>
                </>
              )
            ) : (
              <FieldShell id="pickupTime" label="Pickup time" hint={branch ? `From ${branch.name}, ${branch.landmark}.` : undefined}>
                <Select {...register('pickupTime')} id="pickupTime">
                  <option value="">As soon as it&apos;s ready (about 20 minutes)</option>
                  <option value="In 45 minutes">In 45 minutes</option>
                  <option value="In 1 hour">In 1 hour</option>
                  <option value="In 2 hours">In 2 hours</option>
                </Select>
              </FieldShell>
            )}
            <FieldShell id="notes" label="Note for the branch (optional)">
              <Textarea {...register('notes')} id="notes" maxLength={300} placeholder="Gate code, call when you reach…" />
            </FieldShell>
          </Section>

          <Section step="3" title="Payment">
            {payOptions.length === 0 ? (
              <p className="rounded-panel bg-peach px-4 py-3 text-small font-medium">Online payment is not set up yet. Send your order on WhatsApp and the branch will tell you how to pay.</p>
            ) : (
              <div role="radiogroup" aria-label="Payment" className="grid gap-1">
                {payOptions.map((option) => (
                  <Choice key={option.value} kind="radio" value={option.value} {...register('paymentMethod')} label={option.label} aside={<span className="text-muted">{option.aside}</span>} />
                ))}
              </div>
            )}
            {isDemoPricing ? <p className="text-small text-muted">Sample checkout: payments are simulated and no money is taken.</p> : null}
            {!paystackEnabled && !isDemoPricing ? <p className="text-small text-muted">Card and transfer payment is coming soon.</p> : null}
          </Section>
        </div>

        <aside className="lg:col-span-5">
          <div className="grid gap-5 lg:sticky lg:top-28">
            <div className="hidden rounded-panel bg-peach p-6 lg:block">
              <h2 className="font-chunky text-title">Your order</h2>
              <div className="mt-4">{summary}</div>
            </div>
            {serverError ? <p role="alert" className="rounded-panel bg-ink px-5 py-4 font-bold text-paper">{serverError}</p> : null}
            {Object.keys(errors).length > 0 && !serverError ? <p role="alert" className="text-small font-bold text-ata">Check the fields marked in red.</p> : null}
            <div className="pb-safe fixed inset-x-0 bottom-16 z-30 border-t border-line bg-paper p-3 md:static md:border-0 md:bg-transparent md:p-0">
              <Button type="submit" size="lg" full disabled={blocked || isSubmitting || payOptions.length === 0} className="tabular">
                {isSubmitting ? 'Placing your order…' : paymentMethod === 'paystack' ? `Pay · ${formatNaira(total)}` : `Place order · ${formatNaira(total)}`}
              </Button>
            </div>
          </div>
        </aside>
      </div>
    </form>
  )
}
