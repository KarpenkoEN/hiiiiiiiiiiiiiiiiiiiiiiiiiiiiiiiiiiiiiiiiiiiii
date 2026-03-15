// Static shell — redirect happens server-side if session exists
export const revalidate = 0

// src/app/(auth)/login/page.tsx
import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import LoginClient from '@/components/auth/LoginClient'

export const metadata = { title: 'Sign In — Crea' }

export default async function LoginPage() {
  const session = await getServerSession(authOptions)
  if (session?.user) redirect('/dashboard')

  return <LoginClient />
}
