type SendEmailInput = {
  to: string
  subject: string
  html: string
  text?: string
}

const RESEND_API_URL = 'https://api.resend.com/emails'

export async function sendEmail({ to, subject, html, text }: SendEmailInput) {
  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.EMAIL_FROM

  if (!apiKey || !from) {
    console.warn('[email] Missing RESEND_API_KEY or EMAIL_FROM. Skipping email send.')
    console.info('[email] To:', to)
    console.info('[email] Subject:', subject)
    return false
  }

  const payload = {
    from,
    to,
    subject,
    html,
    text,
  }

  const res = await fetch(RESEND_API_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  if (!res.ok) {
    const body = await res.text()
    console.error('[email] Failed to send email:', res.status, body)
    return false
  }

  return true
}
