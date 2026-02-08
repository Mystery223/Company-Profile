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

  const freelancers = await prisma.freelancerProfile.findMany({
    where: { status: 'APPROVED' },
    include: { user: { select: { id: true, name: true, email: true, status: true } } },
    orderBy: { createdAt: 'desc' },
  })

  return NextResponse.json(freelancers)
}
