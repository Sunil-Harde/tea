import mongoose from 'mongoose';

const settingSchema = new mongoose.Schema(
  {
    storeName: {
      type: String,
      default: 'Tiranga Tea & Healthy Snacks',
    },
    tagline: {
      type: String,
      default: 'Mountain Fresh Leaves & Wholesome Farm Goodness',
    },
    supportPhone: {
      type: String,
      default: '+91 8390092632, +91 8788061690',
    },
    supportEmail: {
      type: String,
      default: 'care@tirangatea.com',
    },
    whatsappNumber: {
      type: String,
      default: '+918390092632',
    },
    storeAddress: {
      type: String,
      default: 'Near Rankala, Kolhapur, Maharashtra, India',
    },
    deliveryFee: {
      type: Number,
      default: 49,
    },
    freeDeliveryThreshold: {
      type: Number,
      default: 499,
    },
    taxRatePercentage: {
      type: Number,
      default: 5, // 5% GST on tea/food
    },
    bannerNotice: {
      type: String,
      default: '✨ Free Express Delivery on orders above ₹499 | Handcrafted in Kolhapur ✨',
    },
    banners: [
      {
        title: String,
        subtitle: String,
        badge: String,
        image: String,
        buttonText: String,
        buttonLink: String,
        active: Boolean,
      },
    ],
    isSmsEnabled: {
      type: Boolean,
      default: true,
    },
    isWhatsAppEnabled: {
      type: Boolean,
      default: true,
    },
    razorpayEnabled: {
      type: Boolean,
      default: true,
    },
    codEnabled: {
      type: Boolean,
      default: true,
    },
    upiEnabled: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export const Setting = mongoose.model('Setting', settingSchema);
