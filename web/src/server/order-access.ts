import 'server-only'
import { timingSafeEqual } from 'node:crypto'
import type { Order } from '@/domain/order'
import { getStore } from './store'

const same = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b))

/** An order is readable only with its number AND its access token. */
export const getOrderForCustomer = async (number: string, token: string | null): Promise<Order | null> => {
  if (!token) return null
  const order = await getStore().getOrder(number)
  return order && same(order.accessToken, token) ? order : null
}
