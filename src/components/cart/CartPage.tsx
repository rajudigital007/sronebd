import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  ArrowLeft, 
  Tag, 
  Truck, 
  ShieldCheck,
  Sparkles
} from 'lucide-react';

export const CartPage: React.FC = () => {
  const { 
    cart, 
    cartCount, 
    cartSubtotal, 
    updateCartQuantity, 
    removeFromCart, 
    clearCart,
    formatPrice, 
    appliedCoupon, 
    couponDiscount, 
    applyCoupon, 
    removeCoupon,
    setActivePage,
    language 
  } = useShop();

  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState('');

  const freeDeliveryThreshold = 2000;
  const remainingForFreeDelivery = Math.max(0, freeDeliveryThreshold - cartSubtotal);
  const freeDeliveryProgress = Math.min(100, (cartSubtotal / freeDeliveryThreshold) * 100);

  // Delivery charge estimator
  const estimatedDelivery = cartSubtotal >= freeDeliveryThreshold ? 0 : 60;
  const grandTotal = Math.max(0, cartSubtotal - couponDiscount + estimatedDelivery);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode) return;
    const res = applyCoupon(couponCode);
    if (!res.success) {
      setCouponError(res.message);
    } else {
      setCouponError('');
      setCouponCode('');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 bg-slate-100 rounded-3xl flex items-center justify-center mx-auto text-slate-400 mb-4">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h2 className="text-xl font-bold text-slate-800">আপনার কার্ট বর্তমানে খালি</h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-sm mx-auto">
          আমাদের সেরা কালেকশন থেকে আপনার পছন্দের প্রোডাক্ট বাছাই করুন।
        </p>
        <button
          onClick={() => setActivePage('shop')}
          className="mt-6 px-8 py-3 bg-[#0f2744] hover:bg-rose-600 text-white text-xs sm:text-sm font-bold rounded-xl shadow-md transition-colors"
        >
          শপিং শুরু করুন →
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Title */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {language === 'bn' ? 'শপিং কার্ট' : 'Shopping Cart'}
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            মোট <strong>{cartCount}</strong> টি পণ্য আপনার ব্যাগে সংরক্ষিত রয়েছে
          </p>
        </div>
        <button
          onClick={clearCart}
          className="text-xs font-semibold text-rose-600 hover:underline flex items-center gap-1"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>কার্ট খালি করুন</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* ========================================================================= */}
        {/* Left Column: Cart Table (8 cols on lg) */}
        {/* ========================================================================= */}
        <div className="lg:col-span-8 space-y-4">
          
          {/* Free Shipping Alert Bar */}
          <div className="bg-rose-50 border border-rose-200/80 p-4 rounded-2xl">
            <div className="flex items-center justify-between text-xs font-bold text-rose-950 mb-1.5">
              <span className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-rose-600" />
                {remainingForFreeDelivery === 0 ? (
                  <span className="text-emerald-700">অভিনন্দন! আপনি পাচ্ছেন ফ্রি হোম ডেলিভারি 🎉</span>
                ) : (
                  <span>ফ্রি ডেলিভারি পেতে আরও <strong>{formatPrice(remainingForFreeDelivery)}</strong> এর পণ্য যোগ করুন</span>
                )}
              </span>
              <span>{Math.round(freeDeliveryProgress)}%</span>
            </div>
            <div className="w-full h-2 bg-rose-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-rose-600 rounded-full transition-all duration-300"
                style={{ width: `${freeDeliveryProgress}%` }}
              />
            </div>
          </div>

          {/* Cart Table Container */}
          <div className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-xs">
            <div className="divide-y divide-slate-100">
              {cart.map((item) => (
                <div key={item.product.id} className="p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  {/* Product Info */}
                  <div className="flex items-center gap-4 min-w-0 flex-1">
                    <img
                      src={item.product.thumbnail}
                      alt={item.product.name}
                      className="w-18 h-18 sm:w-20 sm:h-20 object-cover rounded-2xl border border-slate-100 flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="text-[11px] font-semibold text-slate-400">
                        {item.product.brand} • SKU: {item.product.sku}
                      </span>
                      <h3 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug line-clamp-2 mt-0.5">
                        {language === 'bn' ? item.product.nameBn : item.product.name}
                      </h3>
                      <div className="text-xs font-extrabold text-rose-600 mt-1">
                        {formatPrice(item.product.price)}
                      </div>
                    </div>
                  </div>

                  {/* Quantity and Subtotal */}
                  <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                    {/* Stepper */}
                    <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                        className="p-2 text-slate-600 hover:bg-slate-200 transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-bold text-slate-900">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                        className="p-2 text-slate-600 hover:bg-slate-200 transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Subtotal */}
                    <div className="text-right min-w-[70px]">
                      <span className="text-sm font-black text-slate-900">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>

                    {/* Remove */}
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-slate-400 hover:text-rose-600 p-1.5 rounded-lg hover:bg-rose-50 transition-colors"
                      title="পণ্যটি মুছে ফেলুন"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Continue Shopping button */}
          <div className="pt-2">
            <button
              onClick={() => setActivePage('shop')}
              className="inline-flex items-center gap-2 text-xs font-bold text-[#0f2744] hover:text-rose-600 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>আরও পণ্য যুক্ত করতে শপে ফিরুন</span>
            </button>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* Right Column: Order Summary (4 cols on lg) */}
        {/* ========================================================================= */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-5 sticky top-24">
            <h2 className="text-base font-extrabold text-slate-900 pb-3 border-b border-slate-100">
              অর্ডার সামারি (Order Summary)
            </h2>

            {/* Coupon Application Box */}
            <div>
              {!appliedCoupon ? (
                <form onSubmit={handleApplyCoupon} className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 block">ডিসকাউন্ট কুপন</label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={couponCode}
                        onChange={(e) => {
                          setCouponCode(e.target.value);
                          setCouponError('');
                        }}
                        placeholder="কুপন লিখুন"
                        className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs uppercase font-mono focus:outline-none focus:bg-white focus:border-rose-500"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#0f2744] hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-colors"
                    >
                      প্রয়োগ
                    </button>
                  </div>
                  {couponError && <p className="text-[11px] text-rose-600">{couponError}</p>}
                </form>
              ) : (
                <div className="flex items-center justify-between p-3 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs">
                  <div className="flex items-center gap-2">
                    <Tag className="w-4 h-4 text-emerald-600" />
                    <div>
                      <span className="font-bold text-emerald-800 font-mono">{appliedCoupon}</span>
                      <span className="text-[11px] text-emerald-600 block">১০% বিশেষ ডিসকাউন্ট</span>
                    </div>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-xs text-rose-600 hover:underline font-bold"
                  >
                    বাতিল
                  </button>
                </div>
              )}
            </div>

            {/* Cost Breakdown */}
            <div className="space-y-2.5 text-xs text-slate-600 pt-3 border-t border-slate-100">
              <div className="flex justify-between">
                <span>পণ্যসমূহের মূল্য (Subtotal):</span>
                <span className="font-bold text-slate-800">{formatPrice(cartSubtotal)}</span>
              </div>

              {couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>কুপন ছাড় (Discount):</span>
                  <span>-{formatPrice(couponDiscount)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>ডেলিভারি চার্জ (ঢাকা সিটি):</span>
                <span className="font-bold text-slate-800">
                  {estimatedDelivery === 0 ? (
                    <span className="text-emerald-600">ফ্রি (৳০)</span>
                  ) : (
                    formatPrice(estimatedDelivery)
                  )}
                </span>
              </div>

              <div className="flex justify-between text-base font-extrabold text-slate-900 pt-3 border-t border-slate-200">
                <span>সর্বমোট পরিশোধযোগ্য:</span>
                <span className="text-rose-600 text-lg font-black">{formatPrice(grandTotal)}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={() => setActivePage('checkout')}
              className="w-full py-4 bg-rose-600 hover:bg-rose-500 active:scale-98 text-white font-bold text-sm rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-rose-900/20 transition-all cursor-pointer"
            >
              <span>{language === 'bn' ? 'চেকআউট সম্পন্ন করুন' : 'Proceed to Checkout'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Guarantee badge */}
            <div className="flex items-center justify-center gap-2 text-xs text-slate-500 pt-1">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>১০০% নিরাপদ চেকআউট ও পেমেন্ট</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
