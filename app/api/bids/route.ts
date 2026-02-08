import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth/auth'

// GET /api/bids - List all bids for the authenticated freelancer
export async function GET() {
  try {
    const session = await auth()

    if (!session || !session.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: { id: true, role: true },
    })

    if (!user || user.role !== 'FREELANCER') {
      return NextResponse.json({ error: 'Forbidden: Only freelancers can view bids' }, { status: 403 })
    }

    const bids = await prisma.bid.findMany({
      where: { freelancerId: user.id },
      include: {
        project: {
          select: { title: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    const formattedBids = bids.map((bid: any) => ({
      id: bid.id,
      projectId: bid.projectId,
      projectTitle: bid.project.title,
      bidAmount: bid.bidAmount,
      status: bid.status,
      message: bid.message,
      createdAt: bid.createdAt.toISOString(),
      updatedAt: bid.updatedAt.toISOString(),
    }))

    return NextResponse.json(formattedBids)
  } catch (error) {
    console.error('Error fetching bids:', error)
    return NextResponse.json({ error: 'Failed to fetch bids' }, { status: 500 })
  }
}

// POST /api/bids - Create a new bid
export async function POST(request: NextRequest) {
  try {
    const session = await auth()

    if (!session || !session.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: { id: true, role: true },
    })

    if (!user || user.role !== 'FREELANCER') {
      return NextResponse.json({ error: 'Forbidden: Only freelancers can submit bids' }, { status: 403 })
    }

    const body = await request.json()
    const { projectId, bidAmount, message } = body

    if (!projectId || !bidAmount || bidAmount <= 0) {
      return NextResponse.json({ error: 'Invalid bid data' }, { status: 400 })
    }

    // Check if project exists
    const project = await prisma.project.findUnique({
      where: { id: projectId },
      select: { id: true, status: true },
    })

    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 })
    }

    if (project.status !== 'OPEN') {
      return NextResponse.json({ error: 'Project is not open for bids' }, { status: 400 })
    }

    // Check if freelancer has already bid on this project
    const existingBid = await prisma.bid.findFirst({
      where: {
        projectId,
        freelancerId: user.id,
      },
    })

    if (existingBid) {
      return NextResponse.json({ error: 'You have already bid on this project' }, { status: 400 })
    }

    // Create the bid
    const bid = await prisma.bid.create({
      data: {
        projectId,
        freelancerId: user.id,
        bidAmount,
        message: message || '',
        status: 'PENDING',
      },
    })

    return NextResponse.json(bid, { status: 201 })
  } catch (error) {
    console.error('Error creating bid:', error)
    return NextResponse.json({ error: 'Failed to create bid' }, { status: 500 })
  }
}
