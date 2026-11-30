'use client'

import { useState } from 'react'
import { QuantityStepper } from '@/components/atoms/quantity-stepper'

export const StepperDemo = () => {
  const [qty, setQty] = useState(1)
  return <QuantityStepper value={qty} onChange={setQty} min={1} label="Amala" />
}
