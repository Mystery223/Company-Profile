import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth/auth'
import { createMidtransCharge, calculatePaymentAmount } from '@/lib/payment/service'

export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: { id: true, name: true, email: true, role: true },
    })

    if (!user || user.role !== 'CLIENT') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const body = await req.json()
    const { projectId, amount } = body

    if (!projectId || !amount) {
      return NextResponse.json({ error: 'Missing projectId or amount' }, { status: 400 })
    }

    // Calculate payment with fees
    const paymentBreakdown = calculatePaymentAmount(Number(amount))

    // Create invoice
    const invoice = await prisma.invoice.create({
      data: {
        invoiceNo: `INV-${Date.now()}`,
        projectId,
        clientId: user.id,
        amount: paymentBreakdown.projectBudget,
        status: 'PENDING',
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      },
    })

    // Create Midtrans charge
    const transactionId = `TRX-${invoice.id}-${Date.now()}`
    const charge = await createMidtransCharge(
      transactionId,
      paymentBreakdown.totalAmount,
      user.name || 'Customer',
      user.email,
      '+6200000000'
    )

    // Store payment record
    const payment = await prisma.payment.create({
      data: {
        invoiceId: invoice.id,
        transactionId,
        amount: paymentBreakdown.totalAmount,
        status: 'PENDING',
        paymentMethod: 'MIDTRANS',
      },
    })

    return NextResponse.json({
      invoiceId: invoice.id,
      invoiceNo: invoice.invoiceNo,
      paymentId: payment.id,
      snapToken: charge.snapToken,
      redirectUrl: charge.redirectUrl,
      amount: paymentBreakdown.totalAmount,
      breakdown: paymentBreakdown,
    }, { status: 201 })
  } catch (error) {
    console.error('Checkout error:', error)
    return NextResponse.json({ error: 'Checkout failed' }, { status: 500 })
  }
}
