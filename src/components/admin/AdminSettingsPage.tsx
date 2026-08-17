import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { 
  Settings, 
  Store, 
  Truck, 
  CreditCard, 
  Phone, 
  Mail, 
  MapPin, 
  RotateCcw, 
  Save, 
  Check, 
  AlertTriangle,
  Building
} from 'lucide-react';
import { StoreSettings } from '../../types';

export const AdminSettingsPage: React.FC = () => {
  const { storeSettings, updateStoreSettings, resetToDefaultData, formatPrice } = useShop();

  const [form, setForm] = useState<StoreSettings>({ ...storeSettings });
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateStoreSettings(form);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
            <Settings className="w-6 h-6 text-rose-600" />
            স্টোর সেটিংস & পেমেন্ট কনফিগারেশন
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            দোকানের নাম, হটলাইন, ডেলিভারি চার্জ ও পেমেন্ট গেটওয়ে সেটিংস
          </p>
        </div>

        <button
          onClick={() => setShowResetConfirm(true)}
          className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold px-3.5 py-2 rounded-xl transition-colors self-start sm:self-auto cursor-pointer"
        >
          <RotateCcw className="w-4 h-4 text-slate-500" />
          <span>ডিফল্ট ডেটা রিসেট করুন</span>
        </button>
      </div>

      {saveSuccess && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold flex items-center gap-2 animate-in fade-in duration-200">
          <Check className="w-4 h-4 text-emerald-600" />
          <span>স্টোর সেটিংস সফলভাবে আপডেট ও সংরক্ষিত হয়েছে!</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Store General Identity */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <Store className="w-5 h-5 text-rose-600" />
            <h3 className="font-bold text-slate-900 text-sm sm:text-base">স্টোর পরিচিতি & যোগাযোগের তথ্য</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">স্টোরের নাম (English)</label>
              <input
                type="text"
                value={form.storeName}
                onChange={(e) => setForm({ ...form, storeName: e.target.value })}
                className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white text-xs"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">স্টোরের নাম (বাংলা)</label>
              <input
                type="text"
                value={form.storeNameBn}
                onChange={(e) => setForm({ ...form, storeNameBn: e.target.value })}
                className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white text-xs"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">হটলাইন মোবাইল নম্বর</label>
              <input
                type="text"
                value={form.hotline}
                onChange={(e) => setForm({ ...form, hotline: e.target.value })}
                className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white text-xs font-mono"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">অফিসিয়াল সাপোর্ট ইমেইল</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white text-xs"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-bold text-slate-700 mb-1">দোকান / ওয়্যারহাউস ঠিকানা</label>
              <input
                type="text"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white text-xs"
              />
            </div>
          </div>
        </div>

        {/* Delivery Charges & Rules */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <Truck className="w-5 h-5 text-blue-600" />
            <h3 className="font-bold text-slate-900 text-sm sm:text-base">ডেলিভারি চার্জ ও ফ্রি ডেলিভারি নীতি</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">ঢাকার ভেতর ডেলিভারি ফি (৳)</label>
              <input
                type="number"
                value={form.deliveryChargeDhaka}
                onChange={(e) => setForm({ ...form, deliveryChargeDhaka: Number(e.target.value) })}
                className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white text-xs font-mono font-bold"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">ঢাকার বাইরে ডেলিভারি ফি (৳)</label>
              <input
                type="number"
                value={form.deliveryChargeOutside}
                onChange={(e) => setForm({ ...form, deliveryChargeOutside: Number(e.target.value) })}
                className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white text-xs font-mono font-bold"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">এক্সপ্রেস ডেলিভারি ফি (৳)</label>
              <input
                type="number"
                value={form.deliveryChargeExpress}
                onChange={(e) => setForm({ ...form, deliveryChargeExpress: Number(e.target.value) })}
                className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white text-xs font-mono font-bold"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">ফ্রি ডেলিভারি ন্যূনতম বিল (৳)</label>
              <input
                type="number"
                value={form.freeDeliveryMinAmount}
                onChange={(e) => setForm({ ...form, freeDeliveryMinAmount: Number(e.target.value) })}
                className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white text-xs font-mono font-bold text-emerald-600"
              />
            </div>
          </div>
        </div>

        {/* Payment Gateways & Mobile Wallets */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <CreditCard className="w-5 h-5 text-emerald-600" />
            <h3 className="font-bold text-slate-900 text-sm sm:text-base">পেমেন্ট গেটওয়ে & মোবাইল ওয়ালেট নম্বর</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 bg-pink-50/50 rounded-xl border border-pink-200/80 space-y-2">
              <span className="font-bold text-pink-700 block">বিকাশ মার্চেন্ট / পার্সোনাল নম্বর (bKash)</span>
              <input
                type="text"
                value={form.bkashNumber}
                onChange={(e) => setForm({ ...form, bkashNumber: e.target.value })}
                className="w-full h-10 px-3 bg-white border border-pink-200 rounded-xl text-xs font-mono font-bold"
              />
            </div>

            <div className="p-4 bg-amber-50/50 rounded-xl border border-amber-200/80 space-y-2">
              <span className="font-bold text-amber-700 block">নগদ মার্চেন্ট / পার্সোনাল নম্বর (Nagad)</span>
              <input
                type="text"
                value={form.nagadNumber}
                onChange={(e) => setForm({ ...form, nagadNumber: e.target.value })}
                className="w-full h-10 px-3 bg-white border border-amber-200 rounded-xl text-xs font-mono font-bold"
              />
            </div>
          </div>
        </div>

        {/* Courier Partner Integrations */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <Building className="w-5 h-5 text-indigo-600" />
            <h3 className="font-bold text-slate-900 text-sm sm:text-base">কুরিয়ার ডেলিভারি পার্টনার ইন্টিগ্রেশন</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">ডিফল্ট কুরিয়ার পার্টনার</label>
              <input
                type="text"
                value={form.defaultCourier}
                onChange={(e) => setForm({ ...form, defaultCourier: e.target.value })}
                className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white text-xs"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">কুরিয়ার ট্র্যাকিং প্রিফিক্স (Prefix)</label>
              <input
                type="text"
                value={form.courierTrackingPrefix}
                onChange={(e) => setForm({ ...form, courierTrackingPrefix: e.target.value })}
                className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white text-xs font-mono"
              />
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-xs transition-colors cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>পরিবর্তন সংরক্ষণ করুন (Save Settings)</span>
          </button>
        </div>

      </form>

      {/* Reset Confirmation Modal */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl border border-slate-200 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">ডিফল্ট ডেটা রিসেট করবেন?</h3>
              <p className="text-xs text-slate-500 mt-1">
                সকল ডেমো পণ্য, অর্ডার এবং সেটিংস তাদের প্রাথমিক অবস্থায় ফিরে যাবে।
              </p>
            </div>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold"
              >
                বাতিল
              </button>
              <button
                onClick={() => {
                  resetToDefaultData();
                  setShowResetConfirm(false);
                }}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold cursor-pointer"
              >
                হ্যাঁ, রিসেট করুন
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
