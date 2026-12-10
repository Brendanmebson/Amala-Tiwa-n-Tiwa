import { site } from '@/content/site'
import { AboutTeaser } from './_home/about-teaser'
import { CategoryStrip } from './_home/category-strip'
import { BranchesPreview } from './_home/branches-preview'
import { FinalCta } from './_home/final-cta'
import { Hero } from './_home/hero'
import { HowToOrder } from './_home/how-to-order'
import { MenuBoard } from './_home/menu-board'
import { Reviews } from './_home/reviews'
import { SignaturePlates } from './_home/signature-plates'

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: site.name,
  servesCuisine: 'Nigerian, Yoruba',
  priceRange: '₦₦',
  telephone: `+${site.whatsapp}`,
  sameAs: Object.values(site.socials),
  hasMenu: `${process.env.NEXT_PUBLIC_SITE_URL ?? ''}/menu`,
}

const HomePage = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
    <Hero />
    <CategoryStrip />
    <SignaturePlates />
    <HowToOrder />
    <MenuBoard />
    <Reviews />
    <BranchesPreview />
    <AboutTeaser />
    <FinalCta />
  </>
)

export default HomePage
