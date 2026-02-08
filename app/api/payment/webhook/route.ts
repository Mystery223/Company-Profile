import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyMidtransSignature } from '@/lib/payment/service'

const MIDTRANS_SERVER_KEY = process.env.MIDTRANS_SERVER_KEY || ''

export async function POST(req: NextRequest) {
  try {
    const payload = await req.json()
    
    // Verify Midtrans webhook signature
    const isValid = verifyMidtransSignature(
      payload.order_id,
      payload.status_code,
      payload.gross_amount,
      MIDTRANS_SERVER_KEY,
      payload.signature_key
    )

    if (!isValid) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
    }

    // Extract transaction ID from order_id (format: TRX-{paymentId}-{timestamp})
    const orderIdParts = payload.order_id.split('-')
    const paymentId = orderIdParts[1]

    // Find payment and invoice
    const payment = await prisma.payment.findUnique({
      where: { id: paymentId },
      include: { invoice: true },
    })

    if (!payment) {
      return NextResponse.json({ error: 'Payment not found' }, { status: 404 })
    }

    // Map Midtrans status to our status
    let invoiceStatus = 'PENDING'
    let paymentStatus = 'PENDING'

    if (payload.status_code === '200') {
      invoiceStatus = 'PAID'
      paymentStatus = 'SUCCESS'
    } else if (payload.status_code === '202') {
      invoiceStatus = 'PENDING'
      paymentStatus = 'PENDING'
    } else if (payload.status_code === '407') {
      invoiceStatus = 'FAILED'
      paymentStatus = 'FAILED'
    }

    // Update invoice and payment
    const [updatedInvoice, updatedPayment] = await prisma.$transaction([
      prisma.invoice.update({
        where: { id: payment.invoiceId },
        data: {
          status: invoiceStatus,
          paymentDate: invoiceStatus === 'PAID' ? new Date() : undefined,
        },
      }),
      prisma.payment.update({
        where: { id: paymentId },
        data: {
          status: paymentStatus,
          transactionId: payload.transaction_id,
          metadata: JSON.stringify(payload),
        },
      }),
    ])

    return NextResponse.json({
      success: true,
      invoice: updatedInvoice,
      payment: updatedPayment,
    })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json({ error: 'Webhook processing failed' }, { status: 500 })
  }
}
