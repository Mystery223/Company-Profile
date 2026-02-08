import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth/auth'

const serviceTypes = ['LANDING_PAGE', 'ECOMMERCE', 'DASHBOARD', 'CUSTOM']
const packageTypes = ['BASIC', 'STANDARD', 'PREMIUM']

// GET /api/projects - List all projects for the authenticated client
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

    if (!user || user.role !== 'CLIENT') {
      return NextResponse.json({ error: 'Forbidden: Only clients can access projects' }, { status: 403 })
    }

    const url = new URL(request.url)
    const status = url.searchParams.get('status')
    const search = url.searchParams.get('search')

    const where: any = { clientId: user.id }

    if (status && status !== 'all') {
      where.status = status
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ]
    }

    const projects = await prisma.project.findMany({
      where,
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
        createdAt: true,
        _count: {
          select: { milestones: true, bids: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(projects)
  } catch (error) {
    console.error('[ProjectsGET]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// POST /api/projects - Create a new project
export async function POST(req: NextRequest) {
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
      return NextResponse.json({ error: 'Forbidden: Only clients can post projects' }, { status: 403 })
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
    } = body

    if (!title || !description || !serviceType || !packageType || !budget) {
      return NextResponse.json(
        { error: 'Missing required fields: title, description, serviceType, package, budget' },
        { status: 400 }
      )
    }

    if (!serviceTypes.includes(serviceType)) {
      return NextResponse.json({ error: 'Invalid serviceType' }, { status: 400 })
    }

    if (!packageTypes.includes(packageType)) {
      return NextResponse.json({ error: 'Invalid package type' }, { status: 400 })
    }

    if (Number(budget) <= 0) {
      return NextResponse.json({ error: 'Budget must be greater than 0' }, { status: 400 })
    }

    const startDate = expectedStartDate
      ? new Date(expectedStartDate)
      : new Date(Date.now() + 24 * 60 * 60 * 1000)

    if (startDate <= new Date()) {
      return NextResponse.json({ error: 'Expected start date must be in the future' }, { status: 400 })
    }

    if (deadline && new Date(deadline) <= startDate) {
      return NextResponse.json({ error: 'Deadline must be after expected start date' }, { status: 400 })
    }

    const project = await prisma.project.create({
      data: {
        title,
        description,
        serviceType,
        package: packageType,
        budget: Number(budget),
        expectedStartDate: startDate,
        deadline: deadline ? new Date(deadline) : null,
        requirements: requirements || null,
        attachments: attachments || [],
        clientId: user.id,
      },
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
        createdAt: true,
      },
    })

    return NextResponse.json(project, { status: 201 })
  } catch (error) {
    console.error('[ProjectsPOST]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
