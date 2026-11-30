import type { Metadata } from 'next'
import { LegalPage } from '../_legal'

export const metadata: Metadata = { title: 'Privacy policy' }

const PrivacyPage = () => (
  <LegalPage title="Privacy policy">
    <p>We collect only what we need to cook and deliver your food.</p>
    <h2>What we collect</h2>
    <ul>
      <li>Your name, phone number and, if you give it, your email.</li>
      <li>Your delivery address and notes for delivery orders.</li>
      <li>What you ordered, from which branch, and the payment status.</li>
    </ul>
    <h2>How we use it</h2>
    <ul>
      <li>To prepare, deliver and support your order.</li>
      <li>To contact you about your order on the phone number you gave.</li>
    </ul>
    <p>We do not sell your data. Card payments are handled by Paystack under their own privacy policy.</p>
    <h2>Your cart</h2>
    <p>Your cart and chosen branch are saved in your browser so they survive a refresh. Clearing your browser data removes them.</p>
    <h2>Your rights</h2>
    <p>Ask us on WhatsApp to see or delete the order details we hold about you. This policy follows the Nigeria Data Protection Act 2023.</p>
  </LegalPage>
)

export default PrivacyPage
