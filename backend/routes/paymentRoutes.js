import { Router } from 'express';
import { createOrder, getPaymentStatus, verifyPayment } from '../controllers/paymentController.js';

const router = Router();

router.post('/orders', createOrder);
router.post('/verify', verifyPayment);
router.get('/orders/:orderId/status', getPaymentStatus);

export default router;
