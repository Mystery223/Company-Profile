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
    select: { id: true },
  })

  if (!user) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 })
  }

  const profile = await prisma.freelancerProfile.findUnique({
    where: { userId: user.id },
  })

  return NextResponse.json(profile)
}

export async function PUT(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: { id: true },
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    const body = await req.json()
    const { bio, skills, hourlyRate, portfolioUrl, githubUrl, linkedinUrl } = body

    const profile = await prisma.freelancerProfile.upsert({
      where: { userId: user.id },
      update: {
        bio,
        skills,
        hourlyRate,
        portfolioUrl,
        githubUrl,
        linkedinUrl,
      },
      create: {
        userId: user.id,
        bio: bio || '',
        skills: skills || [],
        hourlyRate: hourlyRate || null,
        availability: 'FULL_TIME',
        portfolioUrl: portfolioUrl || null,
        githubUrl: githubUrl || null,
        linkedinUrl: linkedinUrl || null,
        status: 'PENDING',
      },
    })

    return NextResponse.json(profile)
  } catch (error) {
    console.error('[FreelancerProfilePUT]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
