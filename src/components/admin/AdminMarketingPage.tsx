import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { 
  Tag, 
  Flame, 
  Plus, 
  Trash2, 
  Check, 
  X, 
  Calendar, 
  Percent, 
  DollarSign, 
  Sparkles,
  TrendingUp,
  Clock
} from 'lucide-react';
import { Coupon } from '../../types';

export const AdminMarketingPage: React.FC = () => {
  const { 
    coupons, 
    addCoupon, 
    deleteCoupon, 
    toggleCouponStatus, 
    formatPrice,
    products 
  } = useShop();

  const [isAddCouponOpen, setIsAddCouponOpen] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [couponType, setCouponType] = useState<'percentage' | 'fixed'>('percentage');
  const [couponValue, setCouponValue] = useState(10);
  const [couponMinOrder, setCouponMinOrder] = useState(1000);
  const [couponDescription, setCouponDescription] = useState('');
  const [couponExpiry, setCouponExpiry] = useState('2026-12-31');

  const flashSaleProductsCount = products.filter((p) => p.isFlashSale).length;

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;

    const newCoupon: Coupon = {
      code: couponCode.trim().toUpperCase(),
      type: couponType,
      value: Number(couponValue),
      minOrder: Number(couponMinOrder),
      description: couponDescription || `${couponType === 'percentage' ? `${couponValue}%` : `৳${couponValue}`} ডিসকাউন্ট`,
      expiryDate: couponExpiry,
      isActive: true,
      usageCount: 0,
    };

    addCoupon(newCoupon);
    setIsAddCouponOpen(false);
    setCouponCode('');
    setCouponDescription('');
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
            <Tag className="w-6 h-6 text-rose-600" />
            মার্কেটিং, ফ্ল্যাশ সেল & কুপন ডিসকাউন্ট
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            প্রচারমূলক অফার ও প্রমো কোড ম্যানেজমেন্ট
          </p>
        </div>

        <button
          onClick={() => setIsAddCouponOpen(true)}
          className="flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs transition-colors self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>নতুন কুপন কোড তৈরি করুন</span>
        </button>
      </div>

      {/* Flash Sale Banner Status Card */}
      <div className="bg-gradient-to-r from-rose-950 via-slate-900 to-[#0f2744] text-white p-6 rounded-2xl border border-rose-900/40 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-rose-500 animate-bounce" />
              <span className="bg-rose-600 text-white text-[10px] uppercase font-black px-2 py-0.5 rounded-full">
                CAMPAIGN ACTIVE
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold">
              মেগা ফ্ল্যাশ সেল ক্যাম্পেইন (Mega Flash Sale)
            </h3>
            <p className="text-xs text-slate-300">
              বর্তমানে {flashSaleProductsCount} টি পণ্য বিশেষ ফ্ল্যাশ সেল ও কাউন্টডাউন টাইমার সহ প্রদর্শিত হচ্ছে।
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-xs p-3.5 rounded-xl border border-white/10 flex items-center gap-3">
            <Clock className="w-5 h-5 text-amber-400" />
            <div className="text-left">
              <span className="text-[10px] text-slate-400 font-bold uppercase">কাউন্টডাউন মোড</span>
              <p className="text-xs font-bold text-white">লাইভ শপ সেল সক্রিয়</p>
            </div>
          </div>
        </div>
      </div>

      {/* Coupons Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-900 text-sm sm:text-base">
              সক্রিয় কুপন কোড সমূহ (Active Coupon Codes)
            </h3>
            <p className="text-xs text-slate-500">গ্রাহকরা চেকআউট পেজে এই কোডগুলো দিয়ে ছাড় পাবেন</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase border-b border-slate-200">
                <th className="py-3 px-4">কুপন কোড</th>
                <th className="py-3 px-4">ছাড়ের ধরণ & পরিমাণ</th>
                <th className="py-3 px-4">ন্যূনতম অর্ডার বিল</th>
                <th className="py-3 px-4">মেয়াদ শেষ</th>
                <th className="py-3 px-4">ব্যবহার হয়েছে</th>
                <th className="py-3 px-4">স্ট্যাটাস</th>
                <th className="py-3 px-4 text-right">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {coupons.map((c) => (
                <tr key={c.code} className="hover:bg-slate-50/70 transition-colors">
                  
                  {/* Coupon Code */}
                  <td className="py-3.5 px-4">
                    <span className="font-mono font-black text-rose-600 bg-rose-50 px-2 py-1 rounded-lg border border-rose-200 inline-block">
                      {c.code}
                    </span>
                    <span className="text-[10px] text-slate-400 block mt-1">{c.description}</span>
                  </td>

                  {/* Discount Value */}
                  <td className="py-3.5 px-4 font-bold text-slate-800">
                    {c.type === 'percentage' ? `${c.value}% পার্সেন্ট ছাড়` : `৳${c.value} ফ্ল্যাট ছাড়`}
                  </td>

                  {/* Min Order */}
                  <td className="py-3.5 px-4 font-mono font-semibold text-slate-700">
                    {formatPrice(c.minOrder)}
                  </td>

                  {/* Expiry */}
                  <td className="py-3.5 px-4 text-slate-500">
                    {c.expiryDate}
                  </td>

                  {/* Usages */}
                  <td className="py-3.5 px-4 font-mono font-bold text-emerald-600">
                    {c.usageCount} বার
                  </td>

                  {/* Status Toggle */}
                  <td className="py-3.5 px-4">
                    <button
                      onClick={() => toggleCouponStatus(c.code)}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-colors cursor-pointer ${
                        c.isActive ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {c.isActive ? 'সক্রিয় (Active) ✓' : 'নিষ্ক্রিয় (Disabled)'}
                    </button>
                  </td>

                  {/* Action */}
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => deleteCoupon(c.code)}
                      title="কুপন মুছুন"
                      className="p-1.5 hover:bg-red-50 text-slate-400 hover:text-red-600 rounded-lg transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Coupon Modal */}
      {isAddCouponOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
              <h3 className="font-bold text-base">নতুন কুপন কোড তৈরি করুন</h3>
              <button onClick={() => setIsAddCouponOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCoupon} className="p-6 space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">কুপন কোড (Coupon Code) *</label>
                <input
                  type="text"
                  required
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                  placeholder="যেমন: EID2026 বা SR20"
                  className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono uppercase focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">ছাড়ের ধরণ</label>
                  <select
                    value={couponType}
                    onChange={(e) => setCouponType(e.target.value as any)}
                    className="w-full h-10 px-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  >
                    <option value="percentage">পার্সেন্টেজ (%)</option>
                    <option value="fixed">ফ্ল্যাট টাকা (৳)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">ছাড়ের মান (Value) *</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={couponValue}
                    onChange={(e) => setCouponValue(Number(e.target.value))}
                    className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">সর্বনিম্ন অর্ডার বিল (৳)</label>
                  <input
                    type="number"
                    min={0}
                    value={couponMinOrder}
                    onChange={(e) => setCouponMinOrder(Number(e.target.value))}
                    className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">মেয়াদ শেষ তারিখ</label>
                  <input
                    type="date"
                    value={couponExpiry}
                    onChange={(e) => setCouponExpiry(e.target.value)}
                    className="w-full h-10 px-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">কুপন বিবরণ</label>
                <input
                  type="text"
                  value={couponDescription}
                  onChange={(e) => setCouponDescription(e.target.value)}
                  placeholder="যেমন: ঈদ স্পেশাল ১৫% বিশেষ ছাড়"
                  className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsAddCouponOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold cursor-pointer"
                >
                  কুপন সেভ করুন
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
