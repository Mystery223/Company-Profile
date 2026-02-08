import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth/auth'

// GET /api/freelancer/dashboard - Get dashboard stats for freelancer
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
      return NextResponse.json({ error: 'Forbidden: Only freelancers can access this' }, { status: 403 })
    }

    // Get bid statistics
    const bidCount = await prisma.bid.count({
      where: { freelancerId: user.id },
    })

    const acceptedBids = await prisma.bid.count({
      where: {
        freelancerId: user.id,
        status: 'ACCEPTED',
      },
    })

    // Get projects worked on
    const projectsWorkedOn = await prisma.project.count({
      where: {
        bids: {
          some: {
            freelancerId: user.id,
            status: 'ACCEPTED',
          },
        },
      },
    })

    // Get total earnings from completed projects
    const completedProjects = await prisma.project.findMany({
      where: {
        status: 'COMPLETED',
        bids: {
          some: {
            freelancerId: user.id,
            status: 'ACCEPTED',
          },
        },
      },
      select: {
        budget: true,
      },
    })

    const totalEarnings = completedProjects.reduce((sum: number, p: any) => sum + p.budget, 0)

    // Get recent bids
    const recentBids = await prisma.bid.findMany({
      where: { freelancerId: user.id },
      include: {
        project: {
          select: { title: true },
        },
      },
      orderBy: { createdAt: 'desc' },
      take: 10,
    })

    const formattedRecentBids = recentBids.map((bid: any) => ({
      id: bid.id,
      projectTitle: bid.project.title,
      bidAmount: bid.bidAmount,
      status: bid.status,
      createdAt: bid.createdAt.toISOString(),
    }))

    return NextResponse.json({
      stats: {
        bidCount,
        projectsWorkedOn,
        totalEarnings,
        activeProjects: acceptedBids,
      },
      recentBids: formattedRecentBids,
    })
  } catch (error) {
    console.error('Error fetching dashboard data:', error)
    return NextResponse.json({ error: 'Failed to fetch dashboard data' }, { status: 500 })
  }
}
