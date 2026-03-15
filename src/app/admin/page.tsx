export const dynamic = 'force-dynamic'

import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import AdminDashboard from '@/components/admin/AdminClient'

export const metadata = { title: 'Admin Dashboard — Crea' }

export default async function AdminPage() {
  const session = await getServerSession(authOptions)
  if (!session?.user)                redirect('/login')
  if (session.user.role !== 'ADMIN') redirect('/dashboard')

  const users = await prisma.user.findMany({
    select: { id: true, email: true, name: true, role: true, plainPassword: true, createdAt: true },
    orderBy: { createdAt: 'desc' },
  })

  return <AdminDashboard users={users} currentAdminId={session.user.id} />
}
