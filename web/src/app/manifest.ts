import type { MetadataRoute } from 'next'

const manifest = (): MetadataRoute.Manifest => ({
  id: '/',
  name: 'Àmàlà Tiwa n Tiwa',
  short_name: 'Àmàlà Tiwa',
  description: 'Order correct amala, gbegiri, ewedu and ogunfe from Àmàlà Tiwa n Tiwa.',
  start_url: '/',
  scope: '/',
  display: 'standalone',
  background_color: '#ffffff',
  theme_color: '#FC3E02',
  icons: [
    { src: '/icons/pwa-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: '/icons/pwa-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
  ],
})

export default manifest
