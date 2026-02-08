import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth/auth'

// GET /api/admin/projects - Get all projects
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

    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const projects = await prisma.project.findMany({
      include: {
        client: {
          select: { name: true },
        },
        _count: {
          select: { bids: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    const formattedProjects = projects.map((p: { id: string; title: string; client: { name: string }; budget: number; status: string; serviceType: string; _count: { bids: number }; createdAt: Date; deadline: Date | null }) => ({
      id: p.id,
      title: p.title,
      clientName: p.client.name,
      budget: p.budget,
      status: p.status,
      category: p.serviceType,
      bids: p._count.bids,
      createdAt: p.createdAt.toISOString(),
      deadline: p.deadline ? p.deadline.toISOString() : null,
    }))

    return NextResponse.json(formattedProjects)
  } catch (error) {
    console.error('Error fetching projects:', error)
    return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 })
  }
}
