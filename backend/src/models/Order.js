import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
  },
  name: { type: String, required: true },
  slug: { type: String, required: true },
  image: { type: String, required: true },
  weight: { type: String, default: '100 ml' },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true, min: 1 },
});

const statusTimelineSchema = new mongoose.Schema({
  status: { type: String, required: true },
  comment: { type: String, default: '' },
  timestamp: { type: Date, default: Date.now },
});

const orderSchema = new mongoose.Schema(
  {
    orderId: {
      type: String,
      required: true,
      unique: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: false, // Allows guest orders if needed
    },
    guestInfo: {
      name: String,
      phone: String,
      email: String,
    },
    orderItems: [orderItemSchema],
    shippingAddress: {
      fullName: { type: String, required: true },
      phone: { type: String, required: true },
      street: { type: String, required: true },
      landmark: { type: String, default: '' },
      city: { type: String, required: true },
      state: { type: String, required: true },
      pincode: { type: String, required: true },
    },
    paymentMethod: {
      type: String,
      required: true,
      enum: ['Razorpay', 'UPI', 'GPay', 'PhonePe', 'Paytm', 'COD'],
      default: 'COD',
    },
    paymentResult: {
      id: String,
      status: String,
      update_time: String,
      email_address: String,
      upi_txn_id: String,
      razorpay_order_id: String,
      razorpay_payment_id: String,
      razorpay_signature: String,
    },
    itemsPrice: {
      type: Number,
      required: true,
      default: 0.0,
    },
    shippingPrice: {
      type: Number,
      required: true,
      default: 0.0,
    },
    discountAmount: {
      type: Number,
      required: true,
      default: 0.0,
    },
    totalPrice: {
      type: Number,
      required: true,
      default: 0.0,
    },
    orderStatus: {
      type: String,
      enum: [
        'Pending',
        'Confirmed',
        'Processing',
        'Packed',
        'Shipped',
        'Out for Delivery',
        'Delivered',
        'Cancelled',
      ],
      default: 'Pending',
    },
    statusTimeline: [statusTimelineSchema],
    isPaid: {
      type: Boolean,
      required: true,
      default: false,
    },
    paidAt: {
      type: Date,
    },
    paymentStatus: {
      type: String,
      enum: ['Paid', 'Pending', 'COD_Pending', 'Partial', 'Failed', 'Refunded'],
      default: 'COD_Pending',
    },
    paidAmount: {
      type: Number,
      default: 0.0,
    },
    remainingBalance: {
      type: Number,
      default: 0.0,
    },
    deliveryInstructions: {
      type: String,
      default: '',
    },
    googleMapsUrl: {
      type: String,
      default: '',
    },
    cancellationReason: {
      type: String,
      default: '',
    },
    cancelledAt: {
      type: Date,
    },
    paymentReminders: [
      {
        reminderType: { type: String, default: 'Manual' },
        sentAt: { type: Date, default: Date.now },
        channel: { type: String, default: 'WhatsApp' },
        status: { type: String, default: 'Sent' },
        notes: { type: String, default: '' },
      },
    ],
    lastReminderSentAt: {
      type: Date,
    },
    nextReminderDate: {
      type: Date,
    },
    isDelivered: {
      type: Boolean,
      required: true,
      default: false,
    },
    deliveredAt: {
      type: Date,
    },
    trackingNumber: {
      type: String,
      default: '',
    },
    courierName: {
      type: String,
      default: 'Express Health Logistics',
    },
    estimatedDelivery: {
      type: String,
      default: '2 - 4 Business Days',
    },
    whatsappNotificationSent: {
      type: Boolean,
      default: false,
    },
    notes: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

export const Order = mongoose.model('Order', orderSchema);
