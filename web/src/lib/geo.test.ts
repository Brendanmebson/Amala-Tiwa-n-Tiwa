import { describe, expect, it } from 'vitest'
import { branches } from '@/content/branches'
import { distanceKm } from './geo'

const nearest = (point: { lat: number; lng: number }) => [...branches].sort((a, b) => distanceKm(point, a.approxGeo) - distanceKm(point, b.approxGeo))[0]?.slug

describe('nearest branch', () => {
  it('ranks by distance', () => {
    expect(nearest({ lat: 6.44, lng: 3.6 })).toBe('ajah') // Lekki side
    expect(nearest({ lat: 6.62, lng: 3.5 })).toBe('ikorodu')
    expect(nearest({ lat: 6.5, lng: 3.05 })).toBe('agbara')
  })
  it('measures sensibly', () => {
    expect(distanceKm({ lat: 6.5605, lng: 3.2465 }, { lat: 6.469, lng: 3.571 })).toBeGreaterThan(30)
  })
})
