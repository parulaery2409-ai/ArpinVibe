import crypto from 'node:crypto';
import { resolveProduct } from '../productCatalog.js';
import {
  checkoutTokenMatches,
  createPaymentSignature,
  createWebhookSignature,
  safeCompareHex
} from '../paymentSecurity.js';

const orders = new Map();
const processedWebhookEvents = new Set();
const maxCartLines = 50;
const maxQuantityPerProduct = 50;

export function calculateTotal(items) {
  const subtotal = items.reduce((total, item) => total + item.price * item.qty, 0);
  const shipping = subtotal > 999 || subtotal === 0 ? 0 : 50;
  return subtotal + shipping;
}

async function normalizeCart(inputItems) {
  if (!Array.isArray(inputItems) || inputItems.length === 0 || inputItems.length > maxCartLines) {
    throw new Error('Your bag is empty or contains too many different products.');
  }

  const seen = new Set();
  const quantitiesByProduct = new Map();
  const cartItems = await Promise.all(inputItems.map(async (item) => {
    if (!item || !Number.isSafeInteger(item.id) || !Number.isSafeInteger(item.qty) ||
        item.qty < 1 || item.qty > maxQuantityPerProduct ||
        typeof item.size !== 'string' || !/^[a-z\d -]{1,20}$/i.test(item.size)) {
      throw new Error('The bag contains an invalid product or quantity.');
    }
    const itemKey = `${item.id}:${item.size}`;
    if (seen.has(itemKey)) throw new Error('The bag contains a duplicate product option.');
    seen.add(itemKey);

    const product = await resolveProduct(item.id);
    if (!product) throw new Error(`Product ${item.id} is not available for online payment.`);
    quantitiesByProduct.set(item.id, (quantitiesByProduct.get(item.id) || 0) + item.qty);
    return {
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      qty: item.qty,
      size: item.size
    };
  }));
  for (const item of cartItems) {
    const product = await resolveProduct(item.id);
    if (quantitiesByProduct.get(item.id) > product.stock) {
      throw new Error(`${product.title} does not have enough stock.`);
    }
  }
  return cartItems;
}

function normalizeShipping(input) {
  const fields = ['name', 'phone', 'street', 'city', 'state', 'pincode'];
  if (!input || fields.some((field) => typeof input[field] !== 'string')) {
    throw new Error('Shipping details are incomplete.');
  }
  const shipping = Object.fromEntries(fields.map((field) => [field, input[field].trim()]));
  if (shipping.name.length < 1 || shipping.name.length > 100 ||
      shipping.phone.length < 7 || shipping.phone.length > 20 || !/^[+\d() -]+$/.test(shipping.phone) ||
      shipping.street.length < 1 || shipping.street.length > 200 ||
      shipping.city.length < 1 || shipping.city.length > 100 ||
      shipping.state.length < 1 || shipping.state.length > 100 ||
      !/^[\d -]{4,10}$/.test(shipping.pincode)) {
    throw new Error('Shipping details are invalid.');
  }
  return shipping;
}

function isValidCheckoutSession(order, token) {
  return checkoutTokenMatches(order.checkoutTokenHash, token);
}

function getPublicOrder(order) {
  return {
    orderId: order.orderId,
    publicOrderId: `ARP-${order.orderId.slice(-8).toUpperCase()}`,
    checkoutToken: order.checkoutToken,
    amount: order.amount,
    currency: order.currency,
    total: order.total,
    items: order.items
  };
}

function markOrderPaid(order, paymentId) {
  order.status = 'paid';
  order.paymentId = paymentId;
  order.updatedAt = new Date().toISOString();
}

export async function createOrder(req, res) {
  try {
    const items = await normalizeCart(req.body?.items);
    const shipping = normalizeShipping(req.body?.shipping);
    const total = calculateTotal(items);
    const amount = total * 100;
    if (!Number.isSafeInteger(amount) || amount <= 0) {
      return res.status(400).json({ error: 'The order total is invalid.' });
    }

    const gatewayOrder = await req.app.locals.razorpay.orders.create({
      amount,
      currency: 'INR',
      receipt: `arp-${crypto.randomBytes(10).toString('hex')}`,
      notes: {
        shipping_name: shipping.name,
        shipping_phone: shipping.phone,
        shipping_street: shipping.street,
        shipping_city: shipping.city,
        shipping_state: shipping.state,
        shipping_pincode: shipping.pincode
      }
    });
    const checkoutToken = crypto.randomBytes(32).toString('hex');
    const order = {
      orderId: gatewayOrder.id,
      amount,
      currency: 'INR',
      total,
      items,
      checkoutToken,
      checkoutTokenHash: crypto.createHash('sha256').update(checkoutToken).digest('hex'),
      status: 'created',
      createdAt: new Date().toISOString()
    };
    orders.set(order.orderId, order);
    return res.status(201).json({
      ...getPublicOrder(order),
      keyId: req.app.locals.razorpayKeyId
    });
  } catch (error) {
    if (/bag is empty|invalid product|duplicate product|not available|not have enough stock|shipping details/i.test(error.message)) {
      return res.status(400).json({ error: error.message });
    }
    console.error('Unable to create Razorpay order:', error.message);
    return res.status(502).json({ error: 'Could not create a payment order. Please try again.' });
  }
}

