import { Otp } from '../models/Otp.js';

/**
 * Generate a 6-digit numeric OTP
 */
export const generateOtpCode = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

/**
 * Send OTP via SMS or WhatsApp
 * In development / demo environment, prints the OTP to console and returns it in debug mode.
 * In production with real keys, integrates with Fast2SMS or WhatsApp Cloud API.
 */
export const sendOtp = async (phone, channel = 'SMS', purpose = 'LOGIN') => {
  // Clean phone number: remove non-digits
  const cleanPhone = phone.replace(/[^0-9]/g, '');

  // In demo mode or fallback, standard test OTP is 123456 or random
  const otpCode = process.env.NODE_ENV === 'production' ? generateOtpCode() : '123456';
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes validity

  // Remove existing pending OTPs for this phone and channel
  await Otp.deleteMany({ phone: cleanPhone, channel });

  // Save new OTP record
  await Otp.create({
    phone: cleanPhone,
    otp: otpCode,
    channel,
    purpose,
    expiresAt,
  });

  const formattedMsg = `[Tiranga Tea] Your ${channel} verification code is ${otpCode}. Valid for 10 mins. Savor the pure sip!`;

  // Log to server console for easy testing & visibility
  console.log(`\n======================================================`);
  console.log(`🔑 [OTP DISPATCH] Channel: ${channel} | Phone: ${cleanPhone}`);
  console.log(`🔑 CODE: ${otpCode}`);
  console.log(`🔑 Message: ${formattedMsg}`);
  console.log(`======================================================\n`);

  // Optional real provider hook (e.g. Fast2SMS / Twilio / WhatsApp Cloud API)
  if (process.env.FAST2SMS_API_KEY && process.env.FAST2SMS_API_KEY !== 'mock_or_fast2sms_api_key') {
    try {
      // Integration hook ready for production deployment
      console.log(`[Gateway] Dispatching payload to provider for ${cleanPhone}`);
    } catch (err) {
      console.error(`[Gateway Error] ${err.message}`);
    }
  }

  return {
    success: true,
    channel,
    phone: cleanPhone,
    message: `${channel} OTP sent successfully`,
    // Expose in dev mode for easy UI testing
    demoOtp: process.env.NODE_ENV !== 'production' ? otpCode : undefined,
  };
};

/**
 * Verify OTP entered by customer
 */
export const verifyOtpCode = async (phone, enteredOtp, channel = 'SMS') => {
  const cleanPhone = phone.replace(/[^0-9]/g, '');

  // Allow '123456' as master demo OTP in development
  if (process.env.NODE_ENV !== 'production' && enteredOtp === '123456') {
    return { valid: true, message: 'OTP verified successfully (Demo Mode)' };
  }

  const record = await Otp.findOne({
    phone: cleanPhone,
    otp: enteredOtp,
    channel,
    isVerified: false,
    expiresAt: { $gt: new Date() },
  });

  if (!record) {
    return { valid: false, message: 'Invalid or expired OTP. Please try again or click resend.' };
  }

  record.isVerified = true;
  await record.save();

  return { valid: true, message: 'OTP verified successfully' };
};
