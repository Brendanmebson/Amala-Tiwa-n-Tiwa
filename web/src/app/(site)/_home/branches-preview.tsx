import Link from 'next/link'
import type { FC } from 'react'
import { ArrowIcon } from '@/components/atoms/icons'
import { BranchFinder } from '@/components/organisms/branch-finder'

/** Second section on Home: pick the branch near you, then straight to its menu. */
export const BranchesPreview: FC = () => (
  <section aria-labelledby="branches-title" className="py-20 md:py-28">
    <div className="mx-auto grid max-w-[78rem] gap-10 px-4 md:grid-cols-12 md:px-8">
      <div className="md:col-span-4">
        <h2 id="branches-title" className="scroll-mt-28 font-condensed text-display text-ink">Order from the branch near you.</h2>
        <p className="mt-4 max-w-[32ch]">Pick your branch, or let us find the closest one. Then order for delivery or pickup.</p>
        <Link href="/branches" className="mt-6 inline-flex min-h-11 items-center gap-2 font-bold text-ata hover:underline">
          Hours, maps and directions <ArrowIcon className="size-5" />
        </Link>
      </div>
      <div className="md:col-span-8">
        <BranchFinder />
      </div>
    </div>
  </section>
)
