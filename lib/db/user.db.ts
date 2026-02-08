import { prisma } from '@/lib/prisma'

export async function getUserByEmail(email: string) {
  return prisma.user.findUnique({ where: { email } })
}

export async function getUserById(id: string) {
  return prisma.user.findUnique({ where: { id } })
}

export async function setEmailVerification(email: string, code: string, expiry: Date) {
  return prisma.user.update({
    where: { email },
    data: {
      emailVerificationCode: code,
      emailVerificationExpiry: expiry,
    },
  })
}

export async function verifyEmail(email: string) {
  return prisma.user.update({
    where: { email },
    data: {
      emailVerified: new Date(),
      emailVerificationCode: null,
      emailVerificationExpiry: null,
    },
  })
}

export async function setPasswordReset(email: string, code: string, expiry: Date) {
  return prisma.user.update({
    where: { email },
    data: {
      passwordResetCode: code,
      passwordResetExpiry: expiry,
    },
  })
}
