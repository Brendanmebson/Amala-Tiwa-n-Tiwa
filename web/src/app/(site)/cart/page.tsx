import type { Metadata } from 'next'
import { CartScreen } from './cart-screen'

export const metadata: Metadata = { title: 'Your cart', robots: { index: false } }

const CartPage = () => <CartScreen />

export default CartPage
