import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { isBulkEnabled } from '@/lib/features'
import { BulkForm } from './bulk-form'

export const metadata: Metadata = { title: 'Party & bulk orders' }

const BulkPage = () => {
  if (!isBulkEnabled()) notFound()
  return (
    <div className="mx-auto max-w-[78rem] px-4 pb-32 pt-8 md:px-8 md:pt-12">
      <h1 className="max-w-[16ch] font-condensed text-display text-ink">Owambe, office lunch or family party? <span className="text-vermilion">We go feed everybody.</span></h1>
      <p className="mt-6 max-w-[52ch] text-[1.0625rem]">Tell us the date, how many people and what you want. We&apos;ll come back to you on WhatsApp with a quote.</p>
      <BulkForm />
    </div>
  )
}

export default BulkPage
