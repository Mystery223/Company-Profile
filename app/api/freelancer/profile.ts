import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth/auth'

// GET /api/freelancer/profile - Get freelancer profile
export async function GET() {
  try {
    const session = await auth()

    if (!session || !session.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        bio: true,
        rating: true,
        completedProjects: true,
        totalEarnings: true,
      },
    })

    if (!user || user.role !== 'FREELANCER') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    // Get freelancer specific data
    const freelancer = await prisma.freelancer.findUnique({
      where: { userId: user.id },
      select: {
        title: true,
        hourlyRate: true,
        skills: true,
        portfolioUrl: true,
        location: true,
      },
    })

    return NextResponse.json({
      id: user.id,
      name: user.name,
      email: user.email,
      bio: user.bio,
      title: freelancer?.title,
      hourlyRate: freelancer?.hourlyRate,
      rating: user.rating,
      completedProjects: user.completedProjects,
      totalEarnings: user.totalEarnings,
      skills: freelancer?.skills || [],
      portfolioUrl: freelancer?.portfolioUrl,
      location: freelancer?.location,
    })
  } catch (error) {
    console.error('Error fetching profile:', error)
    return NextResponse.json({ error: 'Failed to fetch profile' }, { status: 500 })
  }
}

// PUT /api/freelancer/profile - Update freelancer profile
export async function PUT(request: NextRequest) {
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
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const body = await request.json()
    const { name, bio, title, hourlyRate, skills, portfolioUrl, location } = body

    // Update user basic info
    const updatedUser = await prisma.user.update({
      where: { id: user.id },
      data: {
        ...(name && { name }),
        ...(bio && { bio }),
      },
      select: {
        id: true,
        name: true,
        email: true,
        bio: true,
        role: true,
        rating: true,
        completedProjects: true,
        totalEarnings: true,
      },
    })

    // Update freelancer specific data
    const updatedFreelancer = await prisma.freelancer.update({
      where: { userId: user.id },
      data: {
        ...(title && { title }),
        ...(hourlyRate && { hourlyRate: parseFloat(hourlyRate) }),
        ...(skills && { skills }),
        ...(portfolioUrl && { portfolioUrl }),
        ...(location && { location }),
      },
      select: {
        title: true,
        hourlyRate: true,
        skills: true,
        portfolioUrl: true,
        location: true,
      },
    })

    return NextResponse.json({
      id: updatedUser.id,
      name: updatedUser.name,
      email: updatedUser.email,
      bio: updatedUser.bio,
      title: updatedFreelancer.title,
      hourlyRate: updatedFreelancer.hourlyRate,
      rating: updatedUser.rating,
      completedProjects: updatedUser.completedProjects,
      totalEarnings: updatedUser.totalEarnings,
      skills: updatedFreelancer.skills,
      portfolioUrl: updatedFreelancer.portfolioUrl,
      location: updatedFreelancer.location,
    })
  } catch (error) {
    console.error('Error updating profile:', error)
    return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 })
  }
}
