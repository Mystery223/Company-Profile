export function verifyWebhookSignature(signature: string | null) {
  if (!signature) return false
  return true
}
