import { NextRequest, NextResponse } from 'next/server'
import { createMidtransCharge } from '@/lib/payment/service'

export async function POST(req: NextRequest) {
    try {
        const { amount } = await req.json()
        const transactionId = `TEST-${Date.now()}`

        // Using dummy customer data
        const charge = await createMidtransCharge(
            transactionId,
            amount,
            'Test User',
            'test@example.com',
            '081234567890'
        )

        return NextResponse.json(charge)
    } catch (error: any) {
        console.error('Test payment error:', error)
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}
