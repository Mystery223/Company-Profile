import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth/auth'

// DELETE /api/bids/[id] - Delete/withdraw a bid
export async function DELETE(
  _request: NextRequest,
  { params }: { params: { id: string } }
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

    if (!user || user.role !== 'FREELANCER') {
      return NextResponse.json({ error: 'Forbidden: Only freelancers can delete bids' }, { status: 403 })
    }

    // Check if bid exists and belongs to user
    const bid = await prisma.bid.findUnique({
      where: { id: params.id },
      select: { freelancerId: true, status: true },
    })

    if (!bid) {
      return NextResponse.json({ error: 'Bid not found' }, { status: 404 })
    }

    if (bid.freelancerId !== user.id) {
      return NextResponse.json({ error: 'Forbidden: This is not your bid' }, { status: 403 })
    }

    // Only allow deletion of pending bids
    if (bid.status !== 'PENDING') {
      return NextResponse.json({ error: 'Cannot withdraw a bid that has been accepted or rejected' }, { status: 400 })
    }

    // Delete the bid
    await prisma.bid.delete({
      where: { id: params.id },
    })

    return NextResponse.json({ message: 'Bid deleted successfully' })
  } catch (error) {
    console.error('Error deleting bid:', error)
    return NextResponse.json({ error: 'Failed to delete bid' }, { status: 500 })
  }
}
