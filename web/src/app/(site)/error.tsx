'use client'

import { Button, ButtonLink } from '@/components/atoms/button'

const ErrorPage = ({ reset }: { error: Error & { digest?: string }; reset: () => void }) => (
  <section className="mx-auto max-w-[40rem] px-4 py-24 text-center">
    <h1 className="font-condensed text-display">We hit a snag loading this page.</h1>
    <p className="mt-3">Your cart is safe. Try again, or order on WhatsApp while we fix it.</p>
    <div className="mt-8 flex justify-center gap-3">
      <Button onClick={reset}>Try again</Button>
      <ButtonLink href="/contact" intent="secondary">Contact us</ButtonLink>
    </div>
  </section>
)

export default ErrorPage
