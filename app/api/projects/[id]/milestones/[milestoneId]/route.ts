import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth/auth'

// PUT /api/projects/[id]/milestones/[milestoneId] - Update a milestone
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string; milestoneId: string } }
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
      return NextResponse.json({ error: 'Forbidden: Only clients can update milestones' }, { status: 403 })
    }

    // Verify project belongs to user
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

    // Verify milestone exists and belongs to project
    const milestone = await prisma.milestone.findUnique({
      where: { id: params.milestoneId },
      select: { projectId: true },
    })

    if (!milestone) {
      return NextResponse.json({ error: 'Milestone not found' }, { status: 404 })
    }

    if (milestone.projectId !== params.id) {
      return NextResponse.json({ error: 'Milestone does not belong to this project' }, { status: 400 })
    }

    const body = await req.json()
    const { title, description, amount, dueDate, status } = body

    // Validate inputs
    if (amount !== undefined && amount <= 0) {
      return NextResponse.json({ error: 'Milestone amount must be greater than 0' }, { status: 400 })
    }

    if (dueDate && new Date(dueDate) <= new Date()) {
      return NextResponse.json({ error: 'Due date must be in the future' }, { status: 400 })
    }

    // Build update data
    const updateData: any = {}
    if (title !== undefined) updateData.title = title
    if (description !== undefined) updateData.description = description
    if (amount !== undefined) updateData.amount = amount
    if (dueDate !== undefined) updateData.dueDate = new Date(dueDate)
    if (status !== undefined) updateData.status = status

    const updatedMilestone = await prisma.milestone.update({
      where: { id: params.milestoneId },
      data: updateData,
      select: {
        id: true,
        title: true,
        description: true,
        amount: true,
        status: true,
        dueDate: true,
        updatedAt: true,
      },
    })

    return NextResponse.json(updatedMilestone)
  } catch (error) {
    console.error('[MilestonePUT]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// DELETE /api/projects/[id]/milestones/[milestoneId] - Delete a milestone
export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string; milestoneId: string } }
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
      return NextResponse.json({ error: 'Forbidden: Only clients can delete milestones' }, { status: 403 })
    }

    // Verify project belongs to user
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

    // Verify milestone exists and belongs to project
    const milestone = await prisma.milestone.findUnique({
      where: { id: params.milestoneId },
      select: { projectId: true, status: true },
    })

    if (!milestone) {
      return NextResponse.json({ error: 'Milestone not found' }, { status: 404 })
    }

    if (milestone.projectId !== params.id) {
      return NextResponse.json({ error: 'Milestone does not belong to this project' }, { status: 400 })
    }

    // Only allow deletion if milestone is not already completed
    if (milestone.status === 'COMPLETED') {
      return NextResponse.json(
        { error: 'Cannot delete a completed milestone' },
        { status: 400 }
      )
    }

    await prisma.milestone.delete({
      where: { id: params.milestoneId },
    })

    return NextResponse.json({ message: 'Milestone deleted successfully' })
  } catch (error) {
    console.error('[MilestoneDELETE]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
