import 'server-only'
import { createHmac, timingSafeEqual } from 'node:crypto'

const API = 'https://api.paystack.co'

export const paystackSecret = () => process.env.PAYSTACK_SECRET_KEY ?? ''
export const isPaystackConfigured = () => paystackSecret().startsWith('sk_')

/** HMAC-SHA512 of the raw body with the secret key, compared in constant time. */
export const verifyPaystackSignature = (rawBody: string, signature: string | null, secret = paystackSecret()) => {
  if (!signature || !secret) return false
  const expected = createHmac('sha512', secret).update(rawBody).digest('hex')
  const given = Buffer.from(signature, 'utf8')
  const wanted = Buffer.from(expected, 'utf8')
  return given.length === wanted.length && timingSafeEqual(given, wanted)
}

type InitInput = { email: string; amountKobo: number; reference: string; callbackUrl: string; orderNumber: string }

export const initializeTransaction = async ({ email, amountKobo, reference, callbackUrl, orderNumber }: InitInput) => {
  const response = await fetch(`${API}/transaction/initialize`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${paystackSecret()}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, amount: amountKobo, reference, callback_url: callbackUrl, currency: 'NGN', metadata: { orderNumber } }),
    signal: AbortSignal.timeout(15_000),
  })
  const body = (await response.json()) as { status: boolean; message: string; data?: { authorization_url: string } }
  if (!response.ok || !body.status || !body.data) throw new Error(`Paystack initialize failed: ${body.message}`)
  return body.data.authorization_url
}

export type VerifiedTransaction = { status: 'success' | 'failed' | 'abandoned' | 'pending' | string; amountKobo: number; currency: string; reference: string }

export const verifyTransaction = async (reference: string): Promise<VerifiedTransaction> => {
  const response = await fetch(`${API}/transaction/verify/${encodeURIComponent(reference)}`, {
    headers: { Authorization: `Bearer ${paystackSecret()}` },
    signal: AbortSignal.timeout(15_000),
  })
  const body = (await response.json()) as { status: boolean; message: string; data?: { status: string; amount: number; currency: string; reference: string } }
  if (!response.ok || !body.status || !body.data) throw new Error(`Paystack verify failed: ${body.message}`)
  return { status: body.data.status, amountKobo: body.data.amount, currency: body.data.currency, reference: body.data.reference }
}
