import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import test from 'node:test';
import { calculateTotal } from '../controllers/paymentController.js';
import {
  checkoutTokenMatches,
  createPaymentSignature,
  createWebhookSignature,
  safeCompareHex
} from '../paymentSecurity.js';

test('calculates server-side item totals and the existing shipping rule', () => {
  assert.equal(calculateTotal([{ price: 899, qty: 1 }]), 949);
  assert.equal(calculateTotal([{ price: 1899, qty: 2 }]), 3798);
});

test('payment signature matches only its order and payment pair', () => {
  const signature = createPaymentSignature('order_123', 'pay_456', 'test-secret');
  assert.equal(safeCompareHex(signature, signature), true);
  assert.equal(safeCompareHex(signature, createPaymentSignature('order_other', 'pay_456', 'test-secret')), false);
  assert.equal(safeCompareHex(signature, 'invalid'), false);
});

test('checkout token is scoped to the server-side order session', () => {
  const token = crypto.randomBytes(32).toString('hex');
  const hash = crypto.createHash('sha256').update(token).digest('hex');
  assert.equal(checkoutTokenMatches(hash, token), true);
  assert.equal(checkoutTokenMatches(hash, `${token.slice(0, -1)}0`), false);
  assert.equal(checkoutTokenMatches(hash, 'invalid'), false);
});

test('webhook signature covers the exact raw request body', () => {
  const body = Buffer.from('{"event":"payment.captured"}');
  const signature = createWebhookSignature(body, 'webhook-secret');
  assert.equal(safeCompareHex(signature, signature), true);
  assert.notEqual(signature, createWebhookSignature(Buffer.from('{}'), 'webhook-secret'));
});
