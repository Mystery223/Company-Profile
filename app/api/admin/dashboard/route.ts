import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth/auth'

export async function GET() {
  const session = await auth()
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const admin = await prisma.user.findUnique({
    where: { email: session.user.email },
    select: { role: true },
  })

  if (!admin || admin.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const [users, projects, freelancers, clients, invoices, withdrawals] = await Promise.all([
    prisma.user.count(),
    prisma.project.count(),
    prisma.user.count({ where: { role: 'FREELANCER' } }),
    prisma.user.count({ where: { role: 'CLIENT' } }),
    prisma.invoice.count(),
    prisma.withdrawal.count(),
  ])

  return NextResponse.json({
    users,
    projects,
    freelancers,
    clients,
    invoices,
    withdrawals,
  })
}
