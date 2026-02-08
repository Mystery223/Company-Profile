export type UserRole = 'CLIENT' | 'FREELANCER' | 'ADMIN'

export interface UserProfile {
  id: string
  name?: string | null
  email: string
  image?: string | null
  role: UserRole
  emailVerified?: Date | null
}
