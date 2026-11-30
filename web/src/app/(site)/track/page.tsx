import type { Metadata } from 'next'
import { TrackForm } from './track-form'

export const metadata: Metadata = { title: 'Track your order' }

const TrackPage = () => (
  <div className="mx-auto max-w-[32rem] px-4 py-16">
    <h1 className="font-condensed text-display">Track your order</h1>
    <p className="mt-3">Enter your order number and the last 4 digits of the phone you ordered with.</p>
    <TrackForm />
  </div>
)

export default TrackPage
