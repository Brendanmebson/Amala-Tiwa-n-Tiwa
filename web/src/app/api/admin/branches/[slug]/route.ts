import { z } from 'zod'
import { branches } from '@/content/branches'
import { json, problem } from '@/server/http'
import { requireStaff } from '@/server/require-staff'
import { getStore } from '@/server/store'

const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/)
const day = z.object({ open: time, close: time }).nullable()
const schema = z.object({
  hours: z.object({ 0: day, 1: day, 2: day, 3: day, 4: day, 5: day, 6: day }).optional(),
  hoursConfirmed: z.boolean().optional(),
  acceptsOnlineOrders: z.boolean().optional(),
  allowsPayOnDelivery: z.boolean().optional(),
  minOrderNaira: z.number().int().min(0).max(1_000_000).optional(),
  packagingFeeNaira: z.number().int().min(0).max(100_000).optional(),
  zones: z
    .array(z.object({ id: z.string().min(1).max(80), name: z.string().trim().min(2).max(60), feeNaira: z.number().int().min(0).max(100_000), etaMinutes: z.number().int().min(5).max(240), active: z.boolean() }))
    .max(30)
    .optional(),
})

export const POST = async (request: Request, { params }: { params: Promise<{ slug: string }> }) => {
  const { denied } = await requireStaff()
  if (denied) return denied
  const { slug } = await params
  if (!branches.some((branch) => branch.slug === slug)) return problem(404, 'not_found', 'Unknown branch')
  const parsed = schema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) return problem(400, 'invalid', parsed.error.issues[0]?.message ?? 'Check the values.')
  const { minOrderNaira, packagingFeeNaira, zones, ...rest } = parsed.data
  await getStore().updateBranch(slug, {
    ...rest,
    ...(minOrderNaira !== undefined && { minOrderKobo: minOrderNaira * 100 }),
    ...(packagingFeeNaira !== undefined && { packagingFeeKobo: packagingFeeNaira * 100 }),
    ...(zones && { zones: zones.map(({ feeNaira, ...zone }) => ({ ...zone, feeKobo: feeNaira * 100 })) }),
  })
  return json({ ok: true })
}
