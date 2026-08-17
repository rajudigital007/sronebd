import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { BD_DIVISIONS } from '../../data/locations';
import { 
  ShieldCheck, 
  Truck, 
  CreditCard, 
  CheckCircle2, 
  MapPin, 
  Phone, 
  User, 
  Sparkles, 
  ArrowRight,
  ShoppingBag,
  ExternalLink
} from 'lucide-react';
import { Order } from '../../types';

export const CheckoutPage: React.FC = () => {
  const { 
    cart, 
    cartSubtotal, 
    couponDiscount, 
    appliedCoupon,
    formatPrice, 
    placeOrder, 
    clearCart,
    setActivePage, 
    user,
    language 
  } = useShop();

  // Form states
  const [fullName, setFullName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [altPhone, setAltPhone] = useState('');
  const [selectedDivision, setSelectedDivision] = useState('Dhaka');
  const [selectedDistrict, setSelectedDistrict] = useState('Dhaka City / District');
  const [upazila, setUpazila] = useState('');
  const [fullAddress, setFullAddress] = useState(user?.addresses?.[0]?.address || '');
  const [orderNotes, setOrderNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'bkash' | 'nagad' | 'card'>('cod');
  const [deliveryZone, setDeliveryZone] = useState<'inside_dhaka' | 'outside_dhaka'>('inside_dhaka');

  // Success state
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const isFreeDelivery = cartSubtotal >= 2000;
  const deliveryCharge = isFreeDelivery ? 0 : deliveryZone === 'inside_dhaka' ? 60 : 120;
  const totalAmount = Math.max(0, cartSubtotal - couponDiscount + deliveryCharge);

  // Available districts for selected division
  const currentDivisionObj = BD_DIVISIONS.find((d) => d.name === selectedDivision);
  const districtList = currentDivisionObj ? currentDivisionObj.districts : [];

  const handleDivisionChange = (divName: string) => {
    setSelectedDivision(divName);
    const divObj = BD_DIVISIONS.find((d) => d.name === divName);
    if (divObj && divObj.districts.length > 0) {
      setSelectedDistrict(divObj.districts[0].name);
    }
    if (divName === 'Dhaka') {
      setDeliveryZone('inside_dhaka');
    } else {
      setDeliveryZone('outside_dhaka');
    }
  };

  const validateForm = () => {
    const errs: { [key: string]: string } = {};
    if (!fullName.trim()) errs.fullName = 'আপনার সম্পূর্ণ নাম লিখুন';
    if (!phone.trim()) {
      errs.phone = 'সঠিক মোবাইল নম্বর লিখুন';
    } else if (!/^01[3-9]\d{8}$/.test(phone.replace(/[^0-9]/g, ''))) {
      errs.phone = '১১ ডিজিটের সঠিক মোবাইল নম্বর দিন (যেমন: 01712345678)';
    }
    if (!fullAddress.trim()) errs.fullAddress = 'সম্পূর্ণ ডেলিভারি ঠিকানা লিখুন (বাসা/রোড/এলাকা)';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    if (cart.length === 0) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const newOrder = placeOrder({
        items: [...cart],
        subtotal: cartSubtotal,
        deliveryCharge,
        discount: couponDiscount,
        total: totalAmount,
        customerInfo: {
          fullName,
          phone,
          email: user?.email || 'customer@sronebd.com',
          division: selectedDivision,
          district: selectedDistrict,
          upazila: upazila || selectedDistrict,
          address: fullAddress,
          note: orderNotes || undefined,
        },
        deliveryMethod: 'home',
        paymentMethod,
        paymentStatus: paymentMethod === 'cod' ? 'pending' : 'paid',
      });

      setCompletedOrder(newOrder);
      setIsSubmitting(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 800);
  };

  // If order was successfully completed
  if (completedOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-lg text-center space-y-6">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-12 h-12" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold text-rose-600 uppercase tracking-widest">
              ORDER CONFIRMED
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              ধন্যবাদ! আপনার অর্ডারটি সফলভাবে গ্রহণ করা হয়েছে
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
              আমাদের কাস্টমার কেয়ার টিম শীঘ্রই আপনার সাথে যোগাযোগ করবে এবং পণ্যটি দ্রুত আপনার ঠিকানায় পৌঁছে দেওয়া হবে।
            </p>
          </div>

          {/* Order Details Badge */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 text-left space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
              <div>
                <span className="text-xs text-slate-400 block">অর্ডার আইডি:</span>
                <span className="text-base font-black text-rose-600 font-mono">{completedOrder.id}</span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block">ট্র্যাকিং নম্বর:</span>
                <span className="text-xs font-bold text-slate-800 font-mono">{completedOrder.trackingNumber}</span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block">পেমেন্ট মেথড:</span>
                <span className="text-xs font-bold text-slate-800 uppercase">{completedOrder.paymentMethod}</span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block">মোট প্রদেয়:</span>
                <span className="text-base font-black text-slate-900">{formatPrice(completedOrder.total)}</span>
              </div>
            </div>

            {/* Delivery address overview */}
            <div className="text-xs text-slate-600 space-y-1">
              <p><strong>প্রাপক:</strong> {completedOrder.customerInfo.fullName} ({completedOrder.customerInfo.phone})</p>
              <p><strong>ঠিকানা:</strong> {completedOrder.customerInfo.address}, {completedOrder.customerInfo.district}, {completedOrder.customerInfo.division}</p>
              <p><strong>আনুমানিক ডেলিভারি:</strong> {completedOrder.estimatedDelivery}</p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={() => setActivePage('tracking')}
              className="flex-1 py-3.5 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs sm:text-sm rounded-xl flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <span>অর্ডার ট্র্যাক করুন (Track Order)</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setActivePage('home')}
              className="flex-1 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs sm:text-sm rounded-xl transition-colors cursor-pointer"
            >
              হোম পেজে ফিরে যান
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-xl font-bold text-slate-800">চেকআউট করার জন্য কার্টে কোনো পণ্য নেই</h2>
        <button
          onClick={() => setActivePage('shop')}
          className="mt-4 px-6 py-2.5 bg-[#0f2744] text-white text-xs font-bold rounded-xl"
        >
          শপে যান
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Title */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          {language === 'bn' ? 'চেকআউট ও ডেলিভারি' : 'Checkout & Shipping'}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          অনুগ্রহ করে আপনার সঠিক ডেলিভারি ঠিকানা এবং তথ্য প্রদান করুন।
        </p>
      </div>

      <form onSubmit={handlePlaceOrder}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* ========================================================================= */}
          {/* Left: Customer Information & Delivery Address (7 cols on lg) */}
          {/* ========================================================================= */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Step 1: Customer Contact */}
            <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-7 shadow-xs space-y-4">
              <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100 font-extrabold text-sm sm:text-base text-slate-900">
                <div className="w-6 h-6 rounded-full bg-[#0f2744] text-white flex items-center justify-center text-xs">
                  ১
                </div>
                <span>কাস্টমার তথ্য ও যোগাযোগ</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    আপনার সম্পূর্ণ নাম <span className="text-rose-600">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="যেমন: মোঃ কামরুল ইসলাম"
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:bg-white focus:border-rose-500"
                    />
                  </div>
                  {errors.fullName && <p className="text-[11px] text-rose-600 mt-1">{errors.fullName}</p>}
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    মোবাইল নম্বর <span className="text-rose-600">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="017XXXXXXXX"
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:bg-white focus:border-rose-500 font-mono"
                    />
                  </div>
                  {errors.phone && <p className="text-[11px] text-rose-600 mt-1">{errors.phone}</p>}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">
                  বিকল্প ফোন নম্বর (ঐচ্ছিক)
                </label>
                <input
                  type="tel"
                  value={altPhone}
                  onChange={(e) => setAltPhone(e.target.value)}
                  placeholder="অন্য কোনো নম্বর থাকলে লিখুন"
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:bg-white focus:border-rose-500 font-mono"
                />
              </div>
            </div>

            {/* Step 2: Delivery Location & Address */}
            <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-7 shadow-xs space-y-4">
              <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100 font-extrabold text-sm sm:text-base text-slate-900">
                <div className="w-6 h-6 rounded-full bg-[#0f2744] text-white flex items-center justify-center text-xs">
                  ২
                </div>
                <span>ডেলিভারি ঠিকানা ও লোকেশন</span>
              </div>

              {/* Division and District */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    বিভাগ (Division) <span className="text-rose-600">*</span>
                  </label>
                  <select
                    value={selectedDivision}
                    onChange={(e) => handleDivisionChange(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:bg-white focus:border-rose-500 cursor-pointer"
                  >
                    {BD_DIVISIONS.map((d) => (
                      <option key={d.name} value={d.name}>
                        {d.nameBn} ({d.name})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    জেলা (District) <span className="text-rose-600">*</span>
                  </label>
                  <select
                    value={selectedDistrict}
                    onChange={(e) => setSelectedDistrict(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:bg-white focus:border-rose-500 cursor-pointer"
                  >
                    {districtList.map((dist, idx) => (
                      <option key={idx} value={dist.name}>
                        {dist.nameBn} ({dist.name})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Full Detailed Address */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  বিস্তারিত ঠিকানা (বাসা নং, রোড নং, এলাকা) <span className="text-rose-600">*</span>
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <textarea
                    rows={2}
                    value={fullAddress}
                    onChange={(e) => setFullAddress(e.target.value)}
                    placeholder="যেমন: বাড়ি # ১২, রোড # ৪, সেক্টর # ৭, উত্তরা, ঢাকা"
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:bg-white focus:border-rose-500 font-sans"
                  />
                </div>
                {errors.fullAddress && <p className="text-[11px] text-rose-600 mt-1">{errors.fullAddress}</p>}
              </div>

              {/* Delivery Zone Selection */}
              <div className="pt-2">
                <label className="text-xs font-bold text-slate-700 block mb-2">ডেলিভারি এরিয়া</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label
                    className={`flex items-center justify-between p-3.5 rounded-2xl border cursor-pointer transition-all ${
                      deliveryZone === 'inside_dhaka'
                        ? 'border-rose-500 bg-rose-50/50'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <input
                        type="radio"
                        name="deliveryZone"
                        checked={deliveryZone === 'inside_dhaka'}
                        onChange={() => setDeliveryZone('inside_dhaka')}
                        className="text-rose-600 focus:ring-rose-500"
                      />
                      <div>
                        <span className="text-xs font-bold text-slate-900 block">ঢাকা সিটির ভেতর</span>
                        <span className="text-[11px] text-slate-500">২৪-৪৮ ঘণ্টা সময়</span>
                      </div>
                    </div>
                    <span className="text-xs font-black text-rose-600">
                      {isFreeDelivery ? 'ফ্রি' : '৳৬০'}
                    </span>
                  </label>

                  <label
                    className={`flex items-center justify-between p-3.5 rounded-2xl border cursor-pointer transition-all ${
                      deliveryZone === 'outside_dhaka'
                        ? 'border-rose-500 bg-rose-50/50'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <input
                        type="radio"
                        name="deliveryZone"
                        checked={deliveryZone === 'outside_dhaka'}
                        onChange={() => setDeliveryZone('outside_dhaka')}
                        className="text-rose-600 focus:ring-rose-500"
                      />
                      <div>
                        <span className="text-xs font-bold text-slate-900 block">ঢাকার বাইরে (সারাদেশ)</span>
                        <span className="text-[11px] text-slate-500">২-৪ কার্যদিবস</span>
                      </div>
                    </div>
                    <span className="text-xs font-black text-rose-600">
                      {isFreeDelivery ? 'ফ্রি' : '৳১২০'}
                    </span>
                  </label>
                </div>
              </div>

              {/* Order Notes */}
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">
                  ডেলিভারির জন্য কোনো বিশেষ নির্দেশনা (ঐচ্ছিক)
                </label>
                <input
                  type="text"
                  value={orderNotes}
                  onChange={(e) => setOrderNotes(e.target.value)}
                  placeholder="যেমন: কল দিয়ে ডেলিভারি করবেন"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:bg-white focus:border-rose-500"
                />
              </div>
            </div>

            {/* Step 3: Payment Method */}
            <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-7 shadow-xs space-y-4">
              <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100 font-extrabold text-sm sm:text-base text-slate-900">
                <div className="w-6 h-6 rounded-full bg-[#0f2744] text-white flex items-center justify-center text-xs">
                  ৩
                </div>
                <span>পেমেন্ট মেথড নির্বাচন করুন</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* COD */}
                <label
                  className={`p-4 rounded-2xl border cursor-pointer flex items-start gap-3 transition-all ${
                    paymentMethod === 'cod'
                      ? 'border-rose-500 bg-rose-50/60 shadow-xs'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                    className="text-rose-600 focus:ring-rose-500 mt-1"
                  />
                  <div>
                    <div className="flex items-center gap-1.5 font-bold text-xs text-slate-900">
                      <span>ক্যাশ অন ডেলিভারি (COD)</span>
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-semibold">সবচেয়ে জনপ্রিয়</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1">
                      পণ্য হাতে পেয়ে মূল্য পরিশোধ করুন। কোনো অগ্রিম পেমেন্ট নেই।
                    </p>
                  </div>
                </label>

                {/* bKash */}
                <label
                  className={`p-4 rounded-2xl border cursor-pointer flex items-start gap-3 transition-all ${
                    paymentMethod === 'bkash'
                      ? 'border-pink-500 bg-pink-50/60 shadow-xs'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'bkash'}
                    onChange={() => setPaymentMethod('bkash')}
                    className="text-pink-600 focus:ring-pink-500 mt-1"
                  />
                  <div>
                    <div className="flex items-center gap-1.5 font-bold text-xs text-pink-700">
                      <span>বিকাশ (bKash Online)</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1">
                      বিকাশ মার্চেন্ট গেটওয়ে দিয়ে সহজে সরাসরি পেমেন্ট করুন।
                    </p>
                  </div>
                </label>

                {/* Nagad */}
                <label
                  className={`p-4 rounded-2xl border cursor-pointer flex items-start gap-3 transition-all ${
                    paymentMethod === 'nagad'
                      ? 'border-orange-500 bg-orange-50/60 shadow-xs'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'nagad'}
                    onChange={() => setPaymentMethod('nagad')}
                    className="text-orange-600 focus:ring-orange-500 mt-1"
                  />
                  <div>
                    <div className="flex items-center gap-1.5 font-bold text-xs text-orange-700">
                      <span>নগদ (Nagad Online)</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1">
                      নগদ মোবাইল অ্যাকাউন্টের মাধ্যমে দ্রুত পেমেন্ট সুবিধা।
                    </p>
                  </div>
                </label>

                {/* Card */}
                <label
                  className={`p-4 rounded-2xl border cursor-pointer flex items-start gap-3 transition-all ${
                    paymentMethod === 'card'
                      ? 'border-blue-500 bg-blue-50/60 shadow-xs'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'card'}
                    onChange={() => setPaymentMethod('card')}
                    className="text-blue-600 focus:ring-blue-500 mt-1"
                  />
                  <div>
                    <div className="flex items-center gap-1.5 font-bold text-xs text-blue-700">
                      <span>ভিসা / মাস্টারকার্ড</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1">
                      যেকোনো বাংলাদেশি ব্যাংকের ডেবিট বা ক্রেডিট কার্ড।
                    </p>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* Right: Order Summary & Place Order Button (5 cols on lg) */}
          {/* ========================================================================= */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-5 sticky top-24">
              <h2 className="text-base font-extrabold text-slate-900 pb-3 border-b border-slate-100">
                আপনার অর্ডার ({cart.length} টি আইটেম)
              </h2>

              {/* Items List */}
              <div className="max-h-60 overflow-y-auto space-y-3 pr-1 divide-y divide-slate-100">
                {cart.map((item) => (
                  <div key={item.product.id} className="pt-3 first:pt-0 flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={item.product.thumbnail}
                        alt={item.product.name}
                        className="w-12 h-12 rounded-xl object-cover border border-slate-100 flex-shrink-0"
                      />
                      <div className="min-w-0">
                        <h4 className="font-bold text-slate-800 truncate">
                          {language === 'bn' ? item.product.nameBn : item.product.name}
                        </h4>
                        <span className="text-[11px] text-slate-400">
                          {formatPrice(item.product.price)} × {item.quantity}
                        </span>
                      </div>
                    </div>
                    <span className="font-bold text-slate-900 flex-shrink-0">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Cost Calculations */}
              <div className="space-y-2.5 text-xs text-slate-600 pt-3 border-t border-slate-100">
                <div className="flex justify-between">
                  <span>পণ্যসমূহের মূল্য (Subtotal):</span>
                  <span className="font-bold text-slate-800">{formatPrice(cartSubtotal)}</span>
                </div>

                {couponDiscount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-bold">
                    <span>কুপন ছাড় ({appliedCoupon}):</span>
                    <span>-{formatPrice(couponDiscount)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>ডেলিভারি চার্জ:</span>
                  <span className="font-bold text-slate-800">
                    {deliveryCharge === 0 ? (
                      <span className="text-emerald-600">ফ্রি (৳০)</span>
                    ) : (
                      formatPrice(deliveryCharge)
                    )}
                  </span>
                </div>

                <div className="flex justify-between text-base font-extrabold text-slate-900 pt-3 border-t border-slate-200">
                  <span>সর্বমোট পরিশোধযোগ্য:</span>
                  <span className="text-rose-600 text-lg font-black">{formatPrice(totalAmount)}</span>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-rose-600 hover:bg-rose-500 active:scale-98 text-white font-bold text-sm sm:text-base rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-rose-900/20 transition-all cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>অর্ডার প্রসেস হচ্ছে...</span>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    <span>{language === 'bn' ? 'অর্ডার কনফার্ম করুন (Place Order)' : 'Place Order'}</span>
                  </>
                )}
              </button>

              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/80 text-[11px] text-slate-500 text-center space-y-1">
                <p>🔒 আপনার অর্ডার সুরক্ষিত ও এনক্রিপ্টেড।</p>
                <p>অর্ডার সংক্রান্ত কোনো সমস্যায় কল করুন: <strong>০১৭১২-৩৪৫৬৭৮</strong></p>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
