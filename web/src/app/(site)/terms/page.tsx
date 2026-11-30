import type { Metadata } from 'next'
import { LegalPage } from '../_legal'

export const metadata: Metadata = { title: 'Terms of service' }

const TermsPage = () => (
  <LegalPage title="Terms of service">
    <p>These terms cover orders placed on this website for Àmàlà Tiwa n Tiwa, a brand of Grocery Bazaar Ltd (&ldquo;GB&rdquo;, &ldquo;we&rdquo;).</p>
    <h2>Orders</h2>
    <ul>
      <li>An order is accepted when the branch confirms it on your order page.</li>
      <li>Prices are shown in naira and the total is calculated on our server at checkout. The amount on your order page is what you pay.</li>
      <li>If an item finishes after you order, the branch will contact you to swap it or refund it.</li>
    </ul>
    <h2>Delivery and pickup</h2>
    <ul>
      <li>Delivery times are estimates. Traffic and weather can change them.</li>
      <li>Please give a full address, a landmark and a phone number we can reach.</li>
      <li>Pickup orders are held at the counter for a reasonable time after they are ready.</li>
    </ul>
    <h2>Payment</h2>
    <p>Online payments are processed by Paystack. We never see or store your card details.</p>
    <h2>Contact</h2>
    <p>Questions about an order: message the branch on WhatsApp with your order number.</p>
  </LegalPage>
)

export default TermsPage
