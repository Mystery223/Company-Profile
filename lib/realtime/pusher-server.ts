import Pusher from 'pusher'

const appId = process.env.PUSHER_APP_ID
const key = process.env.PUSHER_KEY
const secret = process.env.PUSHER_SECRET
const cluster = process.env.PUSHER_CLUSTER

const enabled = Boolean(appId && key && secret && cluster)

const pusher = enabled
  ? new Pusher({
      appId: appId as string,
      key: key as string,
      secret: secret as string,
      cluster: cluster as string,
      useTLS: true,
    })
  : null

export async function triggerEvent(channel: string, event: string, data: any) {
  if (!pusher) return
  try {
    await pusher.trigger(channel, event, data)
  } catch (error) {
    console.error('[pusher] trigger failed', error)
  }
}
