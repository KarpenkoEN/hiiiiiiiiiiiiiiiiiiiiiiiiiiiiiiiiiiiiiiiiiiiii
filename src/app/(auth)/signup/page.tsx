// Static shell — redirect happens server-side if session exists
export const revalidate = 0

// src/app/(auth)/signup/page.tsx
import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import SignupClient from '@/components/auth/SignupClient'

export const metadata = { title: 'Create Account — Crea' }

export default async function SignupPage() {
  const session = await getServerSession(authOptions)
  if (session?.user) redirect('/dashboard')

  return <SignupClient />
}
