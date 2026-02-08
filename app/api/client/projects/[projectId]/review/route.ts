import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth/auth'

export async function POST(req: NextRequest, { params }: { params: { projectId: string } }) {
  try {
    const session = await auth()
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: { id: true, role: true },
    })

    if (!user || user.role !== 'CLIENT') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const project = await prisma.project.findUnique({
      where: { id: params.projectId },
      select: { clientId: true, freelancerId: true, status: true },
    })

    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 })
    }

    if (project.clientId !== user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    if (project.status !== 'COMPLETED') {
      return NextResponse.json({ error: 'Project must be completed to review' }, { status: 400 })
    }

    const body = await req.json()
    const {
      overallRating,
      communicationRating,
      qualityRating,
      timelinessRating,
      testimonial,
      wouldRecommend,
    } = body

    if (!testimonial) {
      return NextResponse.json({ error: 'Testimonial is required' }, { status: 400 })
    }

    const review = await prisma.review.create({
      data: {
        projectId: params.projectId,
        clientId: user.id,
        freelancerId: project.freelancerId,
        overallRating,
        communicationRating,
        qualityRating,
        timelinessRating,
        testimonial,
        wouldRecommend: Boolean(wouldRecommend),
      },
    })

    if (project.freelancerId) {
      const profile = await prisma.freelancerProfile.findUnique({
        where: { userId: project.freelancerId },
      })
      if (profile) {
        const agg = await prisma.review.aggregate({
          where: { freelancerId: project.freelancerId },
          _avg: { overallRating: true },
          _count: { id: true },
        })
        await prisma.freelancerProfile.update({
          where: { userId: project.freelancerId },
          data: {
            rating: agg._avg.overallRating || 0,
            totalProjects: agg._count.id || 0,
          },
        })
      }
    }

    return NextResponse.json(review, { status: 201 })
  } catch (error) {
    console.error('[ReviewPOST]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
