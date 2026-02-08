import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth/auth'
import { triggerEvent } from '@/lib/realtime/pusher-server'

// GET /api/projects/[id]/messages - Get all messages for a project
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

    // Verify project exists and user has access to it
    const project = await prisma.project.findUnique({
      where: { id: params.id },
      select: { clientId: true },
    })

    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 })
    }

    // For now, only client can view messages
    if (project.clientId !== user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const messages = await prisma.message.findMany({
      where: { projectId: params.id },
      select: {
        id: true,
        content: true,
        senderId: true,
        sender: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        createdAt: true,
      },
      orderBy: { createdAt: 'asc' },
    })

    return NextResponse.json(messages)
  } catch (error) {
    console.error('[MessagesGET]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// POST /api/projects/[id]/messages - Send a message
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
      select: { id: true },
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // Verify project exists and user has access to it
    const project = await prisma.project.findUnique({
      where: { id: params.id },
      select: { clientId: true },
    })

    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 })
    }

    // For now, only client can send messages
    if (project.clientId !== user.id) {
      return NextResponse.json({ error: 'Forbidden: Only project owner can send messages' }, { status: 403 })
    }

    const body = await req.json()
    const { content } = body

    if (!content || content.trim() === '') {
      return NextResponse.json({ error: 'Message content cannot be empty' }, { status: 400 })
    }

    const message = await prisma.message.create({
      data: {
        content: content.trim(),
        senderId: user.id,
        projectId: params.id,
      },
      select: {
        id: true,
        content: true,
        senderId: true,
        sender: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        createdAt: true,
      },
    })

    await triggerEvent(`private-project-${params.id}`, 'new-message', {
      id: message.id,
      content: message.content,
      sender: message.sender,
      createdAt: message.createdAt,
    })

    return NextResponse.json(message, { status: 201 })
  } catch (error) {
    console.error('[MessagesPOST]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
