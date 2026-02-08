import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth/auth'
import Pusher from 'pusher'

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { socket_id, channel_name } = await req.json()
  if (!socket_id || !channel_name) {
    return NextResponse.json({ error: 'Missing socket_id or channel_name' }, { status: 400 })
  }
  const pusher = new Pusher({
    appId: process.env.PUSHER_APP_ID as string,
    key: process.env.PUSHER_KEY as string,
    secret: process.env.PUSHER_SECRET as string,
    cluster: process.env.PUSHER_CLUSTER as string,
    useTLS: true,
  })

  if (!channel_name.startsWith('private-project-')) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const projectId = channel_name.replace('private-project-', '')
  const authResponse = pusher.authorizeChannel(socket_id, channel_name, {
    user_id: session.user.email,
    projectId,
  })
  return NextResponse.json(authResponse)
}
