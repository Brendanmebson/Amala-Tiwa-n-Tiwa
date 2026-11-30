import { getCatalog } from '@/server/catalog'
import { getStore } from '@/server/store'
import { formatNaira } from '@/lib/format'
import type { Order } from '@/domain/order'

export const metadata = { title: 'Reports' }

type Props = { searchParams: Promise<{ branch?: string }> }

const lagosDay = (iso: string) => new Date(new Date(iso).getTime() + 3_600_000).toISOString().slice(0, 10)

/** Orders that count as sales: not cancelled, and paid or pay-on-delivery. */
const counts = (order: Order) => order.status !== 'cancelled' && order.status !== 'pending_payment'

const ReportsPage = async ({ searchParams }: Props) => {
  const { branch } = await searchParams
  const catalog = await getCatalog()
  const since = new Date(Date.now() - 6 * 86_400_000)
  since.setUTCHours(0, 0, 0, 0)
  const all = await getStore().listOrders({ branchSlug: branch || undefined, sinceIso: since.toISOString() })
  const orders = all.filter(counts)

  const days = Array.from({ length: 7 }, (_, index) => lagosDay(new Date(since.getTime() + (index + 1) * 86_400_000 - 1).toISOString()))
  const byDay = days.map((day) => {
    const list = orders.filter((order) => lagosDay(order.createdAt) === day)
    return { day, count: list.length, revenue: list.reduce((sum, order) => sum + order.totalKobo, 0) }
  })
  const today = byDay.at(-1)!
  const weekRevenue = byDay.reduce((sum, day) => sum + day.revenue, 0)
  const weekCount = byDay.reduce((sum, day) => sum + day.count, 0)
  const maxRevenue = Math.max(1, ...byDay.map((day) => day.revenue))

  const items = new Map<string, { name: string; qty: number; revenue: number }>()
  orders.forEach((order) => order.lines.forEach((line) => {
    const entry = items.get(line.itemId) ?? { name: line.name, qty: 0, revenue: 0 }
    entry.qty += line.qty
    entry.revenue += line.totalKobo
    items.set(line.itemId, entry)
  }))
  const topItems = [...items.values()].sort((a, b) => b.qty - a.qty).slice(0, 8)
  const cancelled = all.filter((order) => order.status === 'cancelled').length
  const online = orders.filter((order) => order.paymentMethod === 'paystack').length

  const tiles = [
    { label: 'Today', value: formatNaira(today.revenue), sub: `${today.count} orders` },
    { label: 'Last 7 days', value: formatNaira(weekRevenue), sub: `${weekCount} orders` },
    { label: 'Average order', value: weekCount ? formatNaira(Math.round(weekRevenue / weekCount)) : '–', sub: '7 days' },
    { label: 'Paid online', value: weekCount ? `${Math.round((online / weekCount) * 100)}%` : '–', sub: `${cancelled} cancelled` },
  ]

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="font-condensed text-[2.25rem] leading-none">Reports</h1>
        <form className="ml-auto flex items-center gap-2">
          <label htmlFor="rep-branch" className="sr-only">Branch</label>
          <select id="rep-branch" name="branch" defaultValue={branch ?? ''} className="h-11 rounded-full bg-paper px-4 font-bold shadow-[inset_0_0_0_1.5px_var(--color-line)]">
            <option value="">All branches</option>
            {catalog.branches.map((option) => <option key={option.slug} value={option.slug}>{option.name}</option>)}
          </select>
          <button type="submit" className="h-11 rounded-full bg-ink px-4 text-small font-bold text-paper">Show</button>
        </form>
      </div>

      <dl className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {tiles.map((tile) => (
          <div key={tile.label} className="rounded-panel bg-paper p-5 shadow-[inset_0_0_0_1.5px_var(--color-line)]">
            <dt className="text-small font-bold text-muted">{tile.label}</dt>
            <dd className="tabular mt-1 font-chunky text-title">{tile.value}</dd>
            <dd className="text-small text-muted">{tile.sub}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-6 rounded-panel bg-paper p-5 shadow-[inset_0_0_0_1.5px_var(--color-line)]">
        <h2 className="font-bold">Sales per day</h2>
        <figure className="mt-4">
          <div role="img" aria-label={`Sales per day for the last 7 days. ${byDay.map((day) => `${day.day}: ${formatNaira(day.revenue)}`).join('; ')}`} className="grid h-56 grid-cols-7 items-end gap-3">
            {byDay.map((day) => (
              <div key={day.day} className="flex h-full flex-col items-center justify-end gap-1">
                <span className="tabular text-[0.75rem] font-bold">{day.revenue ? formatNaira(day.revenue) : ''}</span>
                <span className="w-full max-w-14 rounded-t-lg bg-vermilion" style={{ height: `${Math.max(day.revenue ? 4 : 1, (day.revenue / maxRevenue) * 100)}%`, opacity: day.revenue ? 1 : 0.25 }} />
              </div>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-7 gap-3 text-center text-[0.75rem] text-muted">
            {byDay.map((day) => <span key={day.day}>{new Date(`${day.day}T12:00:00Z`).toLocaleDateString('en-NG', { weekday: 'short', day: 'numeric' })}</span>)}
          </div>
        </figure>
      </section>

      <section className="mt-6 rounded-panel bg-paper p-5 shadow-[inset_0_0_0_1.5px_var(--color-line)]">
        <h2 className="font-bold">Top items, last 7 days</h2>
        {topItems.length === 0 ? <p className="mt-3 text-small text-muted">No sales yet.</p> : (
          <table className="mt-3 w-full text-left text-small">
            <thead className="text-muted"><tr><th className="py-2 font-bold">Item</th><th className="py-2 text-right font-bold">Qty</th><th className="py-2 text-right font-bold">Sales</th></tr></thead>
            <tbody>{topItems.map((item) => <tr key={item.name} className="border-t border-line"><td lang="yo" className="py-2">{item.name}</td><td className="tabular py-2 text-right">{item.qty}</td><td className="tabular py-2 text-right">{formatNaira(item.revenue)}</td></tr>)}</tbody>
          </table>
        )}
      </section>
    </div>
  )
}

export default ReportsPage
