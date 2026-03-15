import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

const ADMIN_EMAIL    = 'ceo@crea.com'
const ADMIN_PASSWORD = 'dsjfhasS5631fsaz265dsSdwq'
const ADMIN_NAME     = 'CEO Admin'

async function main() {
  const existing = await prisma.user.findUnique({
    where: { email: ADMIN_EMAIL },
  })

  if (existing) {
    // Ensure role and plainPassword are always correct
    await prisma.user.update({
      where: { email: ADMIN_EMAIL },
      data:  {
        role: 'ADMIN',
        plainPassword: null,    // never stored for CEO
      },
    })
    console.log('✔ Admin account verified:', ADMIN_EMAIL)
    return
  }

  const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 12)

  await prisma.user.create({
    data: {
      email:         ADMIN_EMAIL,
      name:          ADMIN_NAME,
      password:      hashedPassword,
      plainPassword: null,            // never stored for CEO
      role:          'ADMIN',
    },
  })

  console.log('✔ Admin account created:', ADMIN_EMAIL)
}

main()
  .catch(e => { console.error('Seed error:', e); process.exit(1) })
  .finally(() => prisma.$disconnect())
