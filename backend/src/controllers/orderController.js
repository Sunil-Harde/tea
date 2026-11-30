import { Order } from '../models/Order.js';
import { Product } from '../models/Product.js';
import { Setting } from '../models/Setting.js';
import {
  buildWhatsAppOrderLink,
  buildOwnerNewOrderAlertWhatsAppLink,
  buildCustomerStatusUpdateWhatsAppLink,
  buildPaymentReminderWhatsAppLink,
  calculateNextReminderDate,
} from '../utils/whatsappHelper.js';

/**
 * Generate human readable Order ID (e.g. TRG-98421)
 */
const generateOrderId = () => {
  const timestamp = Date.now().toString().slice(-4);
  const random = Math.floor(1000 + Math.random() * 9000);
  return `TRG-${timestamp}${random}`;
};

/**
 * @desc    Create new order (supports guest and logged-in users)
 * @route   POST /api/orders
 * @access  Public / Private
 */
export const createOrder = async (req, res) => {
  try {
    const {
      orderItems,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      shippingPrice,
      discountAmount,
      totalPrice,
      guestInfo,
      deliveryInstructions,
      googleMapsUrl,
    } = req.body;

    if (!orderItems || orderItems.length === 0) {
      return res.status(400).json({ success: false, message: 'No items in order' });
    }

    if (!shippingAddress || !shippingAddress.fullName || !shippingAddress.phone || !shippingAddress.street) {
      return res.status(400).json({ success: false, message: 'Complete shipping address is required' });
    }

    const orderId = generateOrderId();
    const finalTotal = Number(totalPrice) || 0;
    const isCod = paymentMethod === 'COD';

    // Auto-generate Google Maps link if not provided
    const addressQuery = encodeURIComponent(
      `${shippingAddress.street}, ${shippingAddress.landmark || ''}, ${shippingAddress.city}, ${shippingAddress.pincode}`
    );
    const resolvedGmaps = googleMapsUrl || `https://www.google.com/maps/search/?api=1&query=${addressQuery}`;

    // Payment state calculation
    const paymentStatus = isCod ? 'COD_Pending' : 'Pending';
    const remainingBalance = isCod ? finalTotal : 0;
    const nextReminder = isCod ? calculateNextReminderDate(new Date(), 0) : undefined;

    const order = new Order({
      orderId,
      user: req.user ? req.user._id : undefined,
      guestInfo: !req.user ? guestInfo : undefined,
      orderItems,
      shippingAddress,
      paymentMethod: paymentMethod || 'COD',
      paymentStatus,
      paidAmount: isCod ? 0 : 0,
      remainingBalance,
      nextReminderDate: nextReminder,
      itemsPrice: Number(itemsPrice) || 0,
      shippingPrice: Number(shippingPrice) || 0,
      discountAmount: Number(discountAmount) || 0,
      totalPrice: finalTotal,
      deliveryInstructions: deliveryInstructions || '',
      googleMapsUrl: resolvedGmaps,
      orderStatus: 'Confirmed',
      isPaid: false,
      statusTimeline: [
        {
          status: 'Confirmed',
          comment: 'Order placed and confirmed. Atelier scheduled for fresh preparation.',
          timestamp: new Date(),
        },
      ],
    });

    const createdOrder = await order.save();

    // Inventory reduction & low-stock check
    for (const item of orderItems) {
      if (item.product) {
        await Product.findByIdAndUpdate(item.product, {
          $inc: { stock: -item.quantity },
        });
      }
    }

    // Retrieve settings for store WhatsApp number
    const settings = await Setting.findOne();
    const storePhone = settings?.whatsappNumber || '+918390092632';

    // Instant notification links
    const ownerWhatsAppAlertUrl = buildOwnerNewOrderAlertWhatsAppLink(createdOrder, storePhone);
    const customerWhatsAppUrl = buildCustomerStatusUpdateWhatsAppLink(
      createdOrder,
      'Order Placed',
      shippingAddress.phone
    );
    const legacyWhatsAppLink = buildWhatsAppOrderLink(createdOrder, storePhone);

    return res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      data: createdOrder,
      ownerWhatsAppAlertUrl,
      customerWhatsAppUrl,
      whatsappRedirectUrl: legacyWhatsAppLink,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Get order by ID or orderId
 * @route   GET /api/orders/:id
 * @access  Public (with phone verification) or Private
 */
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findOne({
      $or: [{ _id: req.params.id.match(/^[0-9a-fA-F]{24}$/) ? req.params.id : null }, { orderId: req.params.id }],
    }).populate('user', 'name email phone');

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    const settings = await Setting.findOne();
    const storePhone = settings?.whatsappNumber || '+918390092632';

    const ownerWhatsAppAlertUrl = buildOwnerNewOrderAlertWhatsAppLink(order, storePhone);
    const customerWhatsAppUrl = buildCustomerStatusUpdateWhatsAppLink(
      order,
      order.orderStatus,
      order.shippingAddress?.phone
    );

    return res.json({
      success: true,
      data: order,
      ownerWhatsAppAlertUrl,
      customerWhatsAppUrl,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Cancel Order (Customer or Admin) - Only before dispatch
 * @route   PUT /api/orders/:id/cancel
 * @access  Public / Private
 */
export const cancelOrder = async (req, res) => {
  try {
    const { reason } = req.body;
    const order = await Order.findOne({
      $or: [{ _id: req.params.id.match(/^[0-9a-fA-F]{24}$/) ? req.params.id : null }, { orderId: req.params.id }],
    });

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Check cancellation eligibility
    const nonCancellableStatuses = ['Shipped', 'Out for Delivery', 'Delivered', 'Cancelled'];
    if (nonCancellableStatuses.includes(order.orderStatus)) {
      return res.status(400).json({
        success: false,
        message: `Order cannot be cancelled because it is already ${order.orderStatus}.`,
      });
    }

    order.orderStatus = 'Cancelled';
    order.cancellationReason = reason || 'Cancelled by customer';
    order.cancelledAt = new Date();
    order.statusTimeline.push({
      status: 'Cancelled',
      comment: `Order cancelled. Reason: ${order.cancellationReason}`,
      timestamp: new Date(),
    });

    // Restock inventory
    for (const item of order.orderItems) {
      if (item.product) {
        await Product.findByIdAndUpdate(item.product, {
          $inc: { stock: item.quantity },
        });
      }
    }

    const updatedOrder = await order.save();

    // Cancellation WhatsApp link
    const customerWhatsAppUrl = buildCustomerStatusUpdateWhatsAppLink(
      updatedOrder,
      'Cancelled',
      updatedOrder.shippingAddress?.phone
    );

    return res.json({
      success: true,
      message: 'Order cancelled successfully and inventory restored',
      data: updatedOrder,
      customerWhatsAppUrl,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Track order by orderId and optional phone
 * @route   POST /api/orders/track
 * @access  Public
 */
export const trackOrderByOrderId = async (req, res) => {
  try {
    const { orderId, phone } = req.body;

    if (!orderId) {
      return res.status(400).json({ success: false, message: 'Please provide Order ID' });
    }

    const cleanOrderId = orderId.trim().toUpperCase();
    const query = { orderId: cleanOrderId };

    if (phone) {
      const cleanPhone = phone.replace(/[^0-9]/g, '');
      query['shippingAddress.phone'] = { $regex: cleanPhone };
    }

    const order = await Order.findOne(query);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'No order found with the provided details. Please check your Order ID.',
      });
    }

    const canCancel = !['Shipped', 'Out for Delivery', 'Delivered', 'Cancelled'].includes(order.orderStatus);

    return res.json({
      success: true,
      data: {
        _id: order._id,
        orderId: order.orderId,
        orderStatus: order.orderStatus,
        statusTimeline: order.statusTimeline,
        trackingNumber: order.trackingNumber,
        courierName: order.courierName,
        estimatedDelivery: order.estimatedDelivery,
        createdAt: order.createdAt,
        totalPrice: order.totalPrice,
        itemsPrice: order.itemsPrice,
        shippingPrice: order.shippingPrice,
        paymentMethod: order.paymentMethod,
        paymentStatus: order.paymentStatus,
        remainingBalance: order.remainingBalance,
        isPaid: order.isPaid,
        orderItems: order.orderItems,
        shippingAddress: order.shippingAddress,
        deliveryInstructions: order.deliveryInstructions,
        googleMapsUrl: order.googleMapsUrl,
        canCancel,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Get logged in user orders
 * @route   GET /api/orders/myorders
 * @access  Private
 */
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    return res.json({ success: true, count: orders.length, data: orders });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Send Payment Reminder for an order (manual or scheduled)
 * @route   POST /api/orders/:id/payment-reminder
 * @access  Public / Admin
 */
export const sendPaymentReminder = async (req, res) => {
  try {
    const order = await Order.findOne({
      $or: [{ _id: req.params.id.match(/^[0-9a-fA-F]{24}$/) ? req.params.id : null }, { orderId: req.params.id }],
    });

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    if (order.isPaid) {
      return res.status(400).json({ success: false, message: 'Order is already marked as Paid' });
    }

    const reminderIndex = order.paymentReminders ? order.paymentReminders.length : 0;
    const reminderType = reminderIndex === 0 ? 'Day-1' : reminderIndex === 1 ? 'Day-3' : reminderIndex === 2 ? 'Day-7' : 'Weekly';

    const reminderLink = buildPaymentReminderWhatsAppLink(
      order,
      order.shippingAddress?.phone,
      reminderIndex + 1
    );

    order.paymentReminders.push({
      reminderType,
      sentAt: new Date(),
      channel: 'WhatsApp',
      status: 'Sent',
      notes: req.body.notes || 'Automated payment reminder generated',
    });

    order.lastReminderSentAt = new Date();
    order.nextReminderDate = calculateNextReminderDate(new Date(), reminderIndex + 1);

    await order.save();

    return res.json({
      success: true,
      message: 'Payment reminder recorded successfully',
      reminderType,
      whatsappReminderUrl: reminderLink,
      nextReminderDate: order.nextReminderDate,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Get WhatsApp order link for order
 * @route   GET /api/orders/:id/whatsapp-link
 * @access  Public
 */
export const getOrderWhatsAppLink = async (req, res) => {
  try {
    const order = await Order.findOne({
      $or: [{ _id: req.params.id.match(/^[0-9a-fA-F]{24}$/) ? req.params.id : null }, { orderId: req.params.id }],
    });

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    const settings = await Setting.findOne();
    const link = buildWhatsAppOrderLink(order, settings?.whatsappNumber || '+918390092632');

    return res.json({ success: true, whatsappUrl: link });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
