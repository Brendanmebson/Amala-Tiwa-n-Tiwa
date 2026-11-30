import type { Branch, Kobo, WeeklyHours } from './types'

export type DeliveryZone = { id: string; name: string; feeKobo: Kobo; etaMinutes: number; active: boolean }

export type BranchSettings = {
  hours: WeeklyHours
  hoursConfirmed: boolean
  acceptsOnlineOrders: boolean
  allowsPayOnDelivery: boolean
  minOrderKobo: Kobo
  packagingFeeKobo: Kobo
  zones: DeliveryZone[]
}

export type BranchWithSettings = Branch & BranchSettings
