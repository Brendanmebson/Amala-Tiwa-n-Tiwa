import { pollingStream } from '@/server/sse'
import { requireStaff } from '@/server/require-staff'
import { getStore } from '@/server/store'

export const dynamic = 'force-dynamic'

/** Today's orders (Lagos day), optionally for one branch. */
export const GET = async (request: Request) => {
  const { denied } = await requireStaff()
  if (denied) return denied
  const branchSlug = new URL(request.url).searchParams.get('branch') || undefined
  const startOfLagosDay = () => {
    const lagos = new Date(Date.now() + 3_600_000)
    lagos.setUTCHours(0, 0, 0, 0)
    return new Date(lagos.getTime() - 3_600_000).toISOString()
  }
  return pollingStream(request, () => getStore().listOrders({ branchSlug, sinceIso: startOfLagosDay() }), 2000)
}
