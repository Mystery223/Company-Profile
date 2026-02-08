import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth/auth'

export async function PUT(req: NextRequest, { params }: { params: { withdrawalId: string } }) {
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

  const body = await req.json()
  const { status, notes } = body

  const updated = await prisma.withdrawal.update({
    where: { id: params.withdrawalId },
    data: {
      status: status || 'PROCESSING',
      notes: notes || null,
      processedAt: status === 'COMPLETED' ? new Date() : null,
    },
  })

  return NextResponse.json(updated)
}
