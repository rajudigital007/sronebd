import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight, 
  Tag, 
  Sparkles,
  Truck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const CartDrawer: React.FC = () => {
  const { 
    cart, 
    cartCount, 
    cartSubtotal, 
    isCartDrawerOpen, 
    setIsCartDrawerOpen, 
    updateCartQuantity, 
    removeFromCart, 
    formatPrice, 
    appliedCoupon, 
    couponDiscount, 
    applyCoupon, 
    removeCoupon,
    setActivePage,
    language 
  } = useShop();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  const freeDeliveryThreshold = 2000;
  const remainingForFreeDelivery = Math.max(0, freeDeliveryThreshold - cartSubtotal);
  const freeDeliveryProgress = Math.min(100, (cartSubtotal / freeDeliveryThreshold) * 100);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput) return;
    const res = applyCoupon(couponInput);
    if (!res.success) {
      setCouponError(res.message);
    } else {
      setCouponError('');
      setCouponInput('');
    }
  };

  const handleCheckout = () => {
    setIsCartDrawerOpen(false);
    setActivePage('checkout');
  };

  const handleViewCart = () => {
    setIsCartDrawerOpen(false);
    setActivePage('cart');
  };

  if (!isCartDrawerOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsCartDrawerOpen(false)}
          className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity"
        />

        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-screen max-w-md bg-white shadow-2xl flex flex-col"
          >
            {/* Drawer Header */}
            <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#0f2744] text-white flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-extrabold text-slate-900 leading-none">
                    {language === 'bn' ? 'শপিং কার্ট' : 'Shopping Cart'}
                  </h2>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {cartCount} টি পণ্য যুক্ত আছে
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsCartDrawerOpen(false)}
                className="w-8 h-8 rounded-lg hover:bg-slate-200 text-slate-500 hover:text-slate-700 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Delivery Bar */}
            <div className="px-4 py-2.5 bg-rose-50/70 border-b border-rose-100">
              <div className="flex items-center justify-between text-xs font-semibold text-rose-900 mb-1.5">
                <span className="flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-rose-600" />
                  {remainingForFreeDelivery === 0 ? (
                    <span className="text-emerald-700 font-bold">অভিনন্দন! আপনি পাচ্ছেন ফ্রি ডেলিভারি 🎉</span>
                  ) : (
                    <span>ফ্রি ডেলিভারির জন্য আরও <strong>{formatPrice(remainingForFreeDelivery)}</strong> এর পণ্য নিন</span>
                  )}
                </span>
              </div>
              <div className="w-full h-1.5 bg-rose-200/80 rounded-full overflow-hidden">
                <div
                  className="h-full bg-rose-600 rounded-full transition-all duration-300"
                  style={{ width: `${freeDeliveryProgress}%` }}
                />
              </div>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 divide-y divide-slate-100">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                  <div className="w-20 h-20 rounded-2xl bg-slate-100 text-slate-300 flex items-center justify-center">
                    <ShoppingBag className="w-10 h-10" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-800">
                      {language === 'bn' ? 'আপনার কার্ট খালি' : 'Your cart is empty'}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 max-w-xs">
                      {language === 'bn' 
                        ? 'আপনার পছন্দের পণ্যগুলো কার্টে যুক্ত করুন এবং দেশব্যাপী ডেলিভারি সুবিধা উপভোগ করুন।'
                        : 'Explore our catalog and add your favorite items to cart.'}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setIsCartDrawerOpen(false);
                      setActivePage('shop');
                    }}
                    className="px-6 py-2.5 bg-[#0f2744] hover:bg-rose-600 text-white text-xs font-bold rounded-xl transition-colors shadow-sm"
                  >
                    {language === 'bn' ? 'শপিং শুরু করুন →' : 'Start Shopping →'}
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.product.id} className="pt-3 first:pt-0 flex gap-3 group">
                    <img
                      src={item.product.thumbnail}
                      alt={item.product.name}
                      className="w-18 h-18 sm:w-20 sm:h-20 object-cover rounded-xl border border-slate-200/80 flex-shrink-0"
                    />

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-1">
                          <h4 className="text-xs font-bold text-slate-800 line-clamp-2 leading-tight">
                            {language === 'bn' ? item.product.nameBn : item.product.name}
                          </h4>
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-slate-400 hover:text-rose-600 p-1 rounded-md transition-colors"
                            title="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div className="text-[11px] text-slate-400 mt-0.5">
                          {item.product.brand} • {formatPrice(item.product.price)}
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        {/* Quantity controls */}
                        <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
                          <button
                            onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                            className="p-1 px-2 text-slate-600 hover:bg-slate-200 transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-bold text-slate-800">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                            className="p-1 px-2 text-slate-600 hover:bg-slate-200 transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Item total */}
                        <span className="text-xs font-bold text-slate-900">
                          {formatPrice(item.product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary & Actions (only if cart is not empty) */}
            {cart.length > 0 && (
              <div className="p-4 sm:p-5 border-t border-slate-200 bg-slate-50/90 space-y-3.5">
                {/* Coupon Box */}
                {!appliedCoupon ? (
                  <form onSubmit={handleApplyCoupon} className="space-y-1">
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Tag className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={couponInput}
                          onChange={(e) => {
                            setCouponInput(e.target.value);
                            setCouponError('');
                          }}
                          placeholder="কুপন কোড (যেমন: SRONE10)"
                          className="w-full pl-8 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-xl uppercase font-mono focus:outline-none focus:border-rose-500"
                        />
                      </div>
                      <button
                        type="submit"
                        className="px-3.5 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-xl transition-colors"
                      >
                        প্রয়োগ
                      </button>
                    </div>
                    {couponError && <p className="text-[11px] text-rose-600 font-medium">{couponError}</p>}
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-500 pt-0.5">
                      <Sparkles className="w-3 h-3 text-rose-500" />
                      <span>অফার কুপন: <button type="button" onClick={() => setCouponInput('SRONE10')} className="font-mono font-bold text-rose-600 underline">SRONE10</button> (১০% ছাড়)</span>
                    </div>
                  </form>
                ) : (
                  <div className="flex items-center justify-between p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs">
                    <div className="flex items-center gap-2">
                      <Tag className="w-4 h-4 text-emerald-600" />
                      <div>
                        <span className="font-bold text-emerald-800 font-mono">{appliedCoupon}</span>
                        <span className="text-[11px] text-emerald-600 ml-1.5">(-{formatPrice(couponDiscount)})</span>
                      </div>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-xs text-rose-600 hover:text-rose-800 font-semibold"
                    >
                      বাতিল
                    </button>
                  </div>
                )}

                {/* Subtotals breakdown */}
                <div className="space-y-1.5 text-xs text-slate-600 pt-2 border-t border-slate-200/60">
                  <div className="flex justify-between">
                    <span>সাবটোটাল</span>
                    <span className="font-semibold text-slate-800">{formatPrice(cartSubtotal)}</span>
                  </div>
                  {couponDiscount > 0 && (
                    <div className="flex justify-between text-emerald-600 font-semibold">
                      <span>কুপন ছাড়</span>
                      <span>-{formatPrice(couponDiscount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>ডেলিভারি চার্জ</span>
                    <span className="font-semibold text-slate-800">
                      {remainingForFreeDelivery === 0 ? (
                        <span className="text-emerald-600 font-bold">ফ্রি (৳০)</span>
                      ) : (
                        'চেকআউটে নির্ধারিত হবে'
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-extrabold text-slate-900 pt-2 border-t border-slate-200">
                    <span>সর্বমোট (আনুমানিক)</span>
                    <span className="text-rose-600 font-black text-base">
                      {formatPrice(Math.max(0, cartSubtotal - couponDiscount))}
                    </span>
                  </div>
                </div>

                {/* Buttons */}
                <div className="space-y-2 pt-1">
                  <button
                    onClick={handleCheckout}
                    className="w-full py-3 bg-[#0f2744] hover:bg-rose-600 text-white font-bold text-xs sm:text-sm rounded-xl flex items-center justify-center gap-2 transition-all shadow-md active:scale-98"
                  >
                    <span>{language === 'bn' ? 'চেকআউট সম্পন্ন করুন' : 'Proceed to Checkout'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={handleViewCart}
                    className="w-full py-2.5 bg-slate-200/80 hover:bg-slate-300 text-slate-800 font-bold text-xs rounded-xl transition-colors"
                  >
                    {language === 'bn' ? 'সম্পূর্ণ কার্ট পেজ দেখুন' : 'View Full Cart'}
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
