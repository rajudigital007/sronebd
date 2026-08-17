export interface Product {
  id: string;
  name: string;
  nameBn: string;
  slug: string;
  category: CategoryId;
  subcategory: string;
  subcategoryBn: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  rating: number;
  reviewCount: number;
  images: string[];
  thumbnail: string;
  inStock: boolean;
  stockCount: number;
  isFlashSale?: boolean;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  soldCount?: number;
  flashSaleEnds?: string;
  sku: string;
  brand: string;
  shortDescription: string;
  shortDescriptionBn: string;
  description: string;
  descriptionBn: string;
  specifications: Record<string, string>;
  features: string[];
  tags: string[];
  warranty?: string;
}

export type CategoryId = 
  | 'kids'
  | 'books_stationery'
  | 'gift_lifestyle'
  | 'computer'
  | 'mobile_electronics'
  | 'flash_sale';

export interface Category {
  id: CategoryId;
  name: string;
  nameBn: string;
  icon: string;
  image: string;
  itemCount: number;
  color: string;
  subcategories: {
    name: string;
    nameBn: string;
    slug: string;
  }[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariant?: string;
}

export interface WishlistItem {
  product: Product;
  addedAt: string;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
  verifiedPurchase: boolean;
  helpfulCount: number;
}

export interface Coupon {
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  minOrder: number;
  description: string;
  expiryDate: string;
  isActive: boolean;
  usageCount: number;
}

export interface StoreSettings {
  storeName: string;
  storeNameBn: string;
  hotline: string;
  email: string;
  address: string;
  deliveryInsideDhaka: number;
  deliveryOutsideDhaka: number;
  deliveryExpress: number;
  freeDeliveryThreshold: number;
  announcementBn: string;
  announcementEn: string;
  bkashMerchantNumber: string;
  nagadMerchantNumber: string;
}

export type OrderStatus = 'placed' | 'confirmed' | 'processing' | 'shipped' | 'out_for_delivery' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  deliveryCharge: number;
  discount: number;
  total: number;
  status: OrderStatus;
  customerInfo: {
    fullName: string;
    phone: string;
    email: string;
    division: string;
    district: string;
    upazila: string;
    address: string;
    note?: string;
  };
  deliveryMethod: 'home' | 'express';
  paymentMethod: 'cod' | 'bkash' | 'nagad' | 'card';
  paymentStatus: 'pending' | 'paid';
  trackingNumber: string;
  courierName: string;
  estimatedDelivery: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  addresses: SavedAddress[];
}

export interface SavedAddress {
  id: string;
  title: string;
  name: string;
  phone: string;
  division: string;
  district: string;
  upazila: string;
  address: string;
  isDefault: boolean;
}

export type ActivePage = 
  | 'home'
  | 'shop'
  | 'product-details'
  | 'cart'
  | 'checkout'
  | 'tracking'
  | 'courier'
  | 'account'
  | 'wishlist'
  | 'admin'
  | 'about'
  | 'contact'
  | 'faq'
  | 'terms'
  | 'privacy'
  | 'return-policy'
  | 'shipping-policy';
