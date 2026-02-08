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
    select: { id: true, role: true },
  })

  if (!user || user.role !== 'FREELANCER') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const bids = await prisma.bid.findMany({
    where: { freelancerId: user.id },
    include: { project: true },
    orderBy: { createdAt: 'desc' },
  })

  return NextResponse.json(bids)
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: { id: true, role: true },
    })

    if (!user || user.role !== 'FREELANCER') {
      return NextResponse.json({ error: 'Forbidden: Only freelancers can bid' }, { status: 403 })
    }

    const body = await req.json()
    const { projectId, proposedPrice, estimatedDays, coverLetter } = body

    if (!projectId || !proposedPrice || !estimatedDays || !coverLetter) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const bid = await prisma.bid.create({
      data: {
        projectId,
        freelancerId: user.id,
        proposedPrice: Number(proposedPrice),
        estimatedDays: Number(estimatedDays),
        coverLetter,
      },
    })

    return NextResponse.json(bid, { status: 201 })
  } catch (error) {
    console.error('[BidPOST]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
