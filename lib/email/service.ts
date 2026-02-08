import { RESEND_CONFIG } from '@/lib/payment/config'

interface EmailOptions {
  to: string
  subject: string
  html: string
  from?: string
}

export async function sendEmail(options: EmailOptions) {
  if (!RESEND_CONFIG.apiKey) {
    console.warn('RESEND_API_KEY not configured')
    return { success: false, error: 'Email service not configured' }
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${RESEND_CONFIG.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: options.from || 'noreply@agproject.hub',
        to: options.to,
        subject: options.subject,
        html: options.html,
      }),
    })

    if (!response.ok) {
      throw new Error(`Resend API error: ${response.statusText}`)
    }

    const data = await response.json()
    return { success: true, messageId: data.id }
  } catch (error) {
    console.error('Email send error:', error)
    return { success: false, error: String(error) }
  }
}

export function getVerificationEmailTemplate(verificationCode: string, name: string): string {
  return `
    <div style="font-family: Arial, sans-serif; padding: 20px;">
      <h2>Welcome to AG Project Hub, ${name}!</h2>
      <p>Thank you for registering. Please verify your email address using the code below:</p>
      <div style="background-color: #f0f0f0; padding: 20px; border-radius: 5px; margin: 20px 0;">
        <h3 style="text-align: center; color: #333; letter-spacing: 3px;">${verificationCode}</h3>
      </div>
      <p>This code will expire in 24 hours.</p>
      <p>If you didn't register for this account, please ignore this email.</p>
    </div>
  `
}

export function getProjectBidEmailTemplate(
  projectTitle: string,
  freelancerName: string,
  bidAmount: number
): string {
  return `
    <div style="font-family: Arial, sans-serif; padding: 20px;">
      <h2>New Bid Received</h2>
      <p>You have received a new bid for your project.</p>
      <div style="background-color: #f9f9f9; padding: 15px; border-left: 4px solid #4CAF50; margin: 20px 0;">
        <p><strong>Project:</strong> ${projectTitle}</p>
        <p><strong>Freelancer:</strong> ${freelancerName}</p>
        <p><strong>Bid Amount:</strong> Rp ${bidAmount.toLocaleString('id-ID')}</p>
      </div>
      <p>
        <a href="https://agproject.hub/dashboard" style="background-color: #4CAF50; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">
          Review Bid
        </a>
      </p>
    </div>
  `
}

export function getInvoiceEmailTemplate(
  invoiceNo: string,
  amount: number,
  dueDate: string,
  projectTitle: string
): string {
  return `
    <div style="font-family: Arial, sans-serif; padding: 20px;">
      <h2>Invoice #${invoiceNo}</h2>
      <p>Your invoice is ready for payment.</p>
      <div style="background-color: #f9f9f9; padding: 15px; margin: 20px 0;">
        <p><strong>Project:</strong> ${projectTitle}</p>
        <p><strong>Amount:</strong> Rp ${amount.toLocaleString('id-ID')}</p>
        <p><strong>Due Date:</strong> ${new Date(dueDate).toLocaleDateString('id-ID')}</p>
      </div>
      <p>
        <a href="https://agproject.hub/invoices/${invoiceNo}" style="background-color: #2196F3; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">
          Pay Now
        </a>
      </p>
    </div>
  `
}

export function getPaymentSuccessEmailTemplate(
  invoiceNo: string,
  amount: number,
  projectTitle: string
): string {
  return `
    <div style="font-family: Arial, sans-serif; padding: 20px;">
      <h2>Payment Confirmed</h2>
      <p>Your payment has been successfully processed.</p>
      <div style="background-color: #e8f5e9; padding: 15px; border-left: 4px solid #4CAF50; margin: 20px 0;">
        <p><strong>Invoice:</strong> ${invoiceNo}</p>
        <p><strong>Project:</strong> ${projectTitle}</p>
        <p><strong>Amount Paid:</strong> Rp ${amount.toLocaleString('id-ID')}</p>
      </div>
      <p>Thank you for your payment!</p>
    </div>
  `
}

export function getProjectCompletionEmailTemplate(projectTitle: string): string {
  return `
    <div style="font-family: Arial, sans-serif; padding: 20px;">
      <h2>Project Completed</h2>
      <p>The project <strong>${projectTitle}</strong> has been completed.</p>
      <p>
        <a href="https://agproject.hub/dashboard" style="background-color: #4CAF50; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">
          View Project
        </a>
      </p>
    </div>
  `
}
