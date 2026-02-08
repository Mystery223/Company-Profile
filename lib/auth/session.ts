import { auth } from '@/lib/auth/auth'

export async function getSessionUser() {
  const session = await auth()
  if (!session?.user) return null
  return session.user
}
