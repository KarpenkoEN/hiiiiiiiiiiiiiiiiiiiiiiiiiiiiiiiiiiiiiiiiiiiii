// PATCH /api/admin/users/[id]/role
// Changes a user's role. Only ADMIN users can call this.
// The main admin (ceo@crea.com) cannot be demoted.

import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

const PROTECTED_ADMIN = 'ceo@crea.com'

// Next.js 16: params is a Promise
type RouteContext = { params: Promise<{ id: string }> }

export async function PATCH(request: Request, { params }: RouteContext) {
  const { id } = await params

  // 1. Verify caller is authenticated and is ADMIN
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
  }
  if (session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Forbidden — ADMIN only' }, { status: 403 })
  }

  // 2. Parse body
  const { role } = await request.json()
  if (role !== 'USER' && role !== 'ADMIN') {
    return NextResponse.json({ error: 'Invalid role. Must be USER or ADMIN.' }, { status: 400 })
  }

  // 3. Find target user
  const target = await prisma.user.findUnique({ where: { id } })
  if (!target) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 })
  }

  // 4. Protect main admin from demotion
  if (target.email.toLowerCase() === PROTECTED_ADMIN && role === 'USER') {
    return NextResponse.json(
      { error: 'The main administrator account cannot be demoted.' },
      { status: 403 }
    )
  }

  // 5. Apply update
  const updated = await prisma.user.update({
    where: { id },
    data:  { role },
    select: { id: true, email: true, name: true, role: true },
  })

  return NextResponse.json({ user: updated })
}
