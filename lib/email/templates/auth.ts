export function verificationEmailTemplate(code: string) {
  return {
    subject: 'Kode Verifikasi AG PROJECT',
    text: `Kode verifikasi Anda: ${code}. Kode berlaku 24 jam.`,
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6;">
        <h2>Verifikasi Email</h2>
        <p>Gunakan kode berikut untuk memverifikasi email Anda:</p>
        <div style="font-size: 24px; font-weight: bold; letter-spacing: 4px; padding: 12px 16px; background: #f3f4f6; display: inline-block;">
          ${code}
        </div>
        <p style="margin-top: 16px;">Kode berlaku selama 24 jam.</p>
      </div>
    `,
  }
}

export function resetPasswordTemplate(code: string) {
  return {
    subject: 'Kode Reset Password AG PROJECT',
    text: `Kode reset password Anda: ${code}. Kode berlaku 30 menit.`,
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6;">
        <h2>Reset Password</h2>
        <p>Gunakan kode berikut untuk mereset password Anda:</p>
        <div style="font-size: 24px; font-weight: bold; letter-spacing: 4px; padding: 12px 16px; background: #f3f4f6; display: inline-block;">
          ${code}
        </div>
        <p style="margin-top: 16px;">Kode berlaku selama 30 menit.</p>
      </div>
    `,
  }
}
