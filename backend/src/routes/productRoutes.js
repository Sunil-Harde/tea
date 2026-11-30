import express from 'express';
import {
  getProducts,
  getProductBySlug,
  getBestSellers,
  getComboOffers,
  createProductReview,
} from '../controllers/productController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getProducts);
router.get('/best-sellers', getBestSellers);
router.get('/combos', getComboOffers);
router.get('/slug/:slug', getProductBySlug);
router.post('/:id/reviews', protect, createProductReview);

export default router;
