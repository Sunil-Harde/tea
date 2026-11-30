import express from 'express';
import {
  createOrder,
  getOrderById,
  trackOrderByOrderId,
  getMyOrders,
  getOrderWhatsAppLink,
  cancelOrder,
  sendPaymentReminder,
} from '../controllers/orderController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', createOrder); // Supports guest and logged in orders
router.post('/track', trackOrderByOrderId);
router.get('/myorders', protect, getMyOrders);
router.get('/:id', getOrderById);
router.get('/:id/whatsapp-link', getOrderWhatsAppLink);
router.put('/:id/cancel', cancelOrder);
router.post('/:id/payment-reminder', sendPaymentReminder);

export default router;
