'use client'

import { useSession, signIn, signOut } from 'next-auth/react'

export function useAuth() {
  const { data: session, status } = useSession()

  return {
    session,
    status,
    user: session?.user,
    signIn,
    signOut,
    isLoading: status === 'loading',
    isAuthenticated: status === 'authenticated',
  }
}
