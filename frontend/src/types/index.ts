export interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  icon?: string;
  isActive: boolean;
  displayOrder?: number;
}

export interface WeightOption {
  weight: string;
  price: number;
  discountPrice: number;
  stock: number;
}

export interface BrewingGuide {
  temperature: string;
  brewTime: string;
  servings: string;
  instructions: string;
}

export interface NutritionInfo {
  calories: string;
  caffeine: string;
  antioxidants: string;
}

export interface Review {
  _id?: string;
  user?: string;
  name: string;
  rating: number;
  comment: string;
  createdAt?: string;
}

export interface Product {
  _id: string;
  name: string;
  slug: string;
  category: Category | string;
  shortDescription: string;
  description: string;
  image?: string;
  images: string[];
  gallery?: string[];
  price: number;
  discountPrice: number;
  weightOptions: WeightOption[];
  defaultWeight: string;
  stock: number;
  sku?: string;
  rating: number;
  numReviews: number;
  reviews?: Review[];
  isFeatured: boolean;
  isBestSeller: boolean;
  isCombo: boolean;
  tags?: string[];
  benefits?: string[];
  ingredients?: string[];
  brewingGuide?: BrewingGuide;
  nutrition?: NutritionInfo;
}

export interface CartItem {
  product: Product;
  selectedWeight: string;
  price: number;
  discountPrice: number;
  quantity: number;
}

export interface Address {
  _id?: string;
  name?: string;
  fullName?: string;
  phone: string;
  street: string;
  landmark?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault?: boolean;
}

export interface User {
  _id: string;
  name: string;
  email?: string;
  phone: string;
  role: 'customer' | 'admin';
  addresses?: Address[];
  wishlist?: Product[] | string[];
  isPhoneVerified?: boolean;
  token?: string;
}

export interface StatusTimeline {
  status: string;
  comment: string;
  timestamp: string;
}

export interface Order {
  _id: string;
  orderId: string;
  user?: User | string;
  guestInfo?: { name: string; phone: string; email?: string };
  orderItems: {
    product: Product | string;
    name: string;
    slug: string;
    image: string;
    weight: string;
    price: number;
    quantity: number;
  }[];
  shippingAddress: Address;
  paymentMethod: 'Razorpay' | 'UPI' | 'GPay' | 'PhonePe' | 'Paytm' | 'COD';
  itemsPrice: number;
  shippingPrice: number;
  discountAmount: number;
  totalPrice: number;
  orderStatus:
    | 'Pending'
    | 'Confirmed'
    | 'Processing'
    | 'Packed'
    | 'Shipped'
    | 'Out for Delivery'
    | 'Delivered'
    | 'Cancelled';
  statusTimeline: StatusTimeline[];
  isPaid: boolean;
  paidAt?: string;
  paymentStatus?: 'Paid' | 'Pending' | 'COD_Pending' | 'Partial' | 'Failed' | 'Refunded';
  remainingBalance?: number;
  paidAmount?: number;
  deliveryInstructions?: string;
  googleMapsUrl?: string;
  cancellationReason?: string;
  cancelledAt?: string;
  customerWhatsAppUrl?: string;
  paymentReminderWhatsAppUrl?: string;
  isDelivered: boolean;
  deliveredAt?: string;
  trackingNumber?: string;
  courierName?: string;
  estimatedDelivery?: string;
  createdAt: string;
}

export interface StoreSettings {
  storeName: string;
  tagline: string;
  supportPhone: string;
  supportEmail: string;
  whatsappNumber: string;
  deliveryFee: number;
  freeDeliveryThreshold: number;
  taxRatePercentage: number;
  bannerNotice: string;
}
