import type { Metadata } from 'next'
import { BranchesFilter } from './branches-filter'

export const metadata: Metadata = {
  title: 'Branches in Lagos',
  description: 'Àmàlà Tiwa n Tiwa branches in Akesan, Agbara, Egbeda, Ajah and Ikorodu. Find the one near you: hours, directions and online ordering.',
}

const BranchesPage = () => (
  <div className="mx-auto max-w-[78rem] px-4 pb-32 pt-8 md:px-8 md:pt-12">
    <h1 className="font-condensed text-display text-ink">Find your nearest Àmàlà Tiwa n Tiwa</h1>
    <p className="mt-4 max-w-[52ch] text-[1.0625rem]">Branches in Akesan, Agbara, Egbeda, Ajah and Ikorodu. Pick the one near you to order for delivery or pickup.</p>
    <BranchesFilter />
  </div>
)

export default BranchesPage
