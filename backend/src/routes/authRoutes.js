import express from 'express';
import {
  registerUser,
  loginUser,
  adminLogin,
  requestOtp,
  verifyOtpLogin,
  getUserProfile,
  updateUserProfile,
  addAddress,
  deleteAddress,
  toggleWishlist,
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/admin-login', adminLogin);
router.post('/request-otp', requestOtp);
router.post('/verify-otp', verifyOtpLogin);

// Customer protected routes
router.route('/profile').get(protect, getUserProfile).put(protect, updateUserProfile);
router.route('/addresses').post(protect, addAddress);
router.route('/addresses/:id').delete(protect, deleteAddress);
router.route('/wishlist/toggle').post(protect, toggleWishlist);

export default router;
