import { toPublicOrder } from '@/domain/order'
import { json, problem } from '@/server/http'
import { getOrderForCustomer } from '@/server/order-access'

export const GET = async (request: Request, { params }: { params: Promise<{ number: string }> }) => {
  const { number } = await params
  const order = await getOrderForCustomer(number, new URL(request.url).searchParams.get('k'))
  return order ? json({ ok: true, order: toPublicOrder(order) }) : problem(404, 'not_found', 'We no find that order.')
}
