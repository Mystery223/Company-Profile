import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth/auth'

const serviceTypes = ['LANDING_PAGE', 'ECOMMERCE', 'DASHBOARD', 'CUSTOM']
const packageTypes = ['BASIC', 'STANDARD', 'PREMIUM']
const statusTypes = [
  'PENDING',
  'ASSIGNED',
  'IN_PROGRESS',
  'IN_REVIEW',
  'REVISION',
  'COMPLETED',
  'CANCELLED',
]

// GET /api/projects/[id] - Get a specific project
export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await auth()

    if (!session || !session.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: { id: true, role: true },
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    const project = await prisma.project.findUnique({
      where: { id: params.id },
      select: {
        id: true,
        title: true,
        description: true,
        serviceType: true,
        package: true,
        budget: true,
        status: true,
        expectedStartDate: true,
        deadline: true,
        requirements: true,
        attachments: true,
        createdAt: true,
        updatedAt: true,
        clientId: true,
        milestones: {
          select: {
            id: true,
            title: true,
            description: true,
            amount: true,
            status: true,
            dueDate: true,
          },
          orderBy: { dueDate: 'asc' },
        },
      },
    })

    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 })
    }

    if (project.clientId !== user.id && user.role === 'CLIENT') {
      return NextResponse.json(
        { error: 'Forbidden: You can only view your own projects' },
        { status: 403 }
      )
    }

    return NextResponse.json(project)
  } catch (error) {
    console.error('[ProjectGET]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// PUT /api/projects/[id] - Update a project
export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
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
      return NextResponse.json({ error: 'Forbidden: Only clients can update projects' }, { status: 403 })
    }

    const project = await prisma.project.findUnique({
      where: { id: params.id },
      select: { clientId: true, status: true },
    })

    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 })
    }

    if (project.clientId !== user.id) {
      return NextResponse.json({ error: 'Forbidden: This is not your project' }, { status: 403 })
    }

    const body = await req.json()
    const {
      title,
      description,
      serviceType,
      package: packageType,
      budget,
      expectedStartDate,
      deadline,
      requirements,
      attachments,
      status,
    } = body

    if (budget !== undefined && Number(budget) <= 0) {
      return NextResponse.json({ error: 'Budget must be greater than 0' }, { status: 400 })
    }

    if (serviceType && !serviceTypes.includes(serviceType)) {
      return NextResponse.json({ error: 'Invalid serviceType' }, { status: 400 })
    }

    if (packageType && !packageTypes.includes(packageType)) {
      return NextResponse.json({ error: 'Invalid package type' }, { status: 400 })
    }

    if (status && !statusTypes.includes(status)) {
      return NextResponse.json({ error: 'Invalid status' }, { status: 400 })
    }

    if (expectedStartDate && new Date(expectedStartDate) <= new Date()) {
      return NextResponse.json({ error: 'Expected start date must be in the future' }, { status: 400 })
    }

    if (deadline && expectedStartDate && new Date(deadline) <= new Date(expectedStartDate)) {
      return NextResponse.json({ error: 'Deadline must be after expected start date' }, { status: 400 })
    }

    const updateData: any = {}
    if (title !== undefined) updateData.title = title
    if (description !== undefined) updateData.description = description
    if (serviceType !== undefined) updateData.serviceType = serviceType
    if (packageType !== undefined) updateData.package = packageType
    if (budget !== undefined) updateData.budget = Number(budget)
    if (expectedStartDate !== undefined) updateData.expectedStartDate = new Date(expectedStartDate)
    if (deadline !== undefined) updateData.deadline = deadline ? new Date(deadline) : null
    if (requirements !== undefined) updateData.requirements = requirements
    if (attachments !== undefined) updateData.attachments = attachments
    if (status !== undefined) updateData.status = status

    const updatedProject = await prisma.project.update({
      where: { id: params.id },
      data: updateData,
      select: {
        id: true,
        title: true,
        description: true,
        budget: true,
        status: true,
        expectedStartDate: true,
        deadline: true,
        updatedAt: true,
      },
    })

    return NextResponse.json(updatedProject)
  } catch (error) {
    console.error('[ProjectPUT]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// DELETE /api/projects/[id] - Delete a project
export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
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
      return NextResponse.json({ error: 'Forbidden: Only clients can delete projects' }, { status: 403 })
    }

    const project = await prisma.project.findUnique({
      where: { id: params.id },
      select: { clientId: true, _count: { select: { bids: true } } },
    })

    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 })
    }

    if (project.clientId !== user.id) {
      return NextResponse.json({ error: 'Forbidden: This is not your project' }, { status: 403 })
    }

    if (project._count.bids > 0) {
      return NextResponse.json(
        { error: 'Cannot delete a project that has active bids. Cancel it instead.' },
        { status: 400 }
      )
    }

    await prisma.project.delete({
      where: { id: params.id },
    })

    return NextResponse.json({ message: 'Project deleted successfully' })
  } catch (error) {
    console.error('[ProjectDELETE]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
