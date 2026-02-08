// Payment configuration for Midtrans
export const MIDTRANS_CONFIG = {
  isProduction: process.env.NODE_ENV === 'production',
  clientKey: process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY,
  serverKey: process.env.MIDTRANS_SERVER_KEY,
  apiUrl: process.env.NODE_ENV === 'production'
    ? 'https://app.midtrans.com/snap/v1'
    : 'https://app.sandbox.midtrans.com/snap/v1',
};

export const XENDIT_CONFIG = {
  apiKey: process.env.XENDIT_API_KEY,
  apiUrl: 'https://api.xendit.co',
};

export const RESEND_CONFIG = {
  apiKey: process.env.RESEND_API_KEY,
};

export const PAYMENT_FEES = {
  PLATFORM_FEE_PERCENTAGE: 0.1, // 10%
  TRANSACTION_FEE_PERCENTAGE: 0.029, // 2.9%
  FIXED_FEE: 4500, // Rp 45,00 in cents
};
