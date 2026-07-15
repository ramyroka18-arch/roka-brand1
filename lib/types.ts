// ============================================================
// Core domain types (used by the UI layer)
// ============================================================

export type Category = {
  id: string;
  name: string;
  slug: string;
  icon: string;
  image: string;
  description: string;
  featured?: boolean;
};

export type ProductVariant = {
  id: string;
  name: string;
  value: string;
};

export type Product = {
  id: string;
  name: string;
  nameAr?: string;
  slug: string;
  brand: string;
  category: string;
  subcategory?: string;
  collection?: string;
  price: number;
  oldPrice?: number;
  currency: string;
  rating: number;
  reviewCount: number;
  images: string[];
  video?: string;
  variants?: ProductVariant[];
  colors: string[];
  sizes: string[];
  description: string;
  descriptionAr?: string;
  shortDescription?: string;
  shortDescriptionAr?: string;
  details: string[];
  inStock: boolean;
  stockCount: number;
  tags: string[];
  sku?: string;
  barcode?: string;
  material?: string;
  weight?: number;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isOnOffer?: boolean;
  isTrending?: boolean;
  isFeatured?: boolean;
  isFlashSale?: boolean;
  isHidden?: boolean;
  isArchived?: boolean;
  discount?: number;
  materials?: string[];
};

export type CartItem = {
  productId: string;
  name: string;
  slug: string;
  price: number;
  image: string;
  size?: string;
  color?: string;
  quantity: number;
};

export type Order = {
  id: string;
  date: string;
  status: 'processing' | 'shipped' | 'delivered' | 'cancelled';
  total: number;
  items: CartItem[];
  trackingNumber?: string;
  estimatedDelivery?: string;
  address: string;
};

export type Notification = {
  id: string;
  title: string;
  body: string;
  date: string;
  read: boolean;
  type: 'order' | 'offer' | 'system';
};

// ============================================================
// Firestore / Firebase models (Phase 2 backend)
// ============================================================

export type UserRole = 'admin' | 'manager' | 'customer';

export type MembershipLevel = 'bronze' | 'silver' | 'gold' | 'platinum';

export type Gender = 'female' | 'male' | 'other' | 'prefer-not-to-say';

/** users/{uid} */
export type UserProfile = {
  uid: string;
  fullName: string;
  email: string;
  phoneNumber?: string;
  photoURL?: string;
  gender?: Gender;
  birthday?: string;
  governorate?: string;
  city?: string;
  address?: string;
  role: UserRole;
  membershipLevel: MembershipLevel;
  loyaltyPoints: number;
  isAnonymous: boolean;
  emailVerified: boolean;
  providerIds: string[];
  createdAt: number;
  lastLoginAt: number;
};

/** products/{productId} */
export type FirestoreProduct = {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  category: string;
  subCategory?: string;
  brand: string;
  price: number;
  discountPrice?: number;
  discountPercentage?: number;
  currency: string;
  stock: number;
  sku: string;
  colors: string[];
  sizes: string[];
  materials: string[];
  weight?: number;
  images: string[];
  thumbnail: string;
  rating: number;
  reviewCount: number;
  isFeatured: boolean;
  isBestSeller: boolean;
  isTrending: boolean;
  isNewArrival: boolean;
  createdAt: number;
  updatedAt: number;
};

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'preparing'
  | 'ready_to_ship'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded';

export type PaymentMethod = 'wallet_deposit' | 'cod' | 'card' | 'googlepay' | 'applepay';
export type PaymentStatus = 'unpaid' | 'deposit_pending' | 'deposit_verified' | 'paid' | 'refunded' | 'failed';

export type DepositType = 'fixed' | 'percentage';

export type OrderProductItem = {
  productId: string;
  name: string;
  slug: string;
  price: number;
  quantity: number;
  image: string;
  size?: string;
  color?: string;
};

