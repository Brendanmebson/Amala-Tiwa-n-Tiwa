import { redirect } from 'next/navigation'
import type { ReactNode } from 'react'
import { getStaffSession } from '@/server/admin-auth'
import { AdminNav } from './admin-nav'

export const dynamic = 'force-dynamic'

const AdminLayout = async ({ children }: { children: ReactNode }) => {
  const session = await getStaffSession()
  if (!session) redirect('/admin/login')
  return (
    <>
      <AdminNav staffName={session.name} />
      <main className="mx-auto max-w-[96rem] px-4 py-6 md:px-6">{children}</main>
    </>
  )
}

export default AdminLayout
