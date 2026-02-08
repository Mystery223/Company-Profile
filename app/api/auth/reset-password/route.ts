import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { hash } from 'bcryptjs'
import { sendEmail } from '@/lib/email/email-service'
import { resetPasswordTemplate } from '@/lib/email/templates/auth'

// POST: request reset code
export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json()

    if (!email) {
      return NextResponse.json({ message: 'Email is required' }, { status: 400 })
    }

    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true, email: true },
    })

    if (!user) {
      return NextResponse.json({ message: 'User not found' }, { status: 404 })
    }

    const resetCode = Math.floor(100000 + Math.random() * 900000).toString()

    await prisma.user.update({
      where: { email },
      data: {
        passwordResetCode: resetCode,
        passwordResetExpiry: new Date(Date.now() + 30 * 60 * 1000), // 30 minutes
      },
    })

    const emailTemplate = resetPasswordTemplate(resetCode)
    await sendEmail({
      to: email,
      subject: emailTemplate.subject,
      html: emailTemplate.html,
      text: emailTemplate.text,
    })

    return NextResponse.json({ message: 'Reset code sent' }, { status: 200 })
  } catch (error) {
    console.error('Reset password request error:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}

// PUT: confirm reset with code
export async function PUT(req: NextRequest) {
  try {
    const { email, code, newPassword } = await req.json()

    if (!email || !code || !newPassword) {
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 })
    }

    if (newPassword.length < 8) {
      return NextResponse.json({ message: 'Password must be at least 8 characters' }, { status: 400 })
    }

    const user = await prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        passwordResetCode: true,
        passwordResetExpiry: true,
      },
    })

    if (!user) {
      return NextResponse.json({ message: 'User not found' }, { status: 404 })
    }

    if (!user.passwordResetCode || user.passwordResetCode !== code) {
      return NextResponse.json({ message: 'Invalid reset code' }, { status: 400 })
    }

    if (user.passwordResetExpiry && user.passwordResetExpiry < new Date()) {
      return NextResponse.json({ message: 'Reset code expired' }, { status: 400 })
    }

    const hashedPassword = await hash(newPassword, 12)

    await prisma.user.update({
      where: { email },
      data: {
        password: hashedPassword,
        passwordResetCode: null,
        passwordResetExpiry: null,
      },
    })

    return NextResponse.json({ message: 'Password updated successfully' }, { status: 200 })
  } catch (error) {
    console.error('Reset password confirm error:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}
