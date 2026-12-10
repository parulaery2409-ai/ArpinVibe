import crypto from 'node:crypto';

export function safeCompareHex(expected, provided) {
  if (typeof expected !== 'string' || typeof provided !== 'string' ||
      !/^[a-f\d]{64}$/i.test(expected) || !/^[a-f\d]{64}$/i.test(provided)) {
    return false;
  }
  return crypto.timingSafeEqual(Buffer.from(expected, 'hex'), Buffer.from(provided, 'hex'));
}

export function createPaymentSignature(orderId, paymentId, secret) {
  return crypto.createHmac('sha256', secret).update(`${orderId}|${paymentId}`).digest('hex');
}

export function createWebhookSignature(rawBody, secret) {
  return crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
}

export function checkoutTokenMatches(expectedHash, token) {
  if (typeof token !== 'string' || !/^[a-f\d]{64}$/i.test(token)) return false;
  const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
  return safeCompareHex(expectedHash, tokenHash);
}