/** orders/{orderId} */
export type FirestoreOrder = {
  orderId: string;
  userId: string;
  customerName: string;
  phone: string;
  governorate: string;
  city: string;
  fullAddress: string;
  landmark?: string;
  notes?: string;
  products: OrderProductItem[];
  subtotal: number;
  shipping: number;
  discount: number;
  coupon?: string;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  trackingNumber?: string;
  depositAmount?: number;
  depositType?: DepositType;
  remainingAmount?: number;
  depositVerified?: boolean;
  createdAt: number;
  updatedAt: number;
};

/** reviews/{reviewId} */
export type Review = {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  userPhoto?: string;
  rating: number;
  comment: string;
  images: string[];
  verifiedPurchase: boolean;
  createdAt: number;
};

export type CouponType = 'percentage' | 'fixed';

/** coupons/{couponId} */
export type Coupon = {
  id: string;
  code: string;
  type: CouponType;
  value: number;
  minOrder: number;
  maxUsage: number;
  usageCount: number;
  expiresAt: number;
  active: boolean;
  createdAt: number;
};

/** flash_sales/{saleId} */
export type FlashSale = {
  id: string;
  title: string;
  productIds: string[];
  discountPercentage: number;
  startTime: number;
  endTime: number;
  active: boolean;
  createdAt: number;
};

/** banners/{bannerId} */
export type Banner = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  link: string;
  position: 'home-hero' | 'home-mid' | 'category-top';
  active: boolean;
  order: number;
};

/** offers/{offerId} */
export type Offer = {
  id: string;
  title: string;
  description: string;
  productIds: string[];
  discountPercentage: number;
  image: string;
  active: boolean;
  createdAt: number;
};

/** settings/{docId} */
export type AppSettings = {
  freeShippingThreshold: number;
  flatShippingFee: number;
  currency: string;
  storeName: string;
  supportEmail: string;
  supportPhone: string;
  walletNumber: string;
  adminWhatsAppNumber: string;
  depositType: DepositType;
  depositAmount: number;
  notificationTemplates: NotificationTemplates;
  whatsappTemplates: WhatsAppTemplates;
};

export type NotificationTemplates = {
  orderConfirmed: string;
  orderPreparing: string;
  orderReadyToShip: string;
  orderOutForDelivery: string;
  orderDelivered: string;
  orderRejected: string;
  abandonedCart2h: string;
  abandonedCart24h: string;
};

export type WhatsAppTemplates = {
  orderConfirmed: string;
  orderPreparing: string;
  orderReadyToShip: string;
  orderOutForDelivery: string;
  orderDelivered: string;
  orderRejected: string;
  newOrderAlert: string;
};

/** analytics/{docId} — aggregate counters */
export type AnalyticsEvent = {
  id: string;
  type: 'page_view' | 'product_view' | 'add_to_cart' | 'purchase' | 'search';
  userId?: string;
  productId?: string;
  metadata?: Record<string, unknown>;
  timestamp: number;
};

/** admin/{uid} — admin/manager role records */
export type AdminRecord = {
  uid: string;
  role: UserRole;
  displayName: string;
  email: string;
  permissions: string[];
  createdAt: number;
};

/** support_messages/{messageId} */
export type SupportMessage = {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  subject: string;
  message: string;
  status: 'open' | 'resolved' | 'closed';
  createdAt: number;
};

/** faq/{faqId} */
export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
  active: boolean;
};

/** Firestore notification model (notifications/{id}) */
export type FirestoreNotification = {
  id: string;
  userId: string;
  title: string;
  body: string;
  type: 'order' | 'offer' | 'system';
  read: boolean;
  data?: Record<string, unknown>;
  createdAt: number;
};

/** wishlist/{userId} — subcollection items/{productId} */
export type WishlistItem = {
  productId: string;
  name: string;
  slug: string;
  price: number;
  image: string;
  addedAt: number;
};

/** cart/{userId} — subcollection items/{lineId} */
export type FirestoreCartItem = {
  productId: string;
  name: string;
  slug: string;
  price: number;
  image: string;
  size?: string;
  color?: string;
  quantity: number;
  addedAt: number;
};
