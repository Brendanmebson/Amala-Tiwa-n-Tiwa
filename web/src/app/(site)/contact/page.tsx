import type { Metadata } from 'next'
import Link from 'next/link'
import { WhatsAppIcon } from '@/components/atoms/icons'
import { site } from '@/content/site'
import { isBulkEnabled } from '@/lib/features'
import { whatsappLink } from '@/lib/whatsapp'

export const metadata: Metadata = { title: 'Contact & FAQ', description: 'Order on WhatsApp, find a branch, and answers about delivery, payment and refunds.' }

const ContactPage = () => {
  const faqs = [
    { q: 'Do you deliver?', a: 'Yes, from branches that have delivery areas set up. Pick delivery at checkout to see the areas and fees. You can also send your order and address on WhatsApp and we will confirm the fee and time.' },
    { q: 'What are your opening hours?', a: <>Each branch page shows its hours. We are still confirming counter hours for every branch, so check <Link href="/branches" className="font-bold text-ata underline underline-offset-4">Branches</Link> or ask on WhatsApp.</> },
    { q: 'How do I pay?', a: 'Pay at checkout where online payment is on, or pay on delivery / at the counter where the branch allows it. The checkout page shows what your branch accepts.' },
    { q: 'How do I track my order?', a: <>Your order page updates live. Lost the link? Use <Link href="/track" className="font-bold text-ata underline underline-offset-4">Track your order</Link> with your order number and the last 4 digits of your phone.</> },
    { q: 'Can I get a refund?', a: <>See the <Link href="/refunds" className="font-bold text-ata underline underline-offset-4">refund policy</Link>, or message the branch on WhatsApp with your order number.</> },
    { q: 'Do you take bulk or party orders?', a: isBulkEnabled() ? <>Yes. Tell us about your event on the <Link href="/bulk-orders" className="font-bold text-ata underline underline-offset-4">bulk orders page</Link>.</> : 'Message us on WhatsApp with the date, number of people and what you want, and we will tell you what we can do.' },
  ]
  return (
    <div className="mx-auto max-w-[78rem] px-4 pb-32 pt-8 md:px-8 md:pt-12">
      <h1 className="font-condensed text-display text-ink">Holla us</h1>
      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="grid content-start gap-6 md:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
          <a href={whatsappLink(site.whatsapp, `Hello ${site.name}!`)} className="flex items-center gap-4 rounded-panel bg-ewedu p-6 text-paper transition-transform duration-150 active:scale-[0.98]">
            <WhatsAppIcon className="size-9 shrink-0" />
            <span><span className="block text-small font-bold">Orders and questions on WhatsApp</span><span className="tabular block whitespace-nowrap text-title font-bold">{site.whatsappDisplay}</span></span>
          </a>
          <div className="rounded-panel bg-peach p-6">
            <h2 className="font-bold">Follow us</h2>
            <ul className="mt-2 grid">
              <li><a href={site.socials.instagram} className="inline-flex min-h-11 items-center font-bold text-ata [overflow-wrap:anywhere] hover:underline">Instagram @amalatiwantiwaofficial</a></li>
              <li><a href={site.socials.tiktok} className="inline-flex min-h-11 items-center font-bold text-ata [overflow-wrap:anywhere] hover:underline">TikTok @amalatiwantiwaofficial</a></li>
              <li><a href={site.socials.facebook} className="inline-flex min-h-11 items-center font-bold text-ata hover:underline">Facebook</a></li>
            </ul>
          </div>
        </div>
        <section aria-labelledby="faq-title" className="lg:col-span-7">
          <h2 id="faq-title" className="font-chunky text-title">Questions</h2>
          <div className="mt-4 grid gap-2">
            {faqs.map((faq) => (
              <details key={faq.q} className="group rounded-panel bg-paper shadow-[inset_0_0_0_1.5px_var(--color-line)] open:bg-peach open:shadow-none">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 font-bold [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <span aria-hidden className="text-title text-ata transition-transform duration-200 ease-out-soft group-open:rotate-45">+</span>
                </summary>
                <div className="px-5 pb-5">{faq.a}</div>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default ContactPage
