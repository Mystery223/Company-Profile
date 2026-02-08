import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth/auth'

// GET /api/projects/[id]/deliverables
export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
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

    const project = await prisma.project.findUnique({
      where: { id: params.id },
      select: { clientId: true },
    })

    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 })
    }

    if (project.clientId !== user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const deliverables = await prisma.deliverable.findMany({
      where: { projectId: params.id },
      orderBy: { submittedAt: 'desc' },
    })

    return NextResponse.json(deliverables)
  } catch (error) {
    console.error('[DeliverablesGET]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// POST /api/projects/[id]/deliverables
export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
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
      return NextResponse.json({ error: 'Forbidden: Only clients can submit deliverables' }, { status: 403 })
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
    const { title, description, fileUrl } = body

    if (!title) {
      return NextResponse.json({ error: 'Missing required field: title' }, { status: 400 })
    }

    const deliverable = await prisma.deliverable.create({
      data: {
        title,
        description: description || null,
        fileUrl: fileUrl || null,
        projectId: params.id,
      },
    })

    return NextResponse.json(deliverable, { status: 201 })
  } catch (error) {
    console.error('[DeliverablesPOST]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
