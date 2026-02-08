import { MIDTRANS_CONFIG, PAYMENT_FEES } from './config';

export async function createMidtransCharge(
  transactionId: string,
  amount: number,
  customerName: string,
  customerEmail: string,
  customerPhone: string
) {
  try {
    const authString = Buffer.from(`${MIDTRANS_CONFIG.serverKey}:`).toString('base64');
    
    const transactionDetails = {
      order_id: transactionId,
      gross_amount: amount,
    };

    const customerData = {
      first_name: customerName,
      email: customerEmail,
      phone: customerPhone,
    };

    const payload = {
      transaction_details: transactionDetails,
      customer_details: customerData,
    };

    const response = await fetch(`${MIDTRANS_CONFIG.apiUrl}/transactions`, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${authString}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Midtrans API error: ${response.statusText}`);
    }

    const data = await response.json();
    return {
      snapToken: data.token,
      redirectUrl: data.redirect_url,
      transactionId: data.transaction_id,
    };
  } catch (error) {
    console.error('Midtrans charge error:', error);
    throw error;
  }
}

export function calculatePaymentAmount(projectBudget: number) {
  const platformFee = projectBudget * PAYMENT_FEES.PLATFORM_FEE_PERCENTAGE;
  const transactionFee = projectBudget * PAYMENT_FEES.TRANSACTION_FEE_PERCENTAGE;
  const fixedFee = PAYMENT_FEES.FIXED_FEE / 100; // Convert cents to rupiah

  const totalFees = platformFee + transactionFee + fixedFee;
  const totalAmount = Math.ceil(projectBudget + totalFees);

  return {
    projectBudget,
    platformFee: Math.round(platformFee),
    transactionFee: Math.round(transactionFee),
    fixedFee: Math.round(fixedFee),
    totalFees: Math.round(totalFees),
    totalAmount,
  };
}

export function verifyMidtransSignature(
  orderId: string,
  statusCode: string,
  grossAmount: string,
  serverKey: string,
  signatureKey: string
): boolean {
  const crypto = require('crypto');
  const sha512 = crypto.createHash('sha512');
  const input = `${orderId}${statusCode}${grossAmount}${serverKey}`;
  const expectedSignature = sha512.update(input).digest('hex');
  
  return expectedSignature === signatureKey;
}
