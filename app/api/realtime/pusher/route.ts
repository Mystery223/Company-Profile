import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth/auth'
import { triggerEvent } from '@/lib/realtime/pusher-server'

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await req.json()
  const { channel, event, data } = body

  if (!channel || !event) {
    return NextResponse.json({ error: 'Missing channel or event' }, { status: 400 })
  }

  await triggerEvent(channel, event, data)
  return NextResponse.json({ success: true })
}
