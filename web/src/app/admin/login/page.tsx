import { redirect } from 'next/navigation'
import { Logo } from '@/components/atoms/logo'
import { getStaffSession, isAdminConfigured } from '@/server/admin-auth'
import { LoginForm } from './login-form'

const LoginPage = async () => {
  if (await getStaffSession()) redirect('/admin')
  return (
    <div className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center px-4">
      <Logo size={56} />
      <h1 className="mt-6 font-condensed text-display">Staff sign in</h1>
      {isAdminConfigured() ? <LoginForm /> : <p className="mt-6 rounded-panel bg-peach p-4 text-small">Admin is not set up. Set <code>ADMIN_PASSWORD</code> and <code>ADMIN_SESSION_SECRET</code> (32+ characters) in the environment.</p>}
    </div>
  )
}

export default LoginPage
