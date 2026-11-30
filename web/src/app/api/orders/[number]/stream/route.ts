import { toPublicOrder } from '@/domain/order'
import { problem } from '@/server/http'
import { getOrderForCustomer } from '@/server/order-access'
import { pollingStream } from '@/server/sse'

export const dynamic = 'force-dynamic'

export const GET = async (request: Request, { params }: { params: Promise<{ number: string }> }) => {
  const { number } = await params
  const token = new URL(request.url).searchParams.get('k')
  if (!(await getOrderForCustomer(number, token))) return problem(404, 'not_found', 'We no find that order.')
  return pollingStream(request, async () => {
    const order = await getOrderForCustomer(number, token)
    return order ? toPublicOrder(order) : null
  })
}
