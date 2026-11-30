import type { ReactNode } from 'react'

/** Shared shell for Terms / Privacy / Refunds. Drafts until reviewed by the client's lawyer. */
export const LegalPage = ({ title, children }: { title: string; children: ReactNode }) => (
  <article className="mx-auto max-w-[44rem] px-4 pb-32 pt-8 md:pt-12">
    <h1 className="font-condensed text-display text-ink">{title}</h1>
    <p className="mt-4 rounded-panel bg-gbegiri px-4 py-3 text-small font-bold text-ink-deep">Draft for review. Grocery Bazaar Ltd must confirm this text before launch.</p>
    <div className="mt-8 grid gap-5 [&_h2]:mt-4 [&_h2]:font-chunky [&_h2]:text-title [&_li]:ml-5 [&_li]:list-disc">{children}</div>
  </article>
)
