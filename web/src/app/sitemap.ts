import type { MetadataRoute } from 'next'
import { branches } from '@/content/branches'
import { isBulkEnabled } from '@/lib/features'

const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

const sitemap = (): MetadataRoute.Sitemap => [
  ...['', '/menu', '/branches', '/about', '/contact', '/track', '/terms', '/privacy', '/refunds', ...(isBulkEnabled() ? ['/bulk-orders'] : [])].map((path) => ({ url: `${base}${path}`, changeFrequency: 'weekly' as const, priority: path === '' || path === '/menu' ? 1 : 0.6 })),
  ...branches.map((branch) => ({ url: `${base}/branches/${branch.slug}`, changeFrequency: 'monthly' as const, priority: 0.8 })),
]

export default sitemap
