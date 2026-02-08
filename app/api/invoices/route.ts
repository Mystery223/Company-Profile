import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth/auth'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: { id: true, role: true },
    })

    let invoices

    if (user?.role === 'CLIENT') {
      // Get invoices for projects owned by the client
      invoices = await prisma.invoice.findMany({
        where: { clientId: user.id },
        include: {
          project: { select: { id: true, title: true } },
          payment: { select: { id: true, status: true, transactionId: true } },
        },
        orderBy: { createdAt: 'desc' },
      })
    } else if (user?.role === 'FREELANCER') {
      // Get invoices for projects worked on by the freelancer
      invoices = await prisma.invoice.findMany({
        where: {
          project: {
            freelancerId: user.id,
          },
        },
        include: {
          project: { select: { id: true, title: true } },
          payment: { select: { id: true, status: true } },
        },
        orderBy: { createdAt: 'desc' },
      })
    } else {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    return NextResponse.json(invoices)
  } catch (error) {
    console.error('[InvoicesGET]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: { id: true, role: true },
    })

    // Only clients can create invoices
    if (user?.role !== 'CLIENT') {
      return NextResponse.json(
        { error: 'Only clients can create invoices' },
        { status: 403 }
      )
    }

    const { projectId, amount, description, dueDate } = await request.json()

    if (!projectId || !amount) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Verify the project belongs to the user
    const project = await prisma.project.findFirst({
      where: { id: projectId, clientId: user.id },
      select: { id: true },
    })

    if (!project) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      )
    }

    // Generate invoice number
    const lastInvoice = await prisma.invoice.findFirst({
      where: { projectId },
      orderBy: { createdAt: 'desc' },
    })

    const invoiceNumber = `INV-${Date.now()}`

    const invoice = await prisma.invoice.create({
      data: {
        invoiceNo: invoiceNumber,
        projectId,
        clientId: user.id,
        amount: parseFloat(amount),
        description: description || '',
        dueDate: dueDate ? new Date(dueDate) : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        status: 'PENDING',
      },
      include: {
        project: { select: { id: true, title: true } },
      },
    })

    return NextResponse.json(invoice, { status: 201 })
  } catch (error) {
    console.error('[InvoicesPOST]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
