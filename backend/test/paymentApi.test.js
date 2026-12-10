import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import test from 'node:test';
import { createApp } from '../server.js';
import { createPaymentSignature, createWebhookSignature } from '../paymentSecurity.js';

test('payment API validates, verifies, and reports orders using gateway state', async () => {
  process.env.RAZORPAY_KEY_SECRET = 'test-key-secret';
  process.env.RAZORPAY_WEBHOOK_SECRET = 'test-webhook-secret';

  let nextOrder = 0;
  const paymentByOrder = new Map();
  const razorpay = {
    orders: {
      create: async (details) => {
        assert.equal(details.currency, 'INR');
        assert.equal(details.notes.shipping_name, 'Test Customer');
        nextOrder += 1;
        return { id: `order_test_${nextOrder}` };
      },
      fetchPayments: async (orderId) => ({
        items: paymentByOrder.has(orderId) ? [paymentByOrder.get(orderId)] : []
      })
    },
    payments: {
      fetch: async (paymentId) => {
        const payment = [...paymentByOrder.values()].find((item) => item.id === paymentId);
        if (!payment) throw new Error('Payment not found');
        return payment;
      }
    }
  };
  const app = createApp({ razorpay, razorpayKeyId: 'rzp_test_public', allowedOrigins: [] });
  const server = app.listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  const shipping = {
    name: 'Test Customer',
    phone: '+91 98765 43210',
    street: '1 Test Street',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400001'
  };

  const createOrder = async () => {
    const response = await fetch(`${baseUrl}/api/payments/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items: [{ id: 301, qty: 1, size: 'L', price: 1, title: 'Tampered title' }],
        shipping
      })
    });
    return { response, order: await response.json() };
  };

  try {
    const invalidCart = await fetch(`${baseUrl}/api/payments/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: [{ id: 999, qty: 1, size: 'L' }], shipping })
    });
    assert.equal(invalidCart.status, 400);

    const invalidShipping = await fetch(`${baseUrl}/api/payments/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: [{ id: 301, qty: 1, size: 'L' }], shipping: {} })
    });
    assert.equal(invalidShipping.status, 400);

    const created = await createOrder();
    assert.equal(created.response.status, 201);
    assert.equal(created.order.amount, 189900);
    assert.equal(created.order.total, 1899);
    assert.equal(created.order.items[0].price, 1899);
    assert.equal(created.order.items[0].title, 'Embroidered Birds Navy Resort Shirt');

    const multiSizeOrderResponse = await fetch(`${baseUrl}/api/payments/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items: [
          { id: 301, qty: 15, size: 'L' },
          { id: 301, qty: 5, size: 'S' }
        ],
        shipping
      })
    });
    const multiSizeOrder = await multiSizeOrderResponse.json();
    assert.equal(multiSizeOrderResponse.status, 201);
    assert.equal(multiSizeOrder.total, 37980);

    const oversoldCart = await fetch(`${baseUrl}/api/payments/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items: [
          { id: 301, qty: 15, size: 'L' },
          { id: 301, qty: 6, size: 'S' }
        ],
        shipping
      })
    });
    assert.equal(oversoldCart.status, 400);

    const unauthorized = await fetch(`${baseUrl}/api/payments/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderId: created.order.orderId,
        paymentId: 'pay_test_1',
        signature: '0'.repeat(64),
        checkoutToken: '0'.repeat(64)
      })
    });
    assert.equal(unauthorized.status, 403);

    const signature = createPaymentSignature(created.order.orderId, 'pay_test_1', process.env.RAZORPAY_KEY_SECRET);
    const badSignature = await fetch(`${baseUrl}/api/payments/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderId: created.order.orderId,
        paymentId: 'pay_test_1',
        signature: '0'.repeat(64),
        checkoutToken: created.order.checkoutToken
      })
    });
    assert.equal(badSignature.status, 400);

    paymentByOrder.set(created.order.orderId, {
      id: 'pay_test_1',
      order_id: created.order.orderId,
      amount: created.order.amount,
      currency: 'INR',
      status: 'authorized'
    });
    const mismatchedAmountPayment = {
      ...paymentByOrder.get(created.order.orderId),
      amount: created.order.amount + 100
    };
    paymentByOrder.set(created.order.orderId, mismatchedAmountPayment);
    const amountMismatch = await fetch(`${baseUrl}/api/payments/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderId: created.order.orderId,
        paymentId: 'pay_test_1',
        signature,
        checkoutToken: created.order.checkoutToken
      })
    });
    assert.equal(amountMismatch.status, 400);
    paymentByOrder.set(created.order.orderId, {
      ...mismatchedAmountPayment,
      amount: created.order.amount
    });
    const pending = await fetch(`${baseUrl}/api/payments/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderId: created.order.orderId,
        paymentId: 'pay_test_1',
        signature,
        checkoutToken: created.order.checkoutToken
      })
    });
    assert.equal(pending.status, 202);
    assert.equal((await pending.json()).status, 'pending');

    const pendingStatus = await fetch(`${baseUrl}/api/payments/orders/${created.order.orderId}/status`, {
      headers: { 'X-Checkout-Token': created.order.checkoutToken }
    });
    assert.equal((await pendingStatus.json()).status, 'pending');

    paymentByOrder.set(created.order.orderId, {
      ...paymentByOrder.get(created.order.orderId),
      status: 'captured'
    });
    const verified = await fetch(`${baseUrl}/api/payments/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderId: created.order.orderId,
        paymentId: 'pay_test_1',
        signature,
        checkoutToken: created.order.checkoutToken
      })
    });
    assert.equal(verified.status, 200);
    assert.equal((await verified.json()).status, 'paid');

    const duplicateVerification = await fetch(`${baseUrl}/api/payments/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderId: created.order.orderId,
        paymentId: 'pay_test_1',
        signature,
        checkoutToken: created.order.checkoutToken
      })
    });
    assert.equal((await duplicateVerification.json()).status, 'paid');

    const cancelledOrder = await createOrder();
    const cancelledStatus = await fetch(`${baseUrl}/api/payments/orders/${cancelledOrder.order.orderId}/status`, {
      headers: { 'X-Checkout-Token': cancelledOrder.order.checkoutToken }
    });
    assert.equal((await cancelledStatus.json()).status, 'created');

    const failedOrder = await createOrder();
    paymentByOrder.set(failedOrder.order.orderId, {
      id: 'pay_test_failed',
      order_id: failedOrder.order.orderId,
      amount: failedOrder.order.amount,
      currency: 'INR',
      status: 'failed'
    });
    const failed = await fetch(`${baseUrl}/api/payments/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderId: failedOrder.order.orderId,
        paymentId: 'pay_test_failed',
        signature: createPaymentSignature(failedOrder.order.orderId, 'pay_test_failed', process.env.RAZORPAY_KEY_SECRET),
        checkoutToken: failedOrder.order.checkoutToken
      })
    });
    assert.equal(failed.status, 402);
    assert.equal((await failed.json()).status, 'failed');

    const webhookOrder = await createOrder();
    const webhookBody = Buffer.from(JSON.stringify({
      event: 'payment.captured',
      payload: {
        payment: {
          entity: {
            id: 'pay_webhook',
            order_id: webhookOrder.order.orderId,
            amount: webhookOrder.order.amount,
            currency: 'INR',
            status: 'captured'
          }
        }
      }
    }));
    const invalidWebhook = await fetch(`${baseUrl}/api/payments/webhook`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Razorpay-Signature': '0'.repeat(64) },
      body: webhookBody
    });
    assert.equal(invalidWebhook.status, 400);
    const webhookSignature = createWebhookSignature(webhookBody, process.env.RAZORPAY_WEBHOOK_SECRET);
    const validWebhook = await fetch(`${baseUrl}/api/payments/webhook`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Razorpay-Signature': webhookSignature,
        'X-Razorpay-Event-Id': crypto.randomUUID()
      },
      body: webhookBody
    });
    assert.equal(validWebhook.status, 200);
    const webhookStatus = await fetch(`${baseUrl}/api/payments/orders/${webhookOrder.order.orderId}/status`, {
      headers: { 'X-Checkout-Token': webhookOrder.order.checkoutToken }
    });
    assert.equal((await webhookStatus.json()).status, 'paid');
  } finally {
    server.closeAllConnections();
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
});
