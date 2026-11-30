import { getStore } from '@/server/store'
import { isBulkEnabled } from '@/lib/features'

export const metadata = { title: 'Bulk enquiries' }

const EnquiriesPage = async () => {
  const enquiries = await getStore().listBulkEnquiries()
  return (
    <div>
      <h1 className="font-condensed text-[2.25rem] leading-none">Bulk enquiries</h1>
      {!isBulkEnabled() ? <p className="mt-2 text-small text-muted">The Bulk Orders page is hidden on the site. Set NEXT_PUBLIC_FEATURE_BULK=1 to show it.</p> : null}
      {enquiries.length === 0 ? <p className="mt-6 text-muted">No enquiries yet.</p> : (
        <ul className="mt-6 grid gap-3 md:grid-cols-2">
          {enquiries.map((enquiry) => (
            <li key={enquiry.id} className="rounded-panel bg-paper p-5 shadow-[inset_0_0_0_1.5px_var(--color-line)]">
              <p className="font-bold">{enquiry.name} · <a href={`https://wa.me/${enquiry.phone.replace('+', '')}`} className="tabular text-ata underline">{enquiry.phone}</a></p>
              <p className="text-small text-muted">Event {enquiry.eventDate} · {enquiry.guests} people{enquiry.branchSlug ? ` · ${enquiry.branchSlug}` : ''}</p>
              <p className="mt-2 text-small">{enquiry.details}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default EnquiriesPage
