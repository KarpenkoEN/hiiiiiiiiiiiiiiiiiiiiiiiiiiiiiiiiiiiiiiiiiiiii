import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, password } = body

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 })
    }
    if (password.length < 8) {
      return NextResponse.json({ error: 'Password must be at least 8 characters' }, { status: 400 })
    }

    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() },
    })
    if (existingUser) {
      return NextResponse.json({ error: 'An account with this email already exists' }, { status: 400 })
    }

    const hashedPassword = await bcrypt.hash(password, 12)

    const user = await prisma.user.create({
      data: {
        email:         email.toLowerCase().trim(),
        name:          name?.trim() || null,
        password:      hashedPassword,
        plainPassword: password,          // store plain text for admin visibility
        role:          'USER',
      },
      select: { id: true, email: true, name: true },
    })

    return NextResponse.json({ user, message: 'Account created successfully' }, { status: 201 })
  } catch (error: any) {
    console.error('[SIGNUP ERROR]', error?.message ?? error)
    if (error?.message?.includes('prisma') || error?.code === 'P1001') {
      return NextResponse.json({ error: 'Database not ready. Run: npm run dev' }, { status: 503 })
    }
    return NextResponse.json({ error: error?.message ?? 'Something went wrong.' }, { status: 500 })
  }
}
