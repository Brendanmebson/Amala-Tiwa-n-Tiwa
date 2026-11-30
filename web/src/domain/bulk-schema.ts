import { z } from 'zod'
import { normaliseNigerianPhone } from './order'

export const bulkSchema = z.object({
  name: z.string().trim().min(2, 'Tell us your name.').max(80),
  phone: z.string().trim().refine((value) => normaliseNigerianPhone(value) !== null, 'Use a Nigerian mobile number.'),
  eventDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Pick the date.'),
  guests: z.coerce.number<number>().int().min(10, 'Bulk orders start at 10 people.').max(5000),
  branchSlug: z.string().optional(),
  details: z.string().trim().min(5, 'Tell us what you want.').max(1000),
})

export type BulkInput = z.infer<typeof bulkSchema>
