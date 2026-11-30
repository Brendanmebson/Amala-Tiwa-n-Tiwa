import type { Metadata } from 'next'
import { toPublicOrder } from '@/domain/order'
import { getOrderForCustomer } from '@/server/order-access'
import { TrackForm } from '../../track/track-form'
import { OrderTracker } from './order-tracker'

export const metadata: Metadata = { title: 'Track your order', robots: { index: false } }

type Props = { params: Promise<{ number: string }>; searchParams: Promise<{ k?: string; ref?: string; placed?: string }> }

const OrderPage = async ({ params, searchParams }: Props) => {
  const { number } = await params
  const { k, ref, placed } = await searchParams
  const order = await getOrderForCustomer(decodeURIComponent(number), k ?? null)
  if (!order || !k) {
    return (
      <div className="mx-auto max-w-[32rem] px-4 py-16">
        <h1 className="font-condensed text-display">Find your order</h1>
        <p className="mt-3">Enter your order number and the last 4 digits of the phone you ordered with.</p>
        <TrackForm defaultNumber={decodeURIComponent(number)} />
      </div>
    )
  }
  return <OrderTracker initial={toPublicOrder(order)} token={k} paystackReference={ref ?? null} justPlaced={placed === '1'} />
}

export default OrderPage
