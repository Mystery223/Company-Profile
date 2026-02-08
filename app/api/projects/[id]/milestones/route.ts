import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth/auth'

// GET /api/projects/[id]/milestones - Get all milestones for a project
export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth()

    if (!session || !session.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: { id: true },
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // Verify project exists and belongs to user (or user is a freelancer on it)
    const project = await prisma.project.findUnique({
      where: { id: params.id },
      select: { clientId: true },
    })

    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 })
    }

    // For now, only allow project owner to view milestones
    if (project.clientId !== user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const milestones = await prisma.milestone.findMany({
      where: { projectId: params.id },
      select: {
        id: true,
        title: true,
        description: true,
        amount: true,
        status: true,
        dueDate: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: { dueDate: 'asc' },
    })

    return NextResponse.json(milestones)
  } catch (error) {
    console.error('[MilestonesGET]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// POST /api/projects/[id]/milestones - Create a new milestone
export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth()

    if (!session || !session.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: { id: true, role: true },
    })

    if (!user || user.role !== 'CLIENT') {
      return NextResponse.json({ error: 'Forbidden: Only clients can create milestones' }, { status: 403 })
    }

    // Verify project exists and belongs to user
    const project = await prisma.project.findUnique({
      where: { id: params.id },
      select: { clientId: true },
    })

    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 })
    }

    if (project.clientId !== user.id) {
      return NextResponse.json({ error: 'Forbidden: This is not your project' }, { status: 403 })
    }

    const body = await req.json()
    const { title, description, amount, dueDate } = body

    // Validation
    if (!title || !amount || !dueDate) {
      return NextResponse.json(
        { error: 'Missing required fields: title, amount, dueDate' },
        { status: 400 }
      )
    }

    if (amount <= 0) {
      return NextResponse.json({ error: 'Milestone amount must be greater than 0' }, { status: 400 })
    }

    if (new Date(dueDate) <= new Date()) {
      return NextResponse.json({ error: 'Due date must be in the future' }, { status: 400 })
    }

    const milestone = await prisma.milestone.create({
      data: {
        title,
        description: description || '',
        amount,
        dueDate: new Date(dueDate),
        status: 'PENDING',
        projectId: params.id,
      },
      select: {
        id: true,
        title: true,
        description: true,
        amount: true,
        status: true,
        dueDate: true,
        createdAt: true,
      },
    })

    return NextResponse.json(milestone, { status: 201 })
  } catch (error) {
    console.error('[MilestonesPOST]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
