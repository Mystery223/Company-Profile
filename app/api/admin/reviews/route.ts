import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth/auth'

export async function GET() {
  const session = await auth()
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    select: { role: true },
  })

  if (!user || user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const reviews = await prisma.review.findMany({
    orderBy: { createdAt: 'desc' },
    include: { client: { select: { name: true } } },
  })

  return NextResponse.json(reviews)
}

export async function PUT(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    select: { role: true },
  })

  if (!user || user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const body = await req.json()
  const { id, isPublished, isFeatured, adminReply } = body

  if (!id) {
    return NextResponse.json({ error: 'Missing review id' }, { status: 400 })
  }

  const review = await prisma.review.update({
    where: { id },
    data: {
      isPublished: isPublished ?? undefined,
      isFeatured: isFeatured ?? undefined,
      adminReply: adminReply ?? undefined,
    },
  })

  return NextResponse.json(review)
}