export async function verifyPayment(req, res) {
  const { orderId, paymentId, signature, checkoutToken } = req.body || {};
  const order = typeof orderId === 'string' ? orders.get(orderId) : null;
  if (!order || !isValidCheckoutSession(order, checkoutToken)) {
    return res.status(403).json({ error: 'This payment order could not be verified for this checkout session.' });
  }
  if (order.status === 'paid') {
    if (order.paymentId !== paymentId) {
      return res.status(409).json({ error: 'This order has already been paid.' });
    }
    return res.json({
      status: 'paid',
      paymentId: order.paymentId,
      total: order.total,
      items: order.items
    });
  }
  if (typeof paymentId !== 'string' || typeof signature !== 'string') {
    return res.status(400).json({ error: 'Payment verification details are incomplete.' });
  }

  const expectedSignature = createPaymentSignature(orderId, paymentId, process.env.RAZORPAY_KEY_SECRET);
  if (!safeCompareHex(expectedSignature, signature)) {
    return res.status(400).json({ error: 'Payment signature is invalid.' });
  }

  try {
    const payment = await req.app.locals.razorpay.payments.fetch(paymentId);
    if (payment.order_id !== orderId || payment.amount !== order.amount || payment.currency !== order.currency) {
      return res.status(400).json({ error: 'The payment does not match this order.' });
    }
    if (payment.status !== 'captured') {
      order.status = payment.status === 'failed' ? 'failed' : 'pending';
      return res.status(payment.status === 'failed' ? 402 : 202).json({
        status: order.status,
        error: payment.status === 'failed' ? 'The payment was not completed.' : 'The payment is awaiting confirmation.'
      });
    }

    markOrderPaid(order, paymentId);
    return res.json({
      status: 'paid',
      paymentId,
      total: order.total,
      items: order.items
    });
  } catch (error) {
    console.error('Unable to verify Razorpay payment:', error.message);
    return res.status(502).json({ error: 'Payment status could not be checked. Please retry verification.' });
  }
}

export async function getPaymentStatus(req, res) {
  const order = orders.get(req.params.orderId);
  if (!order || !isValidCheckoutSession(order, req.get('x-checkout-token'))) {
    return res.status(403).json({ error: 'This payment order could not be verified for this checkout session.' });
  }
  if (order.status === 'paid') {
    return res.json({ status: 'paid', paymentId: order.paymentId, total: order.total, items: order.items });
  }

  try {
    const result = await req.app.locals.razorpay.orders.fetchPayments(order.orderId);
    const payments = result.items || [];
    const capturedPayment = payments.find((payment) =>
      payment.status === 'captured' &&
      payment.amount === order.amount &&
      payment.currency === order.currency &&
      payment.order_id === order.orderId
    );
    if (capturedPayment) {
      markOrderPaid(order, capturedPayment.id);
      return res.json({
        status: 'paid',
        paymentId: capturedPayment.id,
        total: order.total,
        items: order.items
      });
    }
    const paymentStatus = payments.some((payment) => payment.status === 'authorized')
      ? 'pending'
      : payments.some((payment) => payment.status === 'failed') ? 'failed' : 'created';
    order.status = paymentStatus;
    return res.json({ status: paymentStatus });
  } catch (error) {
    console.error('Unable to retrieve Razorpay payment status:', error.message);
    return res.status(502).json({ error: 'Payment status could not be retrieved. Please retry.' });
  }
}

export function handleWebhook(req, res) {
  const signature = req.get('x-razorpay-signature');
  if (!Buffer.isBuffer(req.body) || typeof signature !== 'string') {
    return res.status(400).json({ error: 'Webhook signature is missing.' });
  }

  const expectedSignature = createWebhookSignature(req.body, process.env.RAZORPAY_WEBHOOK_SECRET);
  if (!safeCompareHex(expectedSignature, signature)) {
    return res.status(400).json({ error: 'Webhook signature is invalid.' });
  }

  let event;
  try {
    event = JSON.parse(req.body.toString('utf8'));
  } catch {
    return res.status(400).json({ error: 'Webhook payload is invalid JSON.' });
  }

  const eventId = req.get('x-razorpay-event-id');
  if (eventId && processedWebhookEvents.has(eventId)) return res.status(200).json({ received: true });
  if (eventId) processedWebhookEvents.add(eventId);

  const payment = event.payload?.payment?.entity;
  const gatewayOrder = event.payload?.order?.entity;
  const orderId = payment?.order_id || gatewayOrder?.id;
  const order = typeof orderId === 'string' ? orders.get(orderId) : null;
  if (order && event.event === 'payment.captured' && payment?.status === 'captured' &&
      payment.amount === order.amount && payment.currency === order.currency) {
    markOrderPaid(order, payment.id);
  } else if (order && order.status !== 'paid' &&
      event.event === 'payment.failed' && payment?.order_id === order.orderId) {
    order.status = 'failed';
    order.updatedAt = new Date().toISOString();
  } else if (order && event.event === 'order.paid' && gatewayOrder?.amount_paid === order.amount) {
    order.status = 'paid';
    order.updatedAt = new Date().toISOString();
  }

  return res.status(200).json({ received: true });
}

export function getOrderForTesting(orderId) {
  return orders.get(orderId);
}
