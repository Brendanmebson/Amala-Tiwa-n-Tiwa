import type { Metadata } from 'next'
import { isPaystackConfigured } from '@/server/paystack'
import { CheckoutScreen } from './checkout-screen'

export const metadata: Metadata = { title: 'Checkout', robots: { index: false } }

const CheckoutPage = () => <CheckoutScreen paystackEnabled={isPaystackConfigured()} />

export default CheckoutPage
