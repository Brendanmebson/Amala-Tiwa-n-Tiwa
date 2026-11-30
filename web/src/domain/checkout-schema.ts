import { z } from 'zod'
import { normaliseNigerianPhone } from './order'

/** One schema for the checkout form and POST /api/orders. */
export const checkoutLineSchema = z.object({
  itemId: z.string().min(1).max(80),
  optionIds: z.array(z.string().max(80)).max(12),
  qty: z.number().int().min(1).max(50),
  note: z.string().trim().max(140).optional(),
})

export const checkoutSchema = z
  .object({
    branchSlug: z.string().min(1, 'Pick a branch.'),
    lines: z.array(checkoutLineSchema).min(1, 'Your plate is empty.').max(40),
    name: z.string().trim().min(2, 'Tell us your name.').max(80),
    phone: z
      .string()
      .trim()
      .refine((value) => normaliseNigerianPhone(value) !== null, 'Use a Nigerian mobile number, like 0803 123 4567.'),
    email: z.union([z.literal(''), z.email('That email does not look right.').max(120)]).optional(),
    fulfilment: z.enum(['delivery', 'pickup']),
    zoneId: z.string().max(80).optional(),
    address: z.string().trim().max(300).optional(),
    pickupTime: z.string().max(40).optional(),
    notes: z.string().trim().max(300).optional(),
    paymentMethod: z.enum(['paystack', 'pay_on_delivery']),
  })
  .superRefine((value, ctx) => {
    if (value.fulfilment === 'delivery') {
      if (!value.zoneId) ctx.addIssue({ code: 'custom', path: ['zoneId'], message: 'Pick your delivery area.' })
      if (!value.address || value.address.length < 8) ctx.addIssue({ code: 'custom', path: ['address'], message: 'Add your full address and a landmark.' })
    }
    if (value.paymentMethod === 'paystack' && !value.email) {
      ctx.addIssue({ code: 'custom', path: ['email'], message: 'Paystack needs an email to send your receipt.' })
    }
  })

export type CheckoutInput = z.infer<typeof checkoutSchema>
