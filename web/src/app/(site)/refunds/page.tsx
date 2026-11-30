import type { Metadata } from 'next'
import { LegalPage } from '../_legal'

export const metadata: Metadata = { title: 'Refund policy' }

const RefundsPage = () => (
  <LegalPage title="Refund policy">
    <h2>When we refund</h2>
    <ul>
      <li>You paid online and the branch cancelled your order.</li>
      <li>An item you paid for finished and you did not want a swap.</li>
      <li>Something was wrong with your order. Tell us the same day, with your order number and a photo.</li>
    </ul>
    <h2>How refunds work</h2>
    <p>Online payments are refunded to the card or account you paid with, through Paystack. The branch confirms the amount with you on WhatsApp first. Bank processing times vary.</p>
    <h2>Pay on delivery</h2>
    <p>If you paid on delivery or at the counter, the branch will agree a refund or replacement with you directly.</p>
  </LegalPage>
)

export default RefundsPage
