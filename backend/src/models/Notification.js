import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: {
      type: String,
      enum: ['ORDER', 'STATUS_UPDATE', 'PROMO', 'SYSTEM'],
      default: 'ORDER',
    },
    isRead: { type: Boolean, default: false },
    link: String,
  },
  { timestamps: true }
);

export const Notification = mongoose.model('Notification', notificationSchema);
