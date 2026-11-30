import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema(
  {
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order',
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    amount: {
      type: Number,
      required: true,
    },
    paymentMethod: {
      type: String,
      enum: ['Razorpay', 'UPI', 'GPay', 'PhonePe', 'Paytm', 'COD'],
      required: true,
    },
    status: {
      type: String,
      enum: ['PENDING', 'COMPLETED', 'FAILED', 'REFUNDED'],
      default: 'PENDING',
    },
    transactionId: String,
    razorpayOrderId: String,
    razorpayPaymentId: String,
    upiTxnId: String,
    receiptUrl: String,
  },
  { timestamps: true }
);

export const Payment = mongoose.model('Payment', paymentSchema);
