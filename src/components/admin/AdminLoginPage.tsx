import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { ShieldCheck, Lock, ArrowLeft, KeyRound, Check, AlertCircle } from 'lucide-react';

export const AdminLoginPage: React.FC = () => {
  const { adminLogin, setActivePage, storeSettings } = useShop();
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const success = adminLogin(passcode);
    if (!success) {
      setError('ভুল পাসকোড! সঠিক অ্যাডমিন পাসকোড লিখুন অথবা ডেমো বাটন ব্যবহার করুন।');
    }
  };

  const handleQuickDemoLogin = () => {
    adminLogin('admin123');
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4 bg-slate-50">
      <div className="w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200/80 space-y-6 animate-in fade-in duration-200">
        
        {/* Top Logo & Title */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-[#0f2744] text-white flex items-center justify-center mx-auto shadow-md">
            <ShieldCheck className="w-8 h-8 text-rose-500" />
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            অ্যাডমিন কন্ট্রোল পোর্টাল
          </h2>
          <p className="text-xs text-slate-500">
            {storeSettings.storeName} — সুরক্ষিত মার্চেন্ট ড্যাশবোর্ড
          </p>
        </div>

        {error && (
          <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs font-bold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-600" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              অ্যাডমিন সিক্রেট পাসকোড (Admin Passcode)
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={passcode}
                onChange={(e) => {
                  setPasscode(e.target.value);
                  setError('');
                }}
                placeholder="পাসকোড লিখুন..."
                className="w-full h-11 pl-10 pr-4 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-500/20 font-mono text-slate-900"
              />
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              ডিফল্ট মাস্টার কি: <code className="font-mono font-bold text-slate-700 bg-slate-100 px-1 py-0.5 rounded">admin123</code>
            </p>
          </div>

          <button
            type="submit"
            className="w-full h-11 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
          >
            <KeyRound className="w-4 h-4" />
            <span>লগইন করুন (Access Dashboard)</span>
          </button>
        </form>

        {/* 1-Click Quick Demo Login Button */}
        <div className="pt-2 border-t border-slate-100 text-center space-y-3">
          <button
            type="button"
            onClick={handleQuickDemoLogin}
            className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5"
          >
            <Check className="w-4 h-4 text-emerald-600" />
            <span>১-ক্লিক ডেমো সুপার অ্যাডমিন এন্ট্রি</span>
          </button>

          <button
            type="button"
            onClick={() => setActivePage('home')}
            className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>স্টোরফ্রন্ট হোমপেজে ফিরে যান</span>
          </button>
        </div>

      </div>
    </div>
  );
};
