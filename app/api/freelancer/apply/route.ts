import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth/auth'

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

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    const body = await req.json()
    const { bio, skills, hourlyRate, availability, portfolioUrl, yearsExperience } = body

    if (!bio || !skills?.length) {
      return NextResponse.json({ error: 'Missing bio or skills' }, { status: 400 })
    }

    const existing = await prisma.freelancerProfile.findUnique({
      where: { userId: user.id },
    })

    if (existing) {
      return NextResponse.json({ error: 'Application already submitted' }, { status: 400 })
    }

    const profile = await prisma.freelancerProfile.create({
      data: {
        userId: user.id,
        bio,
        skills,
        hourlyRate: hourlyRate || null,
        availability: availability || 'FULL_TIME',
        portfolioUrl: portfolioUrl || null,
        yearsExperience: yearsExperience || null,
        status: 'PENDING',
      },
    })

    return NextResponse.json(profile, { status: 201 })
  } catch (error) {
    console.error('[FreelancerApply]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
