import express from 'express';
import {
  getAdminOverview,
  getAllOrders,
  updateOrderStatus,
  getPendingPayments,
  exportOrdersCsv,
  createProduct,
  updateProduct,
  deleteProduct,
  createCategory,
  updateCategory,
  deleteCategory,
  getAllCustomers,
} from '../controllers/adminController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';
import { adminLogin } from '../controllers/authController.js';

const router = express.Router();

// Public Admin Login endpoint (POST /api/admin/login)
router.post('/login', adminLogin);

// Protect all following admin management routes
router.use(protect, adminOnly);

// Overview metrics & analytics
router.get('/overview', getAdminOverview);

// Orders management
router.get('/orders', getAllOrders);
router.put('/orders/:id/status', updateOrderStatus);
router.get('/pending-payments', getPendingPayments);
router.get('/export-orders', exportOrdersCsv);

// Products management
router.post('/products', createProduct);
router.put('/products/:id', updateProduct);
router.delete('/products/:id', deleteProduct);

// Categories management
router.post('/categories', createCategory);
router.put('/categories/:id', updateCategory);
router.delete('/categories/:id', deleteCategory);

// Customers management
router.get('/customers', getAllCustomers);

export default router;
