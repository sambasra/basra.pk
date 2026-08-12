export type Role = "customer" | "admin" | "manager" | "support";

export type PaymentStatus =
  | "PENDING_VERIFICATION"
  | "APPROVED"
  | "REJECTED"
  | "BALANCE_DUE"
  | "REFUND_PENDING"
  | "REFUNDED";

export type FulfillmentStatus =
  | "ORDER_PLACED"
  | "PROCESSING"
  | "PREORDER"
  | "READY_TO_SHIP"
  | "SHIPPED"
  | "DELIVERED"
  | "COMPLETED"
  | "CANCEL_REQUESTED"
  | "CANCELLED";

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  province: string;
  city: string;
  area: string;
  streetAddress: string;
  postalCode: string;
  isDefault?: boolean;
}

export interface User {
  uid: string;
  email: string;
  displayName?: string;
  phone?: string;
  role: Role;
  addresses?: Address[];
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon?: string;
  image?: string;
  description?: string;
  itemCount?: number;
  // SEO Metadata
  metaTitle?: string;
  metaDescription?: string;
  ogImage?: string;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo?: string;
  description?: string;
  featured?: boolean;
  website?: string;
  // SEO Metadata
  metaTitle?: string;
  metaDescription?: string;
}

export interface ProductVariant {
  id: string;
  sku: string;
  title: string; // e.g., "Black / 128GB"
  price: number;
  compareAtPrice?: number;
  oldPrice?: number;
  stock: number;
  attributes: Record<string, string>;
  image?: string;
  imageAlt?: string;
}

export type StockStatus = "IN_STOCK" | "OUT_OF_STOCK" | "PRE_ORDER";

export interface Product {
  // Identity & Classification
  id: string;
  title: string;
  slug: string;
  brandId?: string;
  brand: string;
  brandSlug?: string;
  categoryId?: string;
  category: string;
  categorySlug: string;
  subcategoryId?: string;
  subcategoryName?: string;

  // Content
  description?: string;
  shortDescription: string;
  keyFeatures?: string[];
  whatsInTheBox?: string[];
  boxContents?: string[];
  compatibility?: string[];

  // Media
  images: string[];
  thumbnail?: string;
  imageAlt?: string;
  imageAlts?: Record<string, string>; // Map image URL/index to specific ALT text

  // Pricing & Currency
  price: number;
  oldPrice?: number;
  compareAtPrice?: number;
  discountPercentage?: number;
  currency?: string; // Default: "PKR"

  // Inventory & Stock
  inStock: boolean;
  stockCount: number;
  stockStatus?: StockStatus;
  isPreorder?: boolean;
  isPreOrder?: boolean;

  // Identifiers & Model
  sku?: string;
  barcode?: string;
  modelNumber?: string;
  model?: string;

  // Warranty & Shipping
  warranty?: string;
  warrantyPeriod?: string;
  weight?: string;
  dimensions?: string;

  // Attributes & Specifications
  attributes?: Record<string, string>;
  specs?: Record<string, string>;
  specifications?: Record<string, string>;
  variants?: ProductVariant[];

  // Discovery & Tags
  tags?: string[];
  searchKeywords?: string[];

  // Status & Flags
  isActive?: boolean;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  isPopular?: boolean;
  isSale?: boolean;

  // Social Ratings & Metadata (Real verified reviews)
  rating: number;
  reviewCount: number;

  // Timestamps
  createdAt?: string;
  updatedAt?: string;

  // SEO Specific Fields
  metaTitle?: string;
  metaDescription?: string;
  seoKeywords?: string[];
  canonicalUrl?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  relatedProductIds?: string[];
}

export interface CartItem {
  id: string;
  productId: string;
  product: Product;
  variantId?: string;
  variantTitle?: string;
  quantity: number;
  unitPrice: number;
}

export interface OrderItem {
  id: string;
  productId: string;
  title: string;
  sku: string;
  image: string;
  price: number;
  quantity: number;
  variantTitle?: string;
}

export interface BankAccount {
  id: string;
  bankName: string;
  accountTitle: string;
  accountNumber: string;
  iban: string;
  branchCode?: string;
  active: boolean;
}

export interface PaymentProof {
  id: string;
  orderId: string;
  imageUrl: string;
  senderAccountTitle?: string;
  transactionRef?: string;
  amountPaid: number;
  notes?: string;
  uploadedAt: string;
  status: PaymentStatus;
  reviewedBy?: string;
  rejectionReason?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  userEmail: string;
  userPhone: string;
  shippingAddress: Address;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  paymentStatus: PaymentStatus;
  fulfillmentStatus: FulfillmentStatus;
  paymentProofId?: string;
  courierName?: string;
  trackingNumber?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Coupon {
  id: string;
  code: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  minSpend?: number;
  maxDiscount?: number;
  usageLimit?: number;
  usedCount: number;
  expiryDate?: string;
  active: boolean;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  verifiedPurchase: boolean;
  createdAt: string;
}

export interface Claim {
  id: string;
  orderId: string;
  userId: string;
  type: "return" | "warranty" | "damaged" | "missing_item";
  reason: string;
  status: "pending" | "approved" | "rejected" | "resolved";
  description: string;
  images?: string[];
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  read: boolean;
  type: "order" | "payment" | "promo" | "system";
  link?: string;
  createdAt: string;
}
