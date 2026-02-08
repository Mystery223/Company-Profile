import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth/auth'

// GET /api/projects/discover - List all open projects for freelancers
export async function GET(request: NextRequest) {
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
      return NextResponse.json({ error: 'Forbidden: Only freelancers can discover projects' }, { status: 403 })
    }

    // Get query parameters for filtering
    const url = new URL(request.url)
    const category = url.searchParams.get('category')
    const minBudget = url.searchParams.get('minBudget')
    const search = url.searchParams.get('search')

    // Build the where clause
    const where: any = {
      status: 'OPEN',
    }

    if (category && category !== 'all') {
      where.category = category
    }

    if (minBudget) {
      where.budget = {
        gte: parseFloat(minBudget),
      }
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ]
    }

    // Fetch open projects
    const projects = await prisma.project.findMany({
      where,
      select: {
        id: true,
        title: true,
        description: true,
        budget: true,
        status: true,
        category: true,
        deadline: true,
        location: true,
        _count: {
          select: { bids: true },
        },
      },
      orderBy: { createdAt: 'desc' },
      take: 50,
    })

    // Format response
    const formattedProjects = projects.map((project: any) => ({
      id: project.id,
      title: project.title,
      description: project.description,
      budget: project.budget,
      status: project.status,
      category: project.category,
      deadline: project.deadline.toISOString(),
      location: project.location,
      bids: project._count.bids,
    }))

    return NextResponse.json(formattedProjects)
  } catch (error) {
    console.error('Error fetching projects:', error)
    return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 })
  }
}
