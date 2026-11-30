import { z } from 'zod'
import { canTransition, ORDER_STATUSES } from '@/domain/order'
import { json, problem } from '@/server/http'
import { requireStaff } from '@/server/require-staff'
import { getStore } from '@/server/store'

const schema = z.object({ status: z.enum(ORDER_STATUSES), note: z.string().trim().max(200).optional() })

export const POST = async (request: Request, { params }: { params: Promise<{ number: string }> }) => {
  const { session, denied } = await requireStaff()
  if (denied) return denied
  const { number } = await params
  const parsed = schema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) return problem(400, 'invalid', 'Unknown status')
  const store = getStore()
  const order = await store.getOrder(number)
  if (!order) return problem(404, 'not_found', 'Order not found')
  if (!canTransition(order.status, parsed.data.status)) return problem(409, 'bad_transition', `Cannot move from ${order.status} to ${parsed.data.status}`)
  if (parsed.data.status === 'cancelled' && !parsed.data.note) return problem(400, 'reason_required', 'Give a reason for cancelling.')
  const updated = await store.setStatus(number, parsed.data.status, { by: session.name, note: parsed.data.note })
  return json({ ok: true, status: updated?.status })
}
