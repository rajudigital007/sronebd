import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { 
  Truck, 
  Search, 
  MapPin, 
  Calculator, 
  ShieldCheck, 
  Clock, 
  Package, 
  CheckCircle2, 
  PhoneCall, 
  ExternalLink,
  Info,
  BadgePercent,
  Sparkles,
  ArrowRight,
  RefreshCw,
  Box,
  Building,
  Navigation,
  CheckCircle,
  HelpCircle
} from 'lucide-react';
import { Order } from '../../types';

export const CourierPage: React.FC = () => {
  const { orders, formatPrice, language, setActivePage, storeSettings } = useShop();

  // Calculator states
  const [destination, setDestination] = useState<'dhaka_inside' | 'dhaka_sub' | 'division' | 'district_upazila'>('dhaka_inside');
  const [weightKg, setWeightKg] = useState<number>(1);
  const [deliverySpeed, setDeliverySpeed] = useState<'regular' | 'express'>('regular');
  const [paymentType, setPaymentType] = useState<'cod' | 'prepaid'>('cod');
  const [productValue, setProductValue] = useState<number>(1500);

  // Tracking query states
  const [trackingQuery, setTrackingQuery] = useState('');
  const [searchedOrder, setSearchedOrder] = useState<Order | null>(orders[0] || null);
  const [searchFeedback, setSearchFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Rate calculation logic
  const calculateRate = () => {
    let base = 70;
    let days = '২৪-৪৮ ঘণ্টা (১-২ দিন)';
    let areaName = 'ঢাকা সিটি কর্পোরেশন এলাকা';

    if (destination === 'dhaka_inside') {
      base = deliverySpeed === 'express' ? 140 : 70;
      days = deliverySpeed === 'express' ? 'একই দিন (Same Day / ১২-২৪ ঘণ্টা)' : '২৪-৪৮ ঘণ্টা (১-২ দিন)';
      areaName = 'ঢাকা সিটি কর্পোরেশন';
    } else if (destination === 'dhaka_sub') {
      base = deliverySpeed === 'express' ? 160 : 100;
      days = '২৪-৪৮ ঘণ্টা';
      areaName = 'ঢাকা উপশহর (সাভার, গাজীপুর, কেরানীগঞ্জ, নারায়ণগঞ্জ)';
    } else if (destination === 'division') {
      base = 120;
      days = '৪৮-৭২ ঘণ্টা (২-৩ দিন)';
      areaName = 'বিভাগীয় প্রধান শহর (চট্টগ্রাম, সিলেট, রাজশাহী, খুলনা, ইত্যাদি)';
    } else {
      base = 130;
      days = '৪৮-৭২ ঘণ্টা (২-৩ দিন)';
      areaName = 'সকল জেলা সদর ও উপজেলা পর্যায়';
    }

    // Weight charge: First 1kg base, +৳20 per extra kg
    const extraWeight = Math.max(0, weightKg - 1);
    const weightCharge = Math.ceil(extraWeight) * 20;

    // COD Charge: 1% for COD if outside dhaka, 0 for prepaid
    const codCharge = paymentType === 'cod' && destination !== 'dhaka_inside' ? Math.round(productValue * 0.01) : 0;

    const isFree = productValue >= storeSettings.freeDeliveryThreshold;
    const finalDeliveryCharge = isFree ? 0 : base + weightCharge + codCharge;

    return {
      base,
      weightCharge,
      codCharge,
      total: finalDeliveryCharge,
      days,
      areaName,
      isFree,
    };
  };

  const rateResult = calculateRate();

  // Search Consignment / Order
  const handleTrackingSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingQuery.trim()) return;

    const term = trackingQuery.trim().toUpperCase();
    const found = orders.find(
      (o) =>
        o.id.toUpperCase() === term ||
        o.customerInfo.phone.includes(term) ||
        (o.trackingNumber && o.trackingNumber.toUpperCase().includes(term))
    );

    if (found) {
      setSearchedOrder(found);
      setSearchFeedback({ type: 'success', message: 'অর্ডার এবং কুরিয়ার কনসাইনমেন্ট ট্র্যাক পাওয়া গেছে!' });
    } else {
      // Simulate live lookup for demo parcel
      if (term.startsWith('STEAD') || term.startsWith('PTH') || term.startsWith('REDX')) {
        setSearchFeedback({
          type: 'success',
          message: `কুরিয়ার কনসাইনমেন্ট "${term}" বর্তমানে ট্রানজিটে রয়েছে (Steadfast Courier Hub)।`,
        });
      } else {
        setSearchFeedback({
          type: 'error',
          message: `"${trackingQuery}" দিয়ে কোনো কনসাইনমেন্ট বা অর্ডার পাওয়া যায়নি। সঠিক অর্ডার আইডি বা মোবাইল নম্বর দিন।`,
        });
      }
    }
  };

  const courierPartners = [
    {
      name: 'Steadfast Courier',
      nameBn: 'স্টেডফাস্ট কুরিয়ার (প্রধান পার্টনার)',
      logo: '🚚',
      badge: 'Official Primary',
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      coverage: '৬৪ জেলা ও ৪৯০+ থানা',
      speed: '২৪-৭২ ঘণ্টা',
      features: ['রিয়েল-টাইম SMS আপডেট', 'হোম ডেলিভারি', 'ওটিপি ডেলিভারি ভেরিফিকেশন'],
      hotline: '09678-045045',
      website: 'https://steadfast.com.bd',
    },
    {
      name: 'Pathao Courier',
      nameBn: 'পাঠাও কুরিয়ার',
      logo: '⚡',
      badge: 'Express Partner',
      badgeColor: 'bg-rose-100 text-rose-800 border-rose-300',
      coverage: 'ঢাকা ও প্রধান শহরসমূহ',
      speed: 'সেম ডে ও নেক্সট ডে',
      features: ['দ্রুততম ঢাকা সিটি ডেলিভারি', 'লাইভ রাইডার জিপিএস', 'ইনস্ট্যান্ট ক্যাশলেস পে'],
      hotline: '09678-100800',
      website: 'https://pathao.com',
    },
    {
      name: 'RedX Logistics',
      nameBn: 'রেডএক্স লজিস্টিকস',
      logo: '📦',
      badge: 'Nationwide Partner',
      badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
      coverage: 'সমগ্র বাংলাদেশ',
      speed: '২-৩ কার্যদিবস',
      features: ['ডোরস্টেপ রিটার্ন কালেকশন', 'লার্জ ভলিউম হ্যান্ডলিং', 'স্মার্ট ড্যাশবোর্ড'],
      hotline: '09610-007339',
      website: 'https://redx.com.bd',
    },
    {
      name: 'Paperfly / Sundarban',
      nameBn: 'পেপারফ্লাই ও সুন্দরবন',
      logo: '🏢',
      badge: 'Remote Coverage',
      badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
      coverage: 'রিমোট ইউনিয়ন ও চর অঞ্চল',
      speed: '৩-৫ কার্যদিবস',
      features: ['প্রত্যন্ত অঞ্চলে শাখা পিকআপ', 'হেভি প্রোডাক্ট ডেলিভারি', 'বিশ্বস্ত সেবা'],
      hotline: '09666-774433',
      website: 'https://paperfly.com.bd',
    },
  ];

  return (
    <div className="bg-slate-50/60 min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Page Hero Banner */}
        <div className="relative rounded-3xl bg-gradient-to-br from-[#0a192f] via-[#0f2744] to-[#1e3a5f] text-white p-6 sm:p-10 shadow-xl overflow-hidden mb-10 border border-slate-700/50">
          <div className="absolute right-0 top-0 translate-x-12 -translate-y-8 w-96 h-96 bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-rose-500/20 text-rose-300 border border-rose-500/30 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
              <Truck className="w-3.5 h-3.5" />
              <span>SR ONE BD কুরিয়ার & ডেলিভারি হাব</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              সারা বাংলাদেশে দ্রুত ও বিশ্বস্ত <span className="text-rose-400">হোম ডেলিভারি সার্ভিস</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
              Steadfast Courier এবং Pathao Express-এর সহযোগিতায় ৬৪ জেলা ও ৪৯০+ উপজেলায় দ্রুততম সময়ে নিরাপদ ক্যাশ অন ডেলিভারি (COD)।
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-300">
              <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>ঢাকা সিটিতে ২৪-৪৮ ঘণ্টা</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>সারা দেশে ২-৩ কার্যদিবস</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700">
                <BadgePercent className="w-4 h-4 text-rose-400" />
                <span>৳২,৫০০+ অর্ডারে ১০০% ফ্রি ডেলিভারি</span>
              </div>
            </div>
          </div>
        </div>

        {/* Live Courier Search & Tracker Box */}
        <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-8 shadow-xs mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-2">
                <Search className="w-5 h-5 text-rose-600" />
                <h2 className="text-lg sm:text-xl font-black text-slate-900">
                  কুরিয়ার পার্সেল ও কনসাইনমেন্ট লাইভ ট্র্যাকিং
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                আপনার অর্ডার আইডি (যেমন: <span className="font-mono text-slate-700 font-bold">SR-10024</span>) অথবা কুরিয়ার কনসাইনমেন্ট আইডি দিয়ে তাৎক্ষণিক স্ট্যাটাস জানুন।
              </p>
            </div>

            <div className="text-right">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">সাপোর্ট হটলাইন</span>
              <a href={`tel:${storeSettings.hotline}`} className="text-sm font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1 sm:justify-end">
                <PhoneCall className="w-3.5 h-3.5" />
                <span>{storeSettings.hotline}</span>
              </a>
            </div>
          </div>

          <form onSubmit={handleTrackingSearch} className="mt-6 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={trackingQuery}
                onChange={(e) => setTrackingQuery(e.target.value)}
                placeholder="অর্ডার আইডি (SR-10024) / কুরিয়ার ট্র্যাকিং নম্বর (STEAD-...) / মোবাইল..."
                className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs sm:text-sm focus:outline-none focus:bg-white focus:border-rose-500 font-mono"
              />
            </div>
            <button
              type="submit"
              className="px-8 py-3.5 bg-rose-600 hover:bg-rose-500 active:scale-98 text-white font-bold text-xs sm:text-sm rounded-2xl shadow-sm transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <Truck className="w-4 h-4" />
              <span>ট্র্যাক করুন</span>
            </button>
          </form>

          {searchFeedback && (
            <div className={`mt-4 p-3.5 rounded-2xl text-xs font-semibold flex items-center gap-2 ${
              searchFeedback.type === 'success' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'
            }`}>
              <Info className="w-4 h-4 flex-shrink-0" />
              <span>{searchFeedback.message}</span>
            </div>
          )}

          {/* If Order is found / displayed */}
          {searchedOrder && (
            <div className="mt-8 pt-6 border-t border-slate-100 bg-slate-50/70 p-5 rounded-2xl border border-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200/80">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-black text-slate-900 text-sm">{searchedOrder.id}</span>
                    <span className="text-xs bg-rose-100 text-rose-700 px-2 py-0.5 rounded font-bold">
                      {searchedOrder.courierName || 'Steadfast Courier'}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    কনসাইনমেন্ট আইডি: <span className="font-mono font-bold text-slate-800">{searchedOrder.trackingNumber || 'STEAD-894102'}</span>
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-[11px] text-slate-500 block">সম্ভাব্য ডেলিভারি:</span>
                  <span className="text-xs font-bold text-slate-800 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-rose-500" />
                    {searchedOrder.estimatedDelivery || '২৪-৪৮ ঘণ্টার মধ্যে'}
                  </span>
                </div>
              </div>

              {/* Step Timeline */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-5 gap-3">
                {[
                  { title: 'অর্ডার গৃহীত', done: true, desc: 'সিস্টেম বুকিং' },
                  { title: 'প্যাকিং সম্পন্ন', done: true, desc: 'ওয়্যারহাউস' },
                  { title: 'কুরিয়ারে হস্তান্তর', done: searchedOrder.status === 'shipped' || searchedOrder.status === 'delivered', desc: 'Steadfast Hub' },
                  { title: 'অন দ্য ওয়ে', done: searchedOrder.status === 'shipped' || searchedOrder.status === 'delivered', desc: 'রাইডার অ্যাসাইন্ড' },
                  { title: 'ডেলিভারি সম্পন্ন', done: searchedOrder.status === 'delivered', desc: 'ক্যাশ রিসিভড' },
                ].map((step, idx) => (
                  <div key={idx} className={`p-3 rounded-xl border text-center transition-all ${
                    step.done ? 'bg-white border-emerald-300 text-emerald-900 shadow-xs' : 'bg-slate-100 border-slate-200 text-slate-400'
                  }`}>
                    <div className={`w-6 h-6 mx-auto rounded-full flex items-center justify-center mb-1.5 text-xs font-bold ${
                      step.done ? 'bg-emerald-600 text-white' : 'bg-slate-300 text-slate-600'
                    }`}>
                      {step.done ? '✓' : idx + 1}
                    </div>
                    <p className="text-[11px] font-bold">{step.title}</p>
                    <span className="text-[10px] text-slate-500 block">{step.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 2-Column Section: Delivery Rate Calculator + Coverage Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Left Column: Real-Time Interactive Delivery Charge Calculator (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-2 mb-2">
              <Calculator className="w-5 h-5 text-rose-600" />
              <h2 className="text-lg sm:text-xl font-black text-slate-900">
                ডেলিভারি চার্জ ক্যালকুলেটর (সারা বাংলাদেশ)
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 mb-6">
              আপনার জেলা/উপজেলা ও পার্সেলের ওজন নির্বাচন করে সঠিক ডেলিভারি খরচ যাচাই করুন।
            </p>

            <div className="space-y-5">
              
              {/* Destination Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  ১. গন্তব্য এরিয়া (Delivery Location)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    { id: 'dhaka_inside', title: 'ঢাকা সিটি কর্পোরেশন', rate: '৳৭০', sub: '১-২ দিনে ডেলিভারি' },
                    { id: 'dhaka_sub', title: 'ঢাকা উপশহর / সাব-এরিয়া', rate: '৳১০০', sub: 'সাভার, গাজীপুর, কেরানীগঞ্জ' },
                    { id: 'division', title: 'বিভাগীয় সদর শহরসমূহ', rate: '৳১২০', sub: 'চট্টগ্রাম, সিলেট, রাজশাহী ইত্যাদি' },
                    { id: 'district_upazila', title: 'সকল জেলা ও উপজেলা পর্যায়', rate: '৳১৩০', sub: 'সমগ্র বাংলাদেশের ৬৪ জেলা' },
                  ].map((loc) => (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => setDestination(loc.id as any)}
                      className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                        destination === loc.id
                          ? 'border-rose-600 bg-rose-50/50 text-rose-950 ring-2 ring-rose-500/20'
                          : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs">{loc.title}</span>
                        <span className="font-mono font-black text-xs text-rose-600">{loc.rate}</span>
                      </div>
                      <span className="text-[11px] text-slate-500 mt-1">{loc.sub}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Weight & Speed Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Weight */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    ২. পার্সেলের ওজন (Weight)
                  </label>
                  <select
                    value={weightKg}
                    onChange={(e) => setWeightKg(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold focus:outline-none focus:border-rose-500"
                  >
                    <option value={0.5}>০.৫ কেজি (Standard Pack)</option>
                    <option value={1}>১ কেজি (Regular Weight)</option>
                    <option value={2}>২ কেজি (+৳২০ এক্সট্রা)</option>
                    <option value={3}>৩ কেজি (+৳৪০ এক্সট্রা)</option>
                    <option value={5}>৫ কেজি (+৳৮০ এক্সট্রা)</option>
                  </select>
                </div>

                {/* Delivery Speed */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    ৩. ডেলিভারি স্পিড (Speed)
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setDeliverySpeed('regular')}
                      className={`p-2.5 rounded-xl border text-center text-xs font-bold cursor-pointer ${
                        deliverySpeed === 'regular'
                          ? 'border-rose-600 bg-rose-50 text-rose-700'
                          : 'border-slate-200 bg-slate-50 text-slate-600'
                      }`}
                    >
                      রেগুলার (২৪-৭২ঘণ্টা)
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeliverySpeed('express')}
                      className={`p-2.5 rounded-xl border text-center text-xs font-bold cursor-pointer ${
                        deliverySpeed === 'express'
                          ? 'border-rose-600 bg-rose-50 text-rose-700'
                          : 'border-slate-200 bg-slate-50 text-slate-600'
                      }`}
                    >
                      ⚡ এক্সপ্রেস (Same Day)
                    </button>
                  </div>
                </div>
              </div>

              {/* Order Value for Free Shipping Check */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  ৪. পণ্যের মোট মূল্য (Order Amount)
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-bold text-slate-400 text-sm">৳</span>
                  <input
                    type="number"
                    value={productValue}
                    onChange={(e) => setProductValue(Math.max(0, Number(e.target.value)))}
                    className="w-full pl-8 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-bold focus:outline-none focus:border-rose-500"
                    placeholder="যেমন: ১৫০০"
                  />
                </div>
                {productValue >= storeSettings.freeDeliveryThreshold && (
                  <p className="text-[11px] text-emerald-600 font-bold mt-1.5 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    অভিনন্দন! ৳{storeSettings.freeDeliveryThreshold}+ মূল্যের কারণে আপনার ডেলিভারি চার্জ সম্পূর্ণ ফ্রি!
                  </p>
                )}
              </div>

              {/* Output Rate Box */}
              <div className="bg-slate-900 text-white p-5 rounded-2xl mt-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div>
                    <span className="text-[11px] text-slate-400 uppercase font-bold">আনুমানিক ডেলিভারি সময়:</span>
                    <p className="text-xs font-bold text-emerald-400 flex items-center gap-1 mt-0.5">
                      <Clock className="w-3.5 h-3.5" />
                      {rateResult.days}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] text-slate-400 uppercase font-bold">মোট ডেলিভারি ফি:</span>
                    <p className="text-xl sm:text-2xl font-black text-rose-400 font-mono">
                      {rateResult.isFree ? '৳০ (FREE)' : `৳${rateResult.total}`}
                    </p>
                  </div>
                </div>

                <div className="mt-3 pt-2 text-[11px] text-slate-400 flex flex-wrap justify-between gap-2">
                  <span>বেস চার্জ: ৳{rateResult.base}</span>
                  {rateResult.weightCharge > 0 && <span>ওজন চার্জ: +৳{rateResult.weightCharge}</span>}
                  <span>এলাকা: {rateResult.areaName}</span>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-300">এখনই পছন্দের পণ্য কিনুন</span>
                  <button
                    onClick={() => setActivePage('shop')}
                    className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer flex items-center gap-1"
                  >
                    <span>শপিং করুন</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Courier Policy & Service Guarantee (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Guarantee Card */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs">
              <h3 className="font-black text-base text-slate-900 mb-4 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                নিরাপদ ডেলিভারি অঙ্গীকার
              </h3>

              <ul className="space-y-3.5 text-xs text-slate-600">
                <li className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">✓</div>
                  <div>
                    <strong className="text-slate-800 font-bold block">ওপেন বক্স চেক করার সুবিধা:</strong>
                    কুরিয়ার রাইডারের সামনে পার্সেল খুলে সঠিক পণ্য দেখে বুঝে নেওয়ার শতভাগ নিশ্চয়তা।
                  </div>
                </li>

                <li className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">✓</div>
                  <div>
                    <strong className="text-slate-800 font-bold block">৩ স্তরের সেফটি প্যাকেজিং:</strong>
                    পণ্য সুরক্ষায় ওয়াটারপ্রুফ বাবল র‍্যাপ এবং SR One BD ব্র্যান্ডেড সিকিউরিটি সিল টেপ।
                  </div>
                </li>

                <li className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">✓</div>
                  <div>
                    <strong className="text-slate-800 font-bold block">৭ দিনের সহজ এক্সচেঞ্জ/রিটার্ন:</strong>
                    কোনো ত্রুটি বা ভাঙা পাওয়া গেলে কুরিয়ারের মাধ্যমে বিনামূল্যে বদল করার সুবিধা।
                  </div>
                </li>

                <li className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">✓</div>
                  <div>
                    <strong className="text-slate-800 font-bold block">ক্যাশ অন ডেলিভারি (COD):</strong>
                    পণ্য হাতে পেয়ে মূল্য পরিশোধ করুন। কোনো অগ্রিম ডেলিভারি চার্জ ছাড়া অর্ডার কনফার্মেশন।
                  </div>
                </li>
              </ul>
            </div>

            {/* Warehouse Dispatch Info */}
            <div className="bg-gradient-to-br from-slate-900 to-[#0f2744] text-white rounded-3xl p-6 shadow-xs border border-slate-800">
              <div className="flex items-center gap-2 mb-3 text-rose-400 font-bold text-xs uppercase tracking-wider">
                <Building className="w-4 h-4" />
                <span>সেন্ট্রাল ফুলফিলমেন্ট হাব</span>
              </div>
              <h4 className="font-extrabold text-base text-white">SR One BD ওয়্যারহাউস</h4>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                {storeSettings.address}
              </p>
              
              <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 block">পার্সেল ডিসপ্যাচ শিডিউল:</span>
                  <span className="font-bold text-emerald-400">প্রতিদিন বিকেল ৪:০০ টা</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 block">হেল্পলাইন:</span>
                  <span className="font-bold text-white">{storeSettings.hotline}</span>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Courier Partners Grid */}
        <div className="mb-12">
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-xs font-bold text-rose-600 uppercase tracking-wider">LOGISTICS NETWORK</span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
              আমাদের অফিসিয়াল কুরিয়ার পার্টনারসমূহ
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              সারা দেশে নির্ভরযোগ্য পার্সেল হ্যান্ডলিংয়ের জন্য দেশের শীর্ষ লজিস্টিকস নেটওয়ার্কের সাথে আমাদের সার্বক্ষণিক চুক্তি।
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {courierPartners.map((partner, index) => (
              <div key={index} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl">{partner.logo}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${partner.badgeColor}`}>
                      {partner.badge}
                    </span>
                  </div>

                  <h3 className="font-extrabold text-sm text-slate-900">{partner.name}</h3>
                  <p className="text-xs font-semibold text-rose-600 mt-0.5">{partner.nameBn}</p>

                  <div className="mt-3.5 space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{partner.coverage}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>ডেলিভারি: {partner.speed}</span>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">মূল বৈশিষ্ট্য:</span>
                    <ul className="text-[11px] text-slate-500 space-y-1">
                      {partner.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-center gap-1">
                          <span className="text-emerald-500">✓</span> {feat}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700 font-mono text-[11px]">{partner.hotline}</span>
                  <a
                    href={partner.website}
                    target="_blank"
                    rel="noreferrer"
                    className="text-rose-600 hover:text-rose-700 font-bold flex items-center gap-0.5 text-[11px]"
                  >
                    <span>ওয়েবসাইট</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Coverage District Quick List Accordion/Tabs */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="w-5 h-5 text-rose-600" />
            <h3 className="text-base sm:text-lg font-black text-slate-900">
              ৬৪ জেলা হোম ডেলিভারি কভারেজ নেটওয়ার্ক
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mb-6">
            নিচের যেকোনো জেলা ও এর অন্তর্গত সকল থানায় Steadfast Courier-এর মাধ্যমে হোম ডেলিভারি পৌঁছে দেওয়া হয়:
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2 text-xs font-semibold text-slate-700 text-center">
            {[
              'ঢাকা', 'গাজীপুর', 'নারায়ণগঞ্জ', 'সাভার', 'নরসিংদী', 'মুন্সীগঞ্জ', 'মানিকগঞ্জ', 'টাঙ্গাইল',
              'চট্টগ্রাম', 'কক্সবাজার', 'কুমিল্লা', 'নোয়াখালী', 'ফেনী', 'ব্রাহ্মণবাড়িয়া', 'চাঁদপুর', 'লক্ষ্মীপুর',
              'সিলেট', 'মৌলভীবাজার', 'হবিগঞ্জ', 'সুনামগঞ্জ', 'রাজশাহী', 'বগুড়া', 'পাবনা', 'সিরাজগঞ্জ',
              'খুলনা', 'যশোর', 'কুষ্টিয়া', 'বাগেরহাট', 'বরিশাল', 'পটুয়াখালী', 'ভোলা', 'রংপুর',
              'দিনাজপুর', 'ময়মনসিংহ', 'জামালপুর', 'নেত্রকোণা', 'ফরিদপুর', 'মাদারীপুর', 'গোপালগঞ্জ', 'অন্যান্য...'
            ].map((district, idx) => (
              <div key={idx} className="bg-slate-50 hover:bg-rose-50 hover:text-rose-700 border border-slate-200 rounded-xl py-2 px-1 transition-colors">
                {district}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
