export interface ProductVariant {
  id: string;
  name: string;
  sku: string;
  shadeHex?: string;
  finish?: 'Matte' | 'Satin' | 'Glossy' | 'Velvet' | 'Metallic' | 'Sheer' | 'Dewy';
  volume?: string; // e.g. "3.5g", "30ml"
  inStock: boolean;
  stockCount: number;
  priceDelta?: number; // difference from base price
  swatchImageUrl?: string;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number; // 1 to 5
  date: string;
  title: string;
  comment: string;
  verifiedBuyer: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  categorySlug: string;
  categoryName: string;
  basePrice: number;
  compareAtPrice?: number;
  currency: string;
  rating: number;
  reviewCount: number;
  shortDescription: string;
  fullDescription: string;
  ingredientsPlaceholder: string;
  usageInstructions: string;
  details: { label: string; value: string }[];
  featuredImage: string;
  galleryImages: string[];
  variants: ProductVariant[];
  tags: string[];
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isAwardWinner?: boolean;
  isDemoPlaceholder: boolean; // clearly labelled as development/demo product
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  headline: string;
  description: string;
  motifType: 'lipstick' | 'gloss' | 'eyeliner' | 'blush' | 'foundation' | 'eyeshadow' | 'kits' | 'tools';
  bannerImage: string;
  featuredShadeColor: string;
  itemCount: number;
}

export interface CartItem {
  id: string; // unique item id (productId + variantId)
  product: Product;
  selectedVariant: ProductVariant;
  quantity: number;
}

export interface Address {
  id?: string;
  fullName: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
  isDefault?: boolean;
}

export interface OrderItem {
  productId: string;
  productName: string;
  variantId: string;
  variantName: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  customerName: string;
  customerEmail: string;
  shippingAddress: Address;
  billingAddress: Address;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  discountAmount: number;
  taxAmount: number;
  totalAmount: number;
  paymentMethod: 'card_boundary' | 'paypal_boundary' | 'apple_pay_boundary' | 'cod_boundary';
  paymentStatus: 'pending_provider_verification' | 'authorized_mock' | 'requires_action' | 'paid_demo';
  orderStatus: 'Processing' | 'Confirmed' | 'Shipped' | 'Out for Delivery' | 'Delivered' | 'Cancelled';
  trackingNumber?: string;
}

export interface CustomerUser {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'admin';
  savedAddresses: Address[];
  createdAt: string;
}

export interface CookiePreferences {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
  customization: boolean;
  hasConsented: boolean;
}
