import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth/auth'

export async function GET(_req: NextRequest) {
  const session = await auth()
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    select: { id: true, role: true },
  })

  if (!user || user.role !== 'FREELANCER') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const totalCompleted = await prisma.project.aggregate({
    where: { freelancerId: user.id, status: 'COMPLETED' },
    _sum: { budget: true },
  })

  const pending = await prisma.project.aggregate({
    where: { freelancerId: user.id, status: 'IN_PROGRESS' },
    _sum: { budget: true },
  })

  const totalEarned = totalCompleted._sum.budget || 0
  const pendingAmount = pending._sum.budget || 0

  const monthStart = new Date()
  monthStart.setDate(1)
  monthStart.setHours(0, 0, 0, 0)

  const thisMonth = await prisma.project.aggregate({
    where: { freelancerId: user.id, status: 'COMPLETED', updatedAt: { gte: monthStart } },
    _sum: { budget: true },
  })

  return NextResponse.json({
    totalEarned,
    pending: pendingAmount,
    thisMonth: thisMonth._sum.budget || 0,
  })
}
