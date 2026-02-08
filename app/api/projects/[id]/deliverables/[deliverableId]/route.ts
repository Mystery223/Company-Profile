import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth/auth'

// PUT /api/projects/[id]/deliverables/[deliverableId]
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string; deliverableId: string } }
) {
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
      return NextResponse.json({ error: 'Forbidden: Only clients can update deliverables' }, { status: 403 })
    }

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
    const { status } = body

    const validStatus = ['PENDING_REVIEW', 'APPROVED', 'REVISION_REQUESTED']
    if (status && !validStatus.includes(status)) {
      return NextResponse.json({ error: 'Invalid status' }, { status: 400 })
    }

    const updated = await prisma.deliverable.update({
      where: { id: params.deliverableId },
      data: {
        status,
        approvedAt: status === 'APPROVED' ? new Date() : null,
      },
    })

    return NextResponse.json(updated)
  } catch (error) {
    console.error('[DeliverablesPUT]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// DELETE /api/projects/[id]/deliverables/[deliverableId]
export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string; deliverableId: string } }
) {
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
      return NextResponse.json({ error: 'Forbidden: Only clients can delete deliverables' }, { status: 403 })
    }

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

    await prisma.deliverable.delete({
      where: { id: params.deliverableId },
    })

    return NextResponse.json({ message: 'Deliverable deleted successfully' })
  } catch (error) {
    console.error('[DeliverablesDELETE]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
