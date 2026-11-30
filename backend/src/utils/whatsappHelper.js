/**
 * WhatsApp Helper Utilities for Tiranga Tea & Healthy Snacks
 * Generates structured, high-conversion WhatsApp direct messages and alert links
 * for Customers and the Store Owner.
 */

const DEFAULT_STORE_PHONE = '918390092632';

const cleanPhoneNumber = (phone) => {
  if (!phone) return DEFAULT_STORE_PHONE;
  let digits = phone.replace(/[^0-9]/g, '');
  if (digits.length === 10) {
    digits = '91' + digits;
  }
  return digits;
};

/**
 * 1. OWNER NOTIFICATION: Instant Alert when a New Order is Placed
 * Contains: Customer Name, Phone, Address, Products, Qty, Total Amount, Payment Status,
 * Delivery Instructions, and Google Maps Location Link.
 */
export const buildOwnerNewOrderAlertWhatsAppLink = (order, ownerPhone = DEFAULT_STORE_PHONE) => {
  const cleanOwner = cleanPhoneNumber(ownerPhone);
  const shipping = order.shippingAddress || {};
  const items = order.orderItems || [];

  const itemsList = items
    .map(
      (item, i) =>
        `   ${i + 1}. *${item.name}* (${item.weight || '100 ml'}) x ${item.quantity} = ₹${item.price * item.quantity}`
    )
    .join('\n');

  const fullAddress = `${shipping.street || ''}, ${shipping.landmark ? `(Near: ${shipping.landmark}), ` : ''}${shipping.city || 'Kolhapur'}, ${shipping.state || 'Maharashtra'} - ${shipping.pincode || ''}`;
  const gmapsQuery = encodeURIComponent(`${shipping.street || ''}, ${shipping.landmark || ''}, ${shipping.city || 'Kolhapur'}, ${shipping.pincode || ''}`);
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${gmapsQuery}`;

  const isPrepaid = order.isPaid;
  const paymentBadge = isPrepaid ? '✅ PAID ONLINE (Prepaid)' : '⚠️ COD / PENDING COLLECTION';

  const text = `🚨 *NEW ORDER RECEIVED - TIRANGA TEA & SNACKS* 🚨
━━━━━━━━━━━━━━━━━━━━━━━
📋 *Order ID:* #${order.orderId}
📅 *Date:* ${new Date(order.createdAt || Date.now()).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}

👤 *CUSTOMER DETAILS:*
• Name: *${shipping.fullName || order.guestInfo?.name || 'Customer'}*
• Phone: *+${cleanPhoneNumber(shipping.phone || order.guestInfo?.phone)}*
• Alternate: ${order.guestInfo?.email ? order.guestInfo.email : 'N/A'}

📍 *DELIVERY ADDRESS:*
${fullAddress}
🗺️ *Google Maps:* ${mapsLink}

📦 *ITEMS ORDERED:*
${itemsList}

━━━━━━━━━━━━━━━━━━━━━━━
💰 *Items Total:* ₹${order.itemsPrice || 0}
🚚 *Delivery Fee:* ₹${order.shippingPrice === 0 ? 'FREE' : order.shippingPrice}
🏷️ *Total Amount:* *₹${order.totalPrice || 0}*
💳 *Payment Mode:* ${order.paymentMethod || 'COD'}
📊 *Payment Status:* *${paymentBadge}*
📝 *Delivery Notes:* ${order.deliveryInstructions || order.notes || 'Leave at door / Ring bell'}

⚡ *Action Required:* Please verify stock and mark order as *Preparing* in Admin Panel.`;

  return `https://wa.me/${cleanOwner}?text=${encodeURIComponent(text)}`;
};

/**
 * 2. CUSTOMER NOTIFICATIONS: Automatic Milestone Updates
 * Supports: Order Placed, Confirmed, Preparing, Packed, Out For Delivery, Delivered, Cancelled, Payment Received, Refund Completed
 */
