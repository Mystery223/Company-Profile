import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth/auth'

export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: { id: true, role: true },
    })

    if (!user || user.role !== 'FREELANCER') {
      return NextResponse.json({ error: 'Forbidden: Only freelancers can withdraw' }, { status: 403 })
    }

    const body = await req.json()
    const { amount, bankName, accountNumber, accountName } = body

    if (!amount || !bankName || !accountNumber || !accountName) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const withdrawal = await prisma.withdrawal.create({
      data: {
        freelancerId: user.id,
        amount: Number(amount),
        bankName,
        accountNumber,
        accountName,
      },
    })

    return NextResponse.json(withdrawal, { status: 201 })
  } catch (error) {
    console.error('[WithdrawalPOST]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
