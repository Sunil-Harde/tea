import express from 'express';
import {
  createRazorpayOrder,
  verifyRazorpayPayment,
  processUpiPayment,
} from '../controllers/paymentController.js';

const router = express.Router();

router.post('/razorpay/create-order', createRazorpayOrder);
router.post('/razorpay/verify', verifyRazorpayPayment);
router.post('/upi/submit', processUpiPayment);

export default router;
