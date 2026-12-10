import 'dotenv/config';
import { pathToFileURL } from 'node:url';
import cors from 'cors';
import express from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import Razorpay from 'razorpay';
import paymentRoutes from './routes/paymentRoutes.js';
import { handleWebhook } from './controllers/paymentController.js';

export function createApp({ razorpay, razorpayKeyId, allowedOrigins } = {}) {
  const app = express();
  const origins = allowedOrigins || (process.env.CORS_ORIGINS || 'http://localhost:5173,http://127.0.0.1:5173')
    .split(',').map((origin) => origin.trim()).filter(Boolean);

  app.disable('x-powered-by');
  app.use(helmet());
  app.use(cors({
    origin(origin, callback) {
      if (!origin || origins.includes(origin)) return callback(null, true);
      return callback(new Error('This website origin is not allowed to use the payment API.'));
    }
  }));
  app.use('/api/payments', rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: 'draft-7',
    legacyHeaders: false
  }));
  app.locals.razorpay = razorpay;
  app.locals.razorpayKeyId = razorpayKeyId;

  app.post('/api/payments/webhook', express.raw({ type: 'application/json', limit: '1mb' }), handleWebhook);
  app.use(express.json({ limit: '32kb' }));
  app.use('/api/payments', paymentRoutes);
  app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

  app.use((error, _req, res, _next) => {
    if (error.message.includes('origin is not allowed')) {
      return res.status(403).json({ error: error.message });
    }
    if (error instanceof SyntaxError && 'body' in error) {
      return res.status(400).json({ error: 'Request body must contain valid JSON.' });
    }
    console.error('Payment API request failed:', error.message);
    return res.status(500).json({ error: 'The payment service encountered an unexpected error.' });
  });
  return app;
}

function startServer() {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!keyId || !keySecret || !webhookSecret) {
    throw new Error('Set RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, and RAZORPAY_WEBHOOK_SECRET in backend/.env.');
  }
  if (process.env.RAZORPAY_TEST_MODE !== 'false' && !keyId.startsWith('rzp_test_')) {
    throw new Error('Test mode is enabled. Use a Razorpay Test Mode Key ID beginning with rzp_test_.');
  }

  const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
  const app = createApp({ razorpay, razorpayKeyId: keyId });
  const port = Number(process.env.PORT) || 3001;
  const server = app.listen(port, () => {
    console.log(`Arpin Vibe payment API listening on http://localhost:${port}`);
    console.log(`Razorpay mode: ${process.env.RAZORPAY_TEST_MODE === 'false' ? 'live' : 'test'}`);
  });

  const shutdown = () => server.close(() => process.exit(0));
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  startServer();
}

