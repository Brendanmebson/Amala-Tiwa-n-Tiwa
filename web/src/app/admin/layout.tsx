import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = { title: { default: 'Staff', template: '%s · Staff' }, robots: { index: false, follow: false } }

const AdminRootLayout = ({ children }: { children: ReactNode }) => <div className="min-h-dvh bg-[#faf7f5]">{children}</div>

export default AdminRootLayout
