import type { Branch, WeeklyHours } from '@/domain/types'
import { site } from './site'

/*
 * Source: Build Pack §2 + promo video end card. Hours are placeholders
 * (taken from the store each branch sits in), NOT confirmed (hoursConfirmed: false → TODO_CLIENT).
 */
const gbAkesanHours: WeeklyHours = {
  0: { open: '09:30', close: '20:30' },
  1: { open: '08:30', close: '20:30' },
  2: { open: '08:30', close: '20:30' },
  3: { open: '08:30', close: '20:30' },
  4: { open: '08:30', close: '20:30' },
  5: { open: '08:30', close: '20:30' },
  6: { open: '08:30', close: '20:30' },
}

const ajahHours: WeeklyHours = {
  0: null,
  1: { open: '09:00', close: '21:00' },
  2: { open: '09:00', close: '21:00' },
  3: { open: '09:00', close: '21:00' },
  4: { open: '09:00', close: '21:00' },
  5: { open: '09:00', close: '21:00' },
  6: { open: '09:00', close: '21:00' },
}

export const branches: readonly Branch[] = [
  {
    slug: 'akesan',
    approxGeo: { lat: 6.5605, lng: 3.2465 },
    name: 'Akesan / Ewedogbon',
    area: 'Akesan',
    address: 'KM 13 LASU-Isheri Expressway, Akesan, Lagos',
    landmark: 'Ewedogbon Bus Stop',
    whatsapp: site.whatsapp,
    hours: gbAkesanHours,
    hoursConfirmed: false,
    mapsQuery: 'Grocery Bazaar KM 13 LASU-Isheri Expressway Akesan Lagos',
    services: ['dine-in', 'takeaway', 'delivery'],
  },
  {
    slug: 'agbara',
    approxGeo: { lat: 6.506, lng: 3.096 },
    name: 'Agbara',
    area: 'Agbara',
    address: 'KM 33 Badagry Expressway, Odofa, Agbara',
    landmark: 'De-Sholly Bus Stop',
    whatsapp: site.whatsapp,
    hours: gbAkesanHours,
    hoursConfirmed: false,
    mapsQuery: 'Grocery Bazaar KM 33 Badagry Expressway Agbara',
    services: ['dine-in', 'takeaway', 'delivery'],
  },
  {
    slug: 'egbeda',
    approxGeo: { lat: 6.592, lng: 3.289 },
    name: 'Egbeda',
    area: 'Egbeda',
    address: 'Orelope, Egbeda, Lagos',
    landmark: 'Orelope',
    whatsapp: site.whatsapp,
    hours: gbAkesanHours,
    hoursConfirmed: false,
    mapsQuery: 'Grocery Bazaar Orelope Egbeda Lagos',
    services: ['dine-in', 'takeaway', 'delivery'],
  },
  {
    slug: 'ajah',
    approxGeo: { lat: 6.469, lng: 3.571 },
    name: 'Ajah',
    area: 'Ajah',
    address: '15 Addo Road, Lezina Event Centre, Ajah, Lagos',
    landmark: 'Lezina Event Centre',
    whatsapp: site.whatsapp,
    hours: ajahHours,
    hoursConfirmed: false,
    mapsQuery: '15 Addo Road Ajah Lagos',
    services: ['dine-in', 'takeaway', 'delivery'],
  },
  {
    slug: 'ikorodu',
    approxGeo: { lat: 6.625, lng: 3.508 },
    name: 'Ikorodu',
    area: 'Ikorodu',
    address: '12B Ikorodu–Sagamu Road, Ikorodu, Lagos',
    landmark: 'Opposite Ayonnusi Estate',
    whatsapp: site.whatsapp,
    hours: gbAkesanHours,
    hoursConfirmed: false,
    mapsQuery: '12B Ikorodu Sagamu Road Ikorodu Lagos',
    services: ['dine-in', 'takeaway', 'delivery'],
    note: 'A receipt also shows an Obafemi Awolowo Way outlet. Confirm if Ikorodu has one counter or two.',
  },
]

export const findBranch = (slug: string) => branches.find((branch) => branch.slug === slug)