export const buildCustomerStatusUpdateWhatsAppLink = (order, milestone, customerPhone) => {
  const phone = cleanPhoneNumber(customerPhone || order.shippingAddress?.phone || order.guestInfo?.phone);
  const name = order.shippingAddress?.fullName || order.guestInfo?.name || 'Valued Patron';
  const orderId = order.orderId;

  let message = '';

  switch (milestone) {
    case 'Confirmed':
    case 'Order Placed':
      message = `🍃 *Namaste ${name}!* 
Thank you for choosing *Tiranga Tea & Healthy Snacks*! ✨

Your order *#${orderId}* has been *CONFIRMED*.
Our Kolhapur atelier is carefully selecting fresh, mountain-grown whole leaf teas and wholesome snacks for you.

📦 *Order Total:* ₹${order.totalPrice} (${order.paymentMethod})
🚚 *Estimated Delivery:* ${order.estimatedDelivery || '1 - 3 Business Days'}

Track live status here:
https://tirangatea.com/track-order?id=${orderId}

Have questions? Reply directly to this WhatsApp message! ☕`;
      break;

    case 'Preparing':
    case 'Processing':
      message = `🌱 *Order Update: Preparing Fresh Goodness*

Hello ${name},
Great news! Your tea blend and fresh snacks for order *#${orderId}* are now being freshly measured and sealed in our climate-controlled gold foil tins at Rankala, Kolhapur.

We will notify you the moment your package is packed and dispatched!`;
      break;

    case 'Packed':
      message = `📦 *Order #${orderId} is Packed & Ready!*

Hello ${name},
Your order has been safely sealed with tamper-evident freshness packaging. It is currently placed in the dispatch bay for handover to our express delivery partner.`;
      break;

    case 'Out for Delivery':
    case 'Shipped':
      message = `🚚 *Out for Delivery - Tiranga Tea & Snacks*

Hello ${name}!
Your order *#${orderId}* is *OUT FOR DELIVERY*!
Courier: *${order.courierName || 'BlueDart Express'}*
${order.trackingNumber ? `AWB Tracking No: *${order.trackingNumber}*` : ''}

${order.paymentMethod === 'COD' && !order.isPaid ? `💵 *Amount to be Paid at Doorstep:* ₹${order.totalPrice} (Cash or UPI Scan)` : '✅ *Payment:* Fully Paid'}

Our delivery executive will arrive shortly. Please keep your phone reachable!`;
      break;

    case 'Delivered':
      message = `🎉 *Delivered! Enjoy Your Pure Cup of Wellness*

Namaste ${name},
Your order *#${orderId}* has been successfully delivered. 🍃

We hope you cherish the rich aroma and pure mountain freshness. Please brew at 80°C for 2-3 minutes for the perfect cup.

⭐ We would love your feedback:
https://tirangatea.com/product/${order.orderItems?.[0]?.slug || ''}#reviews

Thank you for being part of the Tiranga family! 🍵`;
      break;

    case 'Cancelled':
      message = `❌ *Order Cancellation Notice - #${orderId}*

Hello ${name},
Your order *#${orderId}* has been cancelled${order.cancellationReason ? ` (${order.cancellationReason})` : ''}.
${order.isPaid ? 'If you made an online payment, a full refund of ₹' + order.totalPrice + ' has been initiated and will reflect in your account within 3-5 business days.' : ''}

If you need any assistance, please feel free to message us here anytime.`;
      break;

    case 'PaymentReceived':
      message = `💳 *Payment Confirmation - Tiranga Tea*

Hello ${name},
We have received your payment of *₹${order.totalPrice}* for order *#${orderId}*.
Payment Mode: *${order.paymentMethod}*
Status: *PAID & VERIFIED* ✅

Thank you! Your order is being prioritized for express delivery.`;
      break;

    case 'RefundCompleted':
      message = `💸 *Refund Processed Successfully*

Hello ${name},
Your refund of *₹${order.totalPrice}* for order *#${orderId}* has been processed via Razorpay/UPI. 
Please allow 2-4 business days for your bank to credit the amount.`;
      break;

    default:
      message = `🍃 *Update on your Tiranga Tea Order #${orderId}*

Hello ${name},
Status: *${milestone}*
Estimated Delivery: ${order.estimatedDelivery || 'In Progress'}

Track order: https://tirangatea.com/track-order?id=${orderId}`;
  }

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
};

