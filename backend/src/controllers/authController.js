import { User } from '../models/User.js';
import { generateToken } from '../utils/generateToken.js';
import { sendOtp, verifyOtpCode } from '../utils/otpService.js';

/**
 * @desc    Register a new user
 * @route   POST /api/auth/register
 * @access  Public
 */
export const registerUser = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    if (!name || !phone) {
      return res.status(400).json({ success: false, message: 'Name and phone number are required' });
    }

    const cleanPhone = phone.replace(/[^0-9]/g, '');

    const userExists = await User.findOne({ phone: cleanPhone });
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: 'A customer account with this phone number already exists. Please login.',
      });
    }

    if (email) {
      const emailExists = await User.findOne({ email: email.toLowerCase() });
      if (emailExists) {
        return res.status(400).json({ success: false, message: 'Email is already registered' });
      }
    }

    const user = await User.create({
      name,
      email: email ? email.toLowerCase() : undefined,
      phone: cleanPhone,
      password,
    });

    return res.status(201).json({
      success: true,
      message: 'Account created successfully',
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        token: generateToken(user._id),
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Auth user & get token (Password Login)
 * @route   POST /api/auth/login
 * @access  Public
 */
export const loginUser = async (req, res) => {
  try {
    const rawCredential =
      req.body.credential ||
      req.body.username ||
      req.body.email ||
      req.body.phone ||
      req.body.login;
    const password = req.body.password;

    if (!rawCredential || !password) {
      return res.status(400).json({ success: false, message: 'Please provide phone/email/username and password' });
    }

    const cleanCredential = String(rawCredential).trim().toLowerCase();
    const cleanPhone = String(rawCredential).replace(/[^0-9]/g, '');

    const user = await User.findOne({
      $or: [
        { username: cleanCredential },
        { email: cleanCredential },
        ...(cleanCredential === 'admin@tirangatea.in' || cleanCredential === 'admin@tirangatea.com'
          ? [{ email: 'admin@tirangatea.in' }, { email: 'admin@tirangatea.com' }]
          : []),
        ...(cleanPhone.length >= 10 ? [{ phone: cleanPhone }] : []),
      ],
    });

    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials or password' });
    }

    if (user.status && user.status !== 'Active') {
      return res.status(403).json({ success: false, message: 'Account is inactive or suspended. Please contact support.' });
    }

    if (await user.matchPassword(password)) {
      return res.json({
        success: true,
        message: 'Login successful',
        data: {
          _id: user._id,
          name: user.name,
          username: user.username,
          email: user.email,
          phone: user.phone,
          role: user.role,
          status: user.status || 'Active',
          token: generateToken(user._id),
        },
      });
    } else {
      return res.status(401).json({ success: false, message: 'Invalid credentials or password' });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Dedicated Store Owner / Admin Login Endpoint
 * @route   POST /api/auth/admin-login
 * @access  Public (Strict role verification)
 */
export const adminLogin = async (req, res) => {
  try {
    // Flexible input extraction: supports credential, username, email, login, or identifier
    const rawCredential =
      req.body.credential ||
      req.body.username ||
      req.body.email ||
      req.body.login ||
      req.body.identifier;
    const password = req.body.password;

    if (!rawCredential || !password) {
      console.warn('[Admin Auth] Missing credentials in login request');
      return res.status(400).json({
        success: false,
        message: 'Please provide your admin username or email, and password.',
      });
    }

    const cleanCredential = String(rawCredential).trim().toLowerCase();
    const cleanPhone = String(rawCredential).replace(/[^0-9]/g, '');

    // Check by username, email (supports .in and .com), or phone
    const user = await User.findOne({
      $or: [
        { username: cleanCredential },
        { email: cleanCredential },
        ...(cleanCredential === 'admin@tirangatea.in' || cleanCredential === 'admin@tirangatea.com'
          ? [{ email: 'admin@tirangatea.in' }, { email: 'admin@tirangatea.com' }]
          : []),
        ...(cleanPhone.length >= 10 ? [{ phone: cleanPhone }] : []),
      ],
    });

    if (!user) {
      console.warn(`[Admin Auth] User not found for credential: "${cleanCredential}"`);
      return res.status(401).json({
        success: false,
        message: 'Invalid admin username, email, or password.',
      });
    }

    // Role Enforcement: ONLY 'admin' role can authenticate here
    if (user.role !== 'admin') {
      console.warn(`[Admin Auth] Forbidden: user "${cleanCredential}" has role "${user.role}", not "admin"`);
      return res.status(403).json({
        success: false,
        message: 'Access Denied: Only the store owner has authorization to access the Admin Panel.',
      });
    }

    // Status Enforcement: Account must be Active
    if (user.status && user.status !== 'Active') {
      console.warn(`[Admin Auth] Inactive admin account: "${cleanCredential}" status is "${user.status}"`);
      return res.status(403).json({
        success: false,
        message: 'Admin account is inactive. Please contact system administrator.',
      });
    }

    // Password comparison with bcrypt
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      console.warn(`[Admin Auth] Password mismatch for admin user: "${cleanCredential}"`);
      return res.status(401).json({
        success: false,
        message: 'Invalid admin username, email, or password.',
      });
    }

    console.log(`✅ [Admin Auth] Successful login for admin: "${user.username}" (${user.email})`);

    const token = generateToken(user._id);

    return res.status(200).json({
      success: true,
      message: 'Admin authentication successful',
      data: {
        _id: user._id,
        name: user.name,
        username: user.username,
        email: user.email,
        phone: user.phone,
        role: user.role,
        status: user.status || 'Active',
        token,
      },
    });
  } catch (error) {
    console.error('❌ [Admin Auth Error]', error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Request SMS or WhatsApp OTP
 * @route   POST /api/auth/request-otp
 * @access  Public
 */
export const requestOtp = async (req, res) => {
  try {
    const { phone, channel = 'SMS', purpose = 'LOGIN' } = req.body;

    if (!phone) {
      return res.status(400).json({ success: false, message: 'Phone number is required' });
    }

    const result = await sendOtp(phone, channel.toUpperCase(), purpose);
    return res.json({
      success: true,
      message: `${channel.toUpperCase()} OTP sent to ${phone}`,
      data: result,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Verify OTP and Login/Register
 * @route   POST /api/auth/verify-otp
 * @access  Public
 */
export const verifyOtpLogin = async (req, res) => {
  try {
    const { phone, otp, channel = 'SMS', name } = req.body;

    if (!phone || !otp) {
      return res.status(400).json({ success: false, message: 'Phone and OTP are required' });
    }

    const verification = await verifyOtpCode(phone, otp, channel.toUpperCase());
    if (!verification.valid) {
      return res.status(400).json({ success: false, message: verification.message });
    }

    const cleanPhone = phone.replace(/[^0-9]/g, '');
    let user = await User.findOne({ phone: cleanPhone });

    // Auto-create account if user does not exist yet
    if (!user) {
      user = await User.create({
        name: name || `Tiranga Patron ${cleanPhone.slice(-4)}`,
        phone: cleanPhone,
        isPhoneVerified: true,
      });
    } else {
      user.isPhoneVerified = true;
      await user.save();
    }

    return res.json({
      success: true,
      message: 'OTP verified successfully. Logged in.',
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        token: generateToken(user._id),
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Get user profile
 * @route   GET /api/auth/profile
 * @access  Private
 */
export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('wishlist');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    return res.json({
      success: true,
      data: user,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Update user profile
 * @route   PUT /api/auth/profile
 * @access  Private
 */
export const updateUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    user.name = req.body.name || user.name;
    if (req.body.email) user.email = req.body.email.toLowerCase();
    if (req.body.password) user.password = req.body.password;
    if (req.body.avatar) user.avatar = req.body.avatar;

    const updatedUser = await user.save();

    return res.json({
      success: true,
      message: 'Profile updated successfully',
      data: {
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        phone: updatedUser.phone,
        role: updatedUser.role,
        avatar: updatedUser.avatar,
        token: generateToken(updatedUser._id),
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Add address to user account
 * @route   POST /api/auth/addresses
 * @access  Private
 */
export const addAddress = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    const newAddress = {
      name: req.body.name || user.name,
      phone: req.body.phone || user.phone,
      street: req.body.street,
      landmark: req.body.landmark || '',
      city: req.body.city,
      state: req.body.state,
      pincode: req.body.pincode,
      isDefault: req.body.isDefault || user.addresses.length === 0,
    };

    if (newAddress.isDefault) {
      user.addresses.forEach((addr) => (addr.isDefault = false));
    }

    user.addresses.push(newAddress);
    await user.save();

    return res.json({
      success: true,
      message: 'Address added successfully',
      data: user.addresses,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Delete address
 * @route   DELETE /api/auth/addresses/:id
 * @access  Private
 */
export const deleteAddress = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    user.addresses = user.addresses.filter((addr) => addr._id.toString() !== req.params.id);
    await user.save();

    return res.json({
      success: true,
      message: 'Address removed',
      data: user.addresses,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Toggle wishlist item
 * @route   POST /api/auth/wishlist/toggle
 * @access  Private
 */
export const toggleWishlist = async (req, res) => {
  try {
    const { productId } = req.body;
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    const index = user.wishlist.indexOf(productId);
    if (index > -1) {
      user.wishlist.splice(index, 1);
    } else {
      user.wishlist.push(productId);
    }

    await user.save();
    const updatedUser = await User.findById(req.user._id).populate('wishlist');

    return res.json({
      success: true,
      message: index > -1 ? 'Removed from wishlist' : 'Added to wishlist',
      data: updatedUser.wishlist,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
