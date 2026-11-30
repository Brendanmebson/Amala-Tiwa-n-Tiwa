import { z } from 'zod'
import { findItem, modifierGroups } from '@/content/menu'
import { branches } from '@/content/branches'
import { json, problem } from '@/server/http'
import { requireStaff } from '@/server/require-staff'
import { getStore } from '@/server/store'

const naira = z.number().int().min(0).max(1_000_000)
const schema = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('item'), itemId: z.string(), priceNaira: naira.optional(), active: z.boolean().optional() }),
  z.object({ kind: z.literal('option'), optionId: z.string(), priceNaira: naira.optional(), active: z.boolean().optional() }),
  z.object({ kind: z.literal('soldOut'), itemId: z.string(), branchSlug: z.string(), soldOut: z.boolean() }),
])

const optionExists = (id: string) => modifierGroups.some((group) => group.options.some((option) => option.id === id))

export const POST = async (request: Request) => {
  const { denied } = await requireStaff()
  if (denied) return denied
  const parsed = schema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) return problem(400, 'invalid', 'Check the value.')
  const store = getStore()
  const body = parsed.data
  if (body.kind === 'item') {
    if (!findItem(body.itemId)) return problem(404, 'not_found', 'Unknown item')
    await store.updateItem(body.itemId, { priceKobo: body.priceNaira === undefined ? undefined : body.priceNaira * 100, active: body.active })
  } else if (body.kind === 'option') {
    if (!optionExists(body.optionId)) return problem(404, 'not_found', 'Unknown option')
    await store.updateOption(body.optionId, { priceKobo: body.priceNaira === undefined ? undefined : body.priceNaira * 100, active: body.active })
  } else {
    if (!findItem(body.itemId) || !branches.some((branch) => branch.slug === body.branchSlug)) return problem(404, 'not_found', 'Unknown item or branch')
    await store.setSoldOut(body.branchSlug, body.itemId, body.soldOut)
  }
  return json({ ok: true })
}
