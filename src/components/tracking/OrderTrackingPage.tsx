import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { 
  Search, 
  Package, 
  Truck, 
  CheckCircle2, 
  Clock, 
  Phone, 
  MapPin, 
  ArrowRight,
  AlertCircle,
  HelpCircle,
  FileText
} from 'lucide-react';
import { Order } from '../../types';

export const OrderTrackingPage: React.FC = () => {
  const { orders, formatPrice, language, setActivePage } = useShop();

  const [searchInput, setSearchInput] = useState('');
  const [searchedOrder, setSearchedOrder] = useState<Order | null>(orders[0] || null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchInput.trim()) return;

    const term = searchInput.trim().toUpperCase();
    const found = orders.find(
      (o) =>
        o.id.toUpperCase() === term ||
        o.customerInfo.phone.includes(term) ||
        (o.trackingNumber && o.trackingNumber.toUpperCase() === term)
    );

    if (found) {
      setSearchedOrder(found);
      setErrorMsg('');
    } else {
      setErrorMsg(`"${searchInput}" নম্বরে কোনো সক্রিয় অর্ডার খুঁজে পাওয়া যায়নি। অনুগ্রহ করে সঠিক অর্ডার আইডি বা মোবাইল নম্বর দিন।`);
    }
  };

  const steps = [
    { key: 'placed', title: 'অর্ডার গৃহীত হয়েছে', titleEn: 'Order Placed', desc: 'সিস্টেমে রেকর্ড সম্পন্ন' },
    { key: 'confirmed', title: 'অর্ডার কনফার্মড', titleEn: 'Confirmed', desc: 'কাস্টমার কেয়ার ভেরিফাইড' },
    { key: 'processing', title: 'প্যাকিং ও প্রসেসিং', titleEn: 'Processing', desc: 'ওয়্যারহাউসে সুরক্ষিত প্যাকেজিং' },
    { key: 'shipped', title: 'কুরিয়ারে হস্তান্তর', titleEn: 'Shipped', desc: 'Steadfast Express BD' },
    { key: 'delivered', title: 'ডেলিভারি সম্পন্ন', titleEn: 'Delivered', desc: 'গ্রাহক পণ্য গ্রহণ করেছেন' },
  ];

  const getStepIndex = (status: string) => {
    switch (status) {
      case 'placed': return 0;
      case 'confirmed': return 1;
      case 'processing': return 2;
      case 'shipped': return 3;
      case 'delivered': return 4;
      default: return 0;
    }
  };

  const currentStepIdx = searchedOrder ? getStepIndex(searchedOrder.status) : 0;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Title */}
      <div className="text-center max-w-lg mx-auto mb-8">
        <span className="text-xs font-bold text-rose-600 uppercase tracking-wider">
          REAL-TIME TRACKING
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
          {language === 'bn' ? 'অর্ডার ট্র্যাক করুন' : 'Track Your Order'}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1.5">
          আপনার অর্ডার আইডি (যেমন: SR-10024) অথবা মোবাইল নম্বর দিয়ে অর্ডারের সর্বশেষ অবস্থা জানুন।
        </p>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-4 sm:p-6 shadow-xs mb-8">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => {
                setSearchInput(e.target.value);
                setErrorMsg('');
              }}
              placeholder="অর্ডার আইডি (যেমন: SR-10024) বা মোবাইল নম্বর লিখুন..."
              className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs sm:text-sm focus:outline-none focus:bg-white focus:border-rose-500 font-mono uppercase"
            />
          </div>

          <button
            type="submit"
            className="px-8 py-3.5 bg-rose-600 hover:bg-rose-500 active:scale-98 text-white font-bold text-xs sm:text-sm rounded-2xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <span>খুঁজুন (Track)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {errorMsg && (
          <div className="mt-3 p-3 bg-rose-50 text-rose-700 text-xs rounded-xl flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Quick Suggestion helper */}
        <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
          <span>ডেমো চেক করুন:</span>
          <button
            type="button"
            onClick={() => {
              setSearchInput('SRO-2026-8941');
              const found = orders.find((o) => o.id === 'SRO-2026-8941');
              if (found) setSearchedOrder(found);
            }}
            className="font-mono text-rose-600 hover:underline font-bold"
          >
            SRO-2026-8941
          </button>
        </div>
      </div>

      {/* Order Status Display */}
      {searchedOrder && (
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-8">
          {/* Order Meta Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black text-slate-900 font-mono">{searchedOrder.id}</h2>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-800">
                  {searchedOrder.status.toUpperCase()}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                তারিখ: {searchedOrder.date} | কুরিয়ার: {searchedOrder.courierName || 'Steadfast Express'} ({searchedOrder.trackingNumber})
              </p>
            </div>

            <div className="text-right sm:text-right">
              <span className="text-xs text-slate-400 block">আনুমানিক ডেলিভারি</span>
              <span className="text-sm font-extrabold text-emerald-600">
                {searchedOrder.estimatedDelivery}
              </span>
            </div>
          </div>

          {/* Stepper Progress Visual */}
          <div className="py-2">
            <div className="relative flex items-center justify-between">
              {/* Connector line */}
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-200 -translate-y-1/2 z-0" />
              <div
                className="absolute top-1/2 left-0 h-1 bg-rose-600 -translate-y-1/2 z-0 transition-all duration-500"
                style={{ width: `${(currentStepIdx / (steps.length - 1)) * 100}%` }}
              />

              {steps.map((step, idx) => {
                const isPassed = idx <= currentStepIdx;
                const isCurrent = idx === currentStepIdx;

                return (
                  <div key={step.key} className="relative z-10 flex flex-col items-center">
                    <div
                      className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                        isCurrent
                          ? 'bg-rose-600 border-rose-600 text-white shadow-lg ring-4 ring-rose-100'
                          : isPassed
                          ? 'bg-rose-600 border-rose-600 text-white'
                          : 'bg-white border-slate-300 text-slate-400'
                      }`}
                    >
                      {isPassed ? (
                        <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" />
                      ) : (
                        <span className="text-xs font-bold">{idx + 1}</span>
                      )}
                    </div>
                    <span className="text-[10px] sm:text-xs font-bold text-slate-800 mt-2 text-center max-w-[70px] sm:max-w-[100px] leading-tight">
                      {language === 'bn' ? step.title : step.titleEn}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Customer & Shipping Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200/80 text-xs">
            <div>
              <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-rose-600" />
                <span>ডেলিভারি ঠিকানা</span>
              </h4>
              <p className="text-slate-700"><strong>প্রাপক:</strong> {searchedOrder.customerInfo.fullName}</p>
              <p className="text-slate-700"><strong>মোবাইল:</strong> {searchedOrder.customerInfo.phone}</p>
              <p className="text-slate-600 mt-1">{searchedOrder.customerInfo.address}, {searchedOrder.customerInfo.district}, {searchedOrder.customerInfo.division}</p>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-rose-600" />
                <span>পেমেন্ট ও ডেলিভারি বিবরণ</span>
              </h4>
              <p className="text-slate-700"><strong>পেমেন্ট মেথড:</strong> {searchedOrder.paymentMethod.toUpperCase()} ({searchedOrder.paymentStatus === 'paid' ? 'পরিশোধিত' : 'ক্যাশ অন ডেলিভারি'})</p>
              <p className="text-slate-700"><strong>সর্বমোট প্রদেয়:</strong> <span className="text-rose-600 font-bold text-sm">{formatPrice(searchedOrder.total)}</span></p>
              <p className="text-slate-500 mt-1">পণ্য ডেলিভারির সময় কুরিয়ার প্রতিনিধিকে সঠিক পরিমাণ অর্থ পরিশোধ করুন।</p>
            </div>
          </div>

          {/* Ordered Products Table */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 mb-3">অর্ডারকৃত পণ্যসমূহ:</h3>
            <div className="divide-y divide-slate-100 border border-slate-200/80 rounded-2xl overflow-hidden">
              {searchedOrder.items.map((item) => (
                <div key={item.product.id} className="p-3.5 flex items-center justify-between gap-3 text-xs bg-white">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.product.thumbnail}
                      alt={item.product.name}
                      className="w-12 h-12 rounded-xl object-cover border border-slate-100"
                    />
                    <div>
                      <h4 className="font-bold text-slate-900 line-clamp-1">
                        {language === 'bn' ? item.product.nameBn : item.product.name}
                      </h4>
                      <span className="text-slate-400 text-[11px]">পরিমাণ: {item.quantity} টি</span>
                    </div>
                  </div>
                  <span className="font-bold text-slate-900 font-mono">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Support Helpline */}
          <div className="p-4 bg-rose-50 rounded-2xl border border-rose-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2.5 text-rose-900 font-medium">
              <Phone className="w-4 h-4 text-rose-600" />
              <span>ডেলিভারি বিষয়ে কোনো প্রশ্ন থাকলে আমাদের কাস্টমার সার্ভিসে কল করুন: <strong>০১৭১২-৩৪৫৬৭৮</strong></span>
            </div>
            <button
              onClick={() => setActivePage('contact')}
              className="px-4 py-2 bg-rose-600 text-white rounded-xl font-bold hover:bg-rose-700 transition-colors whitespace-nowrap"
            >
              সাপোর্ট মেসেজ
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