/**
 * 3. PAYMENT REMINDER SYSTEM: Automated Gentle Reminders for COD / Pending Balance
 * Schedule: After 1 day, 3 days, 7 days, Weekly until paid.
 */
export const buildPaymentReminderWhatsAppLink = (order, customerPhone, reminderDay = 1) => {
  const phone = cleanPhoneNumber(customerPhone || order.shippingAddress?.phone || order.guestInfo?.phone);
  const name = order.shippingAddress?.fullName || order.guestInfo?.name || 'Valued Customer';
  const remainingAmount = order.remainingBalance > 0 ? order.remainingBalance : order.totalPrice;

  const text = `🔔 *Payment Reminder - Tiranga Tea & Healthy Snacks*

Hello ${name},
This is a gentle reminder regarding your order *#${order.orderId}*.

💰 *Pending Balance:* *₹${remainingAmount}*
📦 *Order Status:* ${order.orderStatus}

You can clear your payment conveniently using any UPI app:
👉 *UPI ID:* \`8390092632@okbizaxis\` (or scan QR upon delivery)

If you have already paid this amount to our delivery executive, please reply with a screenshot so we can update your order status to *PAID* immediately.

Thank you for your support! 🍃`;

  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
};

/**
 * 4. General customer order link (backwards compatibility)
 */
export const buildWhatsAppOrderLink = (order, businessPhone = DEFAULT_STORE_PHONE) => {
  const cleanPhone = cleanPhoneNumber(businessPhone);
  const shipping = order.shippingAddress || {};
  const items = order.orderItems || [];

  const itemsSummary = items
    .map(
      (item, idx) =>
        `${idx + 1}. *${item.name}* (${item.weight || '100 ml'}) x ${item.quantity} = ₹${item.price * item.quantity}`
    )
    .join('\n');

  const addressText = `${shipping.fullName || 'Customer'}, ${shipping.street || ''}, ${shipping.city || ''}, ${shipping.state || ''} - ${shipping.pincode || ''} (Ph: ${shipping.phone || ''})`;

  const text = `🍃 *NEW ORDER - TIRANGA TEA & HEALTHY SNACKS* 🍃
----------------------------------------
*Order ID:* #${order.orderId}
*Date:* ${new Date(order.createdAt || Date.now()).toLocaleDateString('en-IN')}

📦 *ITEMS ORDERED:*
${itemsSummary}

----------------------------------------
*Items Total:* ₹${order.itemsPrice || 0}
*Delivery:* ₹${order.shippingPrice || 0}
💰 *TOTAL AMOUNT:* ₹${order.totalPrice || 0}
💳 *Payment Mode:* ${order.paymentMethod || 'COD'} (${order.isPaid ? 'PAID' : 'PENDING'})

📍 *DELIVERY ADDRESS:*
${addressText}

Thank you for choosing Tiranga Tea! Please confirm my order dispatch. ✨`;

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
};

/**
 * 5. Builds custom product inquiry WhatsApp link
 */
export const buildWhatsAppProductInquiryLink = (product, businessPhone = DEFAULT_STORE_PHONE) => {
  const cleanPhone = cleanPhoneNumber(businessPhone);
  const text = `Hello *Tiranga Tea Team*! 🍃\nI am interested in buying: *${product.name}* (Price: ₹${product.discountPrice || product.price}). Could you please share more details or help me place an order?`;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
};

/**
 * 6. Reminder Schedule Calculator
 */
export const calculateNextReminderDate = (lastReminderDate = new Date(), reminderCount = 0) => {
  const next = new Date(lastReminderDate);
  if (reminderCount === 0) {
    next.setDate(next.getDate() + 1); // After 1 day
  } else if (reminderCount === 1) {
    next.setDate(next.getDate() + 2); // After 3 days total
  } else if (reminderCount === 2) {
    next.setDate(next.getDate() + 4); // After 7 days total
  } else {
    next.setDate(next.getDate() + 7); // Weekly thereafter
  }
  return next;
};
