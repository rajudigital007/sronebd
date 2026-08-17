import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Product, 
  CartItem, 
  WishlistItem, 
  Order, 
  UserProfile, 
  CategoryId, 
  ActivePage,
  Coupon,
  StoreSettings,
  OrderStatus
} from '../types';
import { PRODUCTS as INITIAL_PRODUCTS } from '../data/products';
import confetti from 'canvas-confetti';

interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message: string;
}

interface ShopContextType {
  // Navigation & Page State
  activePage: ActivePage;
  setActivePage: (page: ActivePage) => void;
  selectedProductId: string | null;
  setSelectedProductId: (id: string | null) => void;
  selectedProduct: Product | null;
  openProductDetails: (product: Product | string) => void;
  
  // Products Catalog (Live CRUD)
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (id: string, updated: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  duplicateProduct: (id: string) => void;
  
  // Category / Filter State
  selectedCategory: CategoryId | 'all';
  setSelectedCategory: (category: CategoryId | 'all') => void;
  selectedSubcategory: string | null;
  setSelectedSubcategory: (sub: string | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  
  // Language & Currency
  language: 'bn' | 'en';
  setLanguage: (lang: 'bn' | 'en') => void;
  formatPrice: (amount: number) => string;
  
  // Cart
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
  addToCart: (product: Product, quantity?: number, variant?: string) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  
  // Coupon
  appliedCoupon: string | null;
  couponDiscount: number;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  coupons: Coupon[];
  addCoupon: (coupon: Coupon) => void;
  deleteCoupon: (code: string) => void;
  toggleCouponStatus: (code: string) => void;

  // Wishlist
  wishlist: WishlistItem[];
  wishlistCount: number;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  
  // Quick View Modal
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  
  // Orders & Tracking
  orders: Order[];
  currentTrackingId: string | null;
  setCurrentTrackingId: (id: string | null) => void;
  placeOrder: (orderData: Omit<Order, 'id' | 'date' | 'status' | 'trackingNumber' | 'courierName' | 'estimatedDelivery'>) => Order;
  getOrderById: (orderIdOrPhone: string) => Order | undefined;
  updateOrderStatus: (orderId: string, status: OrderStatus, trackingNumber?: string, courierName?: string) => void;
  updateOrderPaymentStatus: (orderId: string, paymentStatus: 'pending' | 'paid') => void;
  deleteOrder: (orderId: string) => void;
  addManualOrder: (order: Order) => void;
  
  // Store Settings
  storeSettings: StoreSettings;
  updateStoreSettings: (settings: Partial<StoreSettings>) => void;
  resetToDefaultData: () => void;
  
  // Admin Auth
  isAdminLoggedIn: boolean;
  adminLogin: (passcode?: string) => boolean;
  adminLogout: () => void;

  // User Profile
  user: UserProfile;
  isLoggedIn: boolean;
  loginUser: (emailOrPhone: string) => void;
  logoutUser: () => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
  
  // Toasts
  toasts: ToastMessage[];
  showToast: (title: string, message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
  removeToast: (id: string) => void;
}

const defaultUser: UserProfile = {
  name: 'কামরুল হাসান',
  email: 'kamrul.hasan@example.com',
  phone: '01712345678',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  addresses: [
    {
      id: 'addr-1',
      title: 'বাসার ঠিকানা (Home)',
      name: 'কামরুল হাসান',
      phone: '01712345678',
      division: 'Dhaka',
      district: 'Dhaka City / District',
      upazila: 'Mirpur',
      address: 'বাড়ি নং ১২, রোড নং ৫, ব্লক-ডি, মিরপুর-১২, ঢাকা-১২১৬',
      isDefault: true,
    },
  ],
};

const initialMockOrders: Order[] = [
  {
    id: 'SRO-2026-8941',
    date: '2026-08-16',
    items: [
      { product: INITIAL_PRODUCTS[0], quantity: 1 },
      { product: INITIAL_PRODUCTS[4], quantity: 1 },
    ],
    subtotal: 2100,
    deliveryCharge: 60,
    discount: 100,
    total: 2060,
    status: 'shipped',
    customerInfo: {
      fullName: 'কামরুল হাসান',
      phone: '01712345678',
      email: 'kamrul.hasan@example.com',
      division: 'Dhaka',
      district: 'Dhaka City / District',
      upazila: 'Mirpur',
      address: 'বাড়ি নং ১২, রোড নং ৫, ব্লক-ডি, মিরপুর-১২, ঢাকা',
      note: 'অফিস সময়ে ফোন করে ডেলিভারি দিবেন দয়া করে।',
    },
    deliveryMethod: 'home',
    paymentMethod: 'cod',
    paymentStatus: 'pending',
    trackingNumber: 'STF-BD-982143',
    courierName: 'Steadfast Courier (ঢাকা এক্সপ্রেস)',
    estimatedDelivery: 'আগামীকাল বিকালের মধ্যে (Estimated)',
  },
  {
    id: 'SRO-2026-7822',
    date: '2026-08-17',
    items: [
      { product: INITIAL_PRODUCTS[1], quantity: 1 },
    ],
    subtotal: 2450,
    deliveryCharge: 0,
    discount: 245,
    total: 2205,
    status: 'processing',
    customerInfo: {
      fullName: 'আরিফুল ইসলাম',
      phone: '01823456789',
      email: 'ariful.islam@gmail.com',
      division: 'Chattogram',
      district: 'Chattogram',
      upazila: 'Panchlaish',
      address: 'ফ্ল্যাট ৪বি, গ্রিন টাওয়ার, নাসিরাবাদ, চট্টগ্রাম',
      note: 'প্যাকেজিং মজবুত করবেন।',
    },
    deliveryMethod: 'home',
    paymentMethod: 'bkash',
    paymentStatus: 'paid',
    trackingNumber: 'STF-BD-451290',
    courierName: 'Steadfast Courier',
    estimatedDelivery: '১৮ আগস্ট ২০২৬',
  },
  {
    id: 'SRO-2026-6510',
    date: '2026-08-17',
    items: [
      { product: INITIAL_PRODUCTS[2], quantity: 2 },
      { product: INITIAL_PRODUCTS[3], quantity: 1 },
    ],
    subtotal: 1980,
    deliveryCharge: 120,
    discount: 50,
    total: 2050,
    status: 'placed',
    customerInfo: {
      fullName: 'নুসরাত জাহান তানিয়া',
      phone: '01934567890',
      email: 'nusrat.tania@yahoo.com',
      division: 'Sylhet',
      district: 'Sylhet',
      upazila: 'Kotwali',
      address: 'হাউস ২৩, জিন্দাবাজার মেইন রোড, সিলেট',
    },
    deliveryMethod: 'home',
    paymentMethod: 'cod',
    paymentStatus: 'pending',
    trackingNumber: 'STF-BD-771920',
    courierName: 'Steadfast Courier',
    estimatedDelivery: '১৯ আগস্ট ২০২৬',
  },
  {
    id: 'SRO-2026-5129',
    date: '2026-08-13',
    items: [
      { product: INITIAL_PRODUCTS[5], quantity: 1 },
    ],
    subtotal: 1850,
    deliveryCharge: 60,
    discount: 0,
    total: 1910,
    status: 'delivered',
    customerInfo: {
      fullName: 'তানভীর আহমেদ',
      phone: '01678901234',
      email: 'tanvir.ahmed@outlook.com',
      division: 'Dhaka',
      district: 'Dhaka City / District',
      upazila: 'Uttara',
      address: 'সেক্টর ৭, রোড ৯, হাউজ ৪, উত্তরা, ঢাকা',
    },
    deliveryMethod: 'home',
    paymentMethod: 'nagad',
    paymentStatus: 'paid',
    trackingNumber: 'PTH-DH-629104',
    courierName: 'Pathao Courier',
    estimatedDelivery: '১৫ আগস্ট ২০২৬ (ডেলিভারড)',
  },
];

const initialCoupons: Coupon[] = [
  {
    code: 'SRONE10',
    type: 'percentage',
    value: 10,
    minOrder: 1000,
    description: '১০% বিশেষ ডিসকাউন্ট (সর্বনিম্ন ৳১,০০০ অর্ডারে)',
    expiryDate: '2026-12-31',
    isActive: true,
    usageCount: 142,
  },
  {
    code: 'FLASH10',
    type: 'percentage',
    value: 10,
    minOrder: 500,
    description: 'ফ্ল্যাশ সেল স্পেশাল ১০% ছাড়',
    expiryDate: '2026-09-30',
    isActive: true,
    usageCount: 88,
  },
  {
    code: 'WELCOME50',
    type: 'fixed',
    value: 50,
    minOrder: 500,
    description: 'নতুন গ্রাহকদের জন্য ফ্ল্যাট ৳৫০ ছাড়',
    expiryDate: '2026-12-31',
    isActive: true,
    usageCount: 310,
  },
  {
    code: 'EID2026',
    type: 'percentage',
    value: 15,
    minOrder: 1500,
    description: 'ঈদ স্পেশাল ১৫% ছাড়',
    expiryDate: '2026-10-15',
    isActive: true,
    usageCount: 64,
  },
];

const initialStoreSettings: StoreSettings = {
  storeName: 'SR One BD',
  storeNameBn: 'এস আর ওয়ান বিডি',
  hotline: '01712-345678',
  email: 'support@sronebd.com',
  address: 'বাড়ি নং ১২, রোড নং ৫, ব্লক-ডি, মিরপুর-১২, ঢাকা-১২১৬',
  deliveryInsideDhaka: 60,
  deliveryOutsideDhaka: 120,
  deliveryExpress: 150,
  freeDeliveryThreshold: 2000,
  announcementBn: 'দেশব্যাপী হোম ডেলিভারি সুবিধা (৳২,০০০+ অর্ডারে ফ্রি ডেলিভারি) | হটলাইন: ০১৭১২-৩৪৫৬৭৮',
  announcementEn: 'Nationwide Home Delivery (Free on orders ৳2,000+) | Hotline: 01712-345678',
  bkashMerchantNumber: '01712345678 (Merchant)',
  nagadMerchantNumber: '01823456789 (Merchant)',
};

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [language, setLanguage] = useState<'bn' | 'en'>('bn');
  
  // Live Products inventory (editable in admin)
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('sronebd_products_v2');
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('sronebd_cart');
      return saved ? JSON.parse(saved) : [
        { product: INITIAL_PRODUCTS[0], quantity: 1 },
      ];
    } catch {
      return [{ product: INITIAL_PRODUCTS[0], quantity: 1 }];
    }
  });

  const [wishlist, setWishlist] = useState<WishlistItem[]>(() => {
    try {
      const saved = localStorage.getItem('sronebd_wishlist');
      return saved ? JSON.parse(saved) : [
        { product: INITIAL_PRODUCTS[1], addedAt: new Date().toISOString() },
        { product: INITIAL_PRODUCTS[2], addedAt: new Date().toISOString() },
      ];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('sronebd_orders_v2');
      return saved ? JSON.parse(saved) : initialMockOrders;
    } catch {
      return initialMockOrders;
    }
  });

  const [coupons, setCoupons] = useState<Coupon[]>(() => {
    try {
      const saved = localStorage.getItem('sronebd_coupons');
      return saved ? JSON.parse(saved) : initialCoupons;
    } catch {
      return initialCoupons;
    }
  });

  const [storeSettings, setStoreSettings] = useState<StoreSettings>(() => {
    try {
      const saved = localStorage.getItem('sronebd_settings');
      return saved ? JSON.parse(saved) : initialStoreSettings;
    } catch {
      return initialStoreSettings;
    }
  });

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    try {
      return localStorage.getItem('sronebd_admin_logged') === 'true';
    } catch {
      return true;
    }
  });

  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [currentTrackingId, setCurrentTrackingId] = useState<string | null>(null);
  
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponDiscount, setCouponDiscount] = useState<number>(0);

  const [user, setUser] = useState<UserProfile>(defaultUser);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Sync with LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('sronebd_products_v2', JSON.stringify(products));
    } catch {
      // ignore
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem('sronebd_cart', JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('sronebd_wishlist', JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem('sronebd_orders_v2', JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem('sronebd_coupons', JSON.stringify(coupons));
    } catch {
      // ignore
    }
  }, [coupons]);

  useEffect(() => {
    try {
      localStorage.setItem('sronebd_settings', JSON.stringify(storeSettings));
    } catch {
      // ignore
    }
  }, [storeSettings]);

  useEffect(() => {
    try {
      localStorage.setItem('sronebd_admin_logged', String(isAdminLoggedIn));
    } catch {
      // ignore
    }
  }, [isAdminLoggedIn]);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePage, selectedProductId]);

  const showToast = (title: string, message: string, type: 'success' | 'info' | 'warning' | 'error' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const formatPrice = (amount: number): string => {
    const formatted = new Intl.NumberFormat('en-IN').format(amount);
    return `৳${formatted}`;
  };

  const selectedProduct = products.find((p) => p.id === selectedProductId) || null;

  const openProductDetails = (productOrId: Product | string) => {
    const id = typeof productOrId === 'string' ? productOrId : productOrId.id;
    setSelectedProductId(id);
    setActivePage('product-details');
    setQuickViewProduct(null);
  };

  // Product CRUD
  const addProduct = (newProd: Product) => {
    setProducts((prev) => [newProd, ...prev]);
    showToast(
      language === 'bn' ? 'পণ্য যুক্ত হয়েছে!' : 'Product Added!',
      language === 'bn' ? `"${newProd.nameBn}" ক্যাটালগে সফলভাবে যোগ করা হয়েছে।` : `"${newProd.name}" added to catalog.`
    );
  };

  const updateProduct = (id: string, updated: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updated } : p))
    );
    showToast(
      language === 'bn' ? 'পণ্য আপডেট হয়েছে!' : 'Product Updated!',
      language === 'bn' ? 'পণ্যের তথ্য সফলভাবে সংরক্ষণ করা হয়েছে।' : 'Product updated successfully.'
    );
  };

  const deleteProduct = (id: string) => {
    const target = products.find((p) => p.id === id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast(
      language === 'bn' ? 'পণ্য মুছে ফেলা হয়েছে' : 'Product Deleted',
      language === 'bn' ? `"${target?.nameBn || id}" তালিকা থেকে মুছে ফেলা হয়েছে।` : 'Product removed from store.',
      'info'
    );
  };

  const duplicateProduct = (id: string) => {
    const target = products.find((p) => p.id === id);
    if (!target) return;
    const randomSuffix = Math.floor(100 + Math.random() * 900);
    const cloned: Product = {
      ...target,
      id: `prod-${Date.now()}-${randomSuffix}`,
      sku: `${target.sku}-COPY`,
      name: `${target.name} (Copy)`,
      nameBn: `${target.nameBn} (কপি)`,
      slug: `${target.slug}-copy-${randomSuffix}`,
    };
    setProducts((prev) => [cloned, ...prev]);
    showToast(
      language === 'bn' ? 'পণ্য ক্লোন করা হয়েছে' : 'Product Duplicated',
      language === 'bn' ? 'পণ্যের হুবহু অনুলিপি তৈরি করা হয়েছে।' : 'Product duplicate created.'
    );
  };

  const addToCart = (product: Product, quantity = 1, variant?: string) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id && item.selectedVariant === variant);
      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + quantity,
        };
        return next;
      } else {
        return [...prev, { product, quantity, selectedVariant: variant }];
      }
    });

    showToast(
      language === 'bn' ? 'কার্টে যুক্ত হয়েছে!' : 'Added to Cart!',
      language === 'bn' 
        ? `"${product.nameBn}" কার্টে সফলভাবে যোগ করা হয়েছে।` 
        : `"${product.name}" has been added to your cart.`
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    showToast(
      language === 'bn' ? 'পণ্য সরানো হয়েছে' : 'Item Removed',
      language === 'bn' ? 'পণ্যটি কার্ট থেকে সরানো হয়েছে।' : 'Item removed from your cart.',
      'info'
    );
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
    setCouponDiscount(0);
  };

  const applyCoupon = (code: string): { success: boolean; message: string } => {
    const clean = code.trim().toUpperCase();
    const found = coupons.find((c) => c.code.toUpperCase() === clean && c.isActive);

    if (found) {
      if (cartSubtotal < found.minOrder) {
        const msg = `এই কুপন ব্যবহারের জন্য সর্বনিম্ন ${formatPrice(found.minOrder)} এর অর্ডার আবশ্যক।`;
        showToast(language === 'bn' ? 'ন্যূনতম অর্ডার আবশ্যক' : 'Minimum Order Required', msg, 'warning');
        return { success: false, message: msg };
      }

      let discount = 0;
      if (found.type === 'percentage') {
        discount = Math.round((cartSubtotal * found.value) / 100);
      } else {
        discount = found.value;
      }

      setAppliedCoupon(found.code);
      setCouponDiscount(discount);

      // Increment usage count
      setCoupons((prev) =>
        prev.map((c) => (c.code === found.code ? { ...c, usageCount: c.usageCount + 1 } : c))
      );

      showToast(
        language === 'bn' ? 'কুপন সফল হয়েছে!' : 'Coupon Applied!',
        language === 'bn' ? `${found.description} সফলভাবে যোগ হয়েছে!` : `${found.code} applied successfully!`
      );
      return { success: true, message: `${found.description} সফলভাবে প্রয়োগ করা হয়েছে।` };
    } else {
      showToast(
        language === 'bn' ? 'ভুল কুপন কোড' : 'Invalid Coupon',
        language === 'bn' ? 'সঠিক কুপন কোড লিখুন (যেমন: SRONE10 বা WELCOME50)' : 'Please enter a valid active coupon code.',
        'error'
      );
      return { success: false, message: 'কুপন কোডটি সঠিক নয় বা মেয়াদ শেষ।' };
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponDiscount(0);
    showToast(
      language === 'bn' ? 'কুপন বাতিল হয়েছে' : 'Coupon Removed',
      language === 'bn' ? 'কুপন ছাড় সরানো হয়েছে।' : 'Coupon discount has been removed.',
      'info'
    );
  };

  const addCoupon = (newCoupon: Coupon) => {
    setCoupons((prev) => [newCoupon, ...prev]);
    showToast(
      language === 'bn' ? 'কুপন তৈরি হয়েছে!' : 'Coupon Created!',
      language === 'bn' ? `কুপন "${newCoupon.code}" কার্যকর করা হয়েছে।` : `Coupon "${newCoupon.code}" created.`
    );
  };

  const deleteCoupon = (code: string) => {
    setCoupons((prev) => prev.filter((c) => c.code !== code));
    showToast(
      language === 'bn' ? 'কুপন ডিলিট হয়েছে' : 'Coupon Deleted',
      language === 'bn' ? `কুপন "${code}" মুছে ফেলা হয়েছে।` : `Coupon "${code}" removed.`,
      'info'
    );
  };

  const toggleCouponStatus = (code: string) => {
    setCoupons((prev) =>
      prev.map((c) => (c.code === code ? { ...c, isActive: !c.isActive } : c))
    );
  };

  const toggleWishlist = (product: Product) => {
    const exists = wishlist.some((item) => item.product.id === product.id);
    if (exists) {
      setWishlist((prev) => prev.filter((item) => item.product.id !== product.id));
      showToast(
        language === 'bn' ? 'উইশলিস্ট থেকে সরানো হয়েছে' : 'Removed from Wishlist',
        language === 'bn' ? `"${product.nameBn}" সরানো হয়েছে` : `"${product.name}" removed`,
        'info'
      );
    } else {
      setWishlist((prev) => [...prev, { product, addedAt: new Date().toISOString() }]);
      showToast(
        language === 'bn' ? 'উইশলিস্টে যুক্ত হয়েছে!' : 'Added to Wishlist!',
        language === 'bn' ? `"${product.nameBn}" সংরক্ষিত হয়েছে` : `"${product.name}" saved`
      );
    }
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some((item) => item.product.id === productId);
  };

  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const placeOrder = (orderData: Omit<Order, 'id' | 'date' | 'status' | 'trackingNumber' | 'courierName' | 'estimatedDelivery'>): Order => {
    const randomId = `SRO-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const randomTracking = `STF-BD-${Math.floor(100000 + Math.random() * 900000)}`;
    
    const newOrder: Order = {
      ...orderData,
      id: randomId,
      date: new Date().toISOString().split('T')[0],
      status: 'placed',
      trackingNumber: randomTracking,
      courierName: 'Steadfast Courier BD',
      estimatedDelivery: 'আগামী ২-৩ কার্যদিবসের মধ্যে',
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    setCurrentTrackingId(newOrder.id);

    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#0f2744', '#e11d48', '#22c55e', '#3b82f6', '#f59e0b'],
      });
    } catch {
      // ignore
    }

    showToast(
      language === 'bn' ? 'অর্ডার সফল হয়েছে!' : 'Order Placed Successfully!',
      language === 'bn' 
        ? `আপনার অর্ডার #${newOrder.id} সফলভাবে গ্রহণ করা হয়েছে।` 
        : `Your order #${newOrder.id} has been recorded.`
    );

    return newOrder;
  };

  const getOrderById = (query: string): Order | undefined => {
    const clean = query.trim().toUpperCase();
    return orders.find(
      (o) => o.id.toUpperCase() === clean || o.customerInfo.phone.replace(/\D/g, '') === query.trim().replace(/\D/g, '') || o.trackingNumber.toUpperCase() === clean
    );
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus, trackingNumber?: string, courierName?: string) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id === orderId) {
          return {
            ...o,
            status,
            trackingNumber: trackingNumber || o.trackingNumber,
            courierName: courierName || o.courierName,
          };
        }
        return o;
      })
    );
    showToast(
      language === 'bn' ? 'অর্ডার স্ট্যাটাস আপডেট' : 'Order Status Updated',
      language === 'bn' ? `অর্ডার #${orderId} এর স্ট্যাটাস "${status}" করা হয়েছে।` : `Order #${orderId} set to ${status}.`
    );
  };

  const updateOrderPaymentStatus = (orderId: string, paymentStatus: 'pending' | 'paid') => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, paymentStatus } : o))
    );
    showToast(
      language === 'bn' ? 'পেমেন্ট স্ট্যাটাস আপডেট' : 'Payment Status Updated',
      language === 'bn' ? `অর্ডার #${orderId} এর পেমেন্ট "${paymentStatus === 'paid' ? 'পরিশোধিত (Paid)' : 'বকেয়া (Pending)'}" করা হয়েছে।` : `Order #${orderId} payment is now ${paymentStatus}.`
    );
  };

  const deleteOrder = (orderId: string) => {
    setOrders((prev) => prev.filter((o) => o.id !== orderId));
    showToast(
      language === 'bn' ? 'অর্ডার ডিলিট হয়েছে' : 'Order Deleted',
      language === 'bn' ? `অর্ডার #${orderId} মুছে ফেলা হয়েছে।` : `Order #${orderId} has been deleted.`,
      'info'
    );
  };

  const addManualOrder = (order: Order) => {
    setOrders((prev) => [order, ...prev]);
    showToast(
      language === 'bn' ? 'ম্যানুয়াল অর্ডার তৈরি হয়েছে' : 'Manual Order Created',
      language === 'bn' ? `অর্ডার #${order.id} তৈরি করা হয়েছে।` : `Order #${order.id} created.`
    );
  };

  const updateStoreSettings = (newSettings: Partial<StoreSettings>) => {
    setStoreSettings((prev) => ({ ...prev, ...newSettings }));
    showToast(
      language === 'bn' ? 'সেটিংস সংরক্ষিত হয়েছে' : 'Settings Saved',
      language === 'bn' ? 'দোকানের সেটিংস সফলভাবে আপডেট করা হয়েছে।' : 'Store settings saved successfully.'
    );
  };

  const resetToDefaultData = () => {
    setProducts(INITIAL_PRODUCTS);
    setOrders(initialMockOrders);
    setCoupons(initialCoupons);
    setStoreSettings(initialStoreSettings);
    localStorage.removeItem('sronebd_products_v2');
    localStorage.removeItem('sronebd_orders_v2');
    localStorage.removeItem('sronebd_coupons');
    localStorage.removeItem('sronebd_settings');
    showToast(
      language === 'bn' ? 'ডাটা রিসেট হয়েছে' : 'Data Reset',
      language === 'bn' ? 'স্টোরের প্রাথমিক ডেমো ডাটা পুনঃস্থাপন করা হয়েছে।' : 'Store sample data reset to default.',
      'info'
    );
  };

  const adminLogin = (passcode = 'admin123') => {
    if (passcode.trim() === 'admin123' || passcode.trim() === 'admin' || passcode.trim() === '1234') {
      setIsAdminLoggedIn(true);
      showToast(
        language === 'bn' ? 'অ্যাডমিন লগইন সফল!' : 'Admin Login Successful!',
        language === 'bn' ? 'স্বাগতম এস আর ওয়ান বিডি কন্ট্রোল প্যানেলে।' : 'Welcome to SR One BD Admin Portal.'
      );
      return true;
    } else {
      showToast(
        language === 'bn' ? 'ভুল পাসওয়ার্ড' : 'Incorrect Passcode',
        language === 'bn' ? 'সঠিক অ্যাডমিন পাসওয়ার্ড লিখুন (ডিফল্ট: admin123)' : 'Please use passcode: admin123',
        'error'
      );
      return false;
    }
  };

  const adminLogout = () => {
    setIsAdminLoggedIn(false);
    setActivePage('home');
    showToast(
      language === 'bn' ? 'অ্যাডমিন লগআউট' : 'Admin Logged Out',
      language === 'bn' ? 'অ্যাডমিন সেশন সমাপ্ত হয়েছে।' : 'Admin session ended.',
      'info'
    );
  };

  const loginUser = (phoneOrEmail: string) => {
    setIsLoggedIn(true);
    setUser((prev) => ({
      ...prev,
      phone: phoneOrEmail.includes('@') ? prev.phone : phoneOrEmail,
      email: phoneOrEmail.includes('@') ? phoneOrEmail : prev.email,
    }));
    showToast(
      language === 'bn' ? 'স্বাগতম!' : 'Welcome Back!',
      language === 'bn' ? 'সফলভাবে লগইন সম্পন্ন হয়েছে।' : 'You are now logged in.'
    );
  };

  const logoutUser = () => {
    setIsLoggedIn(false);
    showToast(
      language === 'bn' ? 'লগআউট সম্পন্ন' : 'Logged Out',
      language === 'bn' ? 'আপনার সেশন সমাপ্ত হয়েছে।' : 'You have been logged out.',
      'info'
    );
  };

  const updateProfile = (profileUpdate: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...profileUpdate }));
    showToast(
      language === 'bn' ? 'প্রোফাইল আপডেট হয়েছে' : 'Profile Updated',
      language === 'bn' ? 'আপনার তথ্য সফলভাবে সংরক্ষিত হয়েছে।' : 'Profile details updated.'
    );
  };

  return (
    <ShopContext.Provider
      value={{
        activePage,
        setActivePage,
        selectedProductId,
        setSelectedProductId,
        selectedProduct,
        openProductDetails,
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        duplicateProduct,
        selectedCategory,
        setSelectedCategory,
        selectedSubcategory,
        setSelectedSubcategory,
        searchQuery,
        setSearchQuery,
        language,
        setLanguage,
        formatPrice,
        cart,
        cartCount,
        cartSubtotal,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        appliedCoupon,
        couponDiscount,
        applyCoupon,
        removeCoupon,
        coupons,
        addCoupon,
        deleteCoupon,
        toggleCouponStatus,
        wishlist,
        wishlistCount,
        toggleWishlist,
        isInWishlist,
        quickViewProduct,
        setQuickViewProduct,
        orders,
        currentTrackingId,
        setCurrentTrackingId,
        placeOrder,
        getOrderById,
        updateOrderStatus,
        updateOrderPaymentStatus,
        deleteOrder,
        addManualOrder,
        storeSettings,
        updateStoreSettings,
        resetToDefaultData,
        isAdminLoggedIn,
        adminLogin,
        adminLogout,
        user,
        isLoggedIn,
        loginUser,
        logoutUser,
        updateProfile,
        toasts,
        showToast,
        removeToast,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
