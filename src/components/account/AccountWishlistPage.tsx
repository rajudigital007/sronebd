import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { ProductCard } from '../common/ProductCard';
import { 
  User, 
  Heart, 
  Package, 
  MapPin, 
  Phone, 
  Mail, 
  LogOut, 
  LogIn, 
  Plus, 
  Check, 
  ShoppingBag, 
  ArrowRight,
  ShieldCheck,
  Clock,
  Sparkles
} from 'lucide-react';

export const WishlistPage: React.FC = () => {
  const { wishlist, wishlistCount, setActivePage, setSelectedCategory, language } = useShop();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2">
            <Heart className="w-6 h-6 text-rose-600 fill-rose-600" />
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {language === 'bn' ? 'পছন্দের তালিকা (Wishlist)' : 'My Wishlist'}
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {wishlistCount} টি পণ্য সংরক্ষিত আছে
          </p>
        </div>

        <button
          onClick={() => {
            setSelectedCategory('all');
            setActivePage('shop');
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-colors self-start sm:self-auto"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>{language === 'bn' ? 'আরও পণ্য দেখুন' : 'Explore More'}</span>
        </button>
      </div>

      {wishlist.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200/80 p-12 text-center max-w-lg mx-auto space-y-4">
          <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-2xl flex items-center justify-center mx-auto">
            <Heart className="w-8 h-8" />
          </div>
          <h2 className="text-lg font-bold text-slate-800">
            {language === 'bn' ? 'আপনার উইশলিস্ট খালি' : 'Your wishlist is empty'}
          </h2>
          <p className="text-xs text-slate-500">
            {language === 'bn'
              ? 'যেকোনো পণ্যের হার্ট আইকনে ক্লিক করে পছন্দের তালিকায় যুক্ত করে রাখুন।'
              : 'Save items you want to buy later by clicking on the heart icon.'}
          </p>
          <button
            onClick={() => {
              setSelectedCategory('all');
              setActivePage('shop');
            }}
            className="px-6 py-3 bg-[#0f2744] hover:bg-rose-600 text-white text-xs font-bold rounded-xl transition-colors shadow-sm"
          >
            {language === 'bn' ? 'শপিং শুরু করুন' : 'Browse Products'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {wishlist.map((item) => (
            <ProductCard key={item.product.id} product={item.product} />
          ))}
        </div>
      )}
    </div>
  );
};

export const AccountPage: React.FC = () => {
  const { user, isLoggedIn, loginUser, logoutUser, updateProfile, orders, setActivePage, formatPrice, language } = useShop();
  
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'addresses'>('profile');
  const [loginInput, setLoginInput] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [nameInput, setNameInput] = useState(user.name);
  const [emailInput, setEmailInput] = useState(user.email);
  const [phoneInput, setPhoneInput] = useState(user.phone);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: nameInput,
      email: emailInput,
      phone: phoneInput,
    });
    setIsEditing(false);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginInput.trim()) {
      loginUser(loginInput.trim());
      setLoginInput('');
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="max-w-md mx-auto px-4 py-16">
        <div className="bg-white rounded-3xl border border-slate-200/80 p-8 shadow-md text-center space-y-6">
          <div className="w-16 h-16 bg-[#0f2744] text-white rounded-2xl flex items-center justify-center mx-auto shadow-md">
            <User className="w-8 h-8" />
          </div>

          <div>
            <h1 className="text-xl font-extrabold text-slate-900">
              {language === 'bn' ? 'অ্যাকাউন্টে প্রবেশ করুন' : 'Sign in to SR One BD'}
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              আপনার মোবাইল নম্বর অথবা ইমেইল দিয়ে সহজে লগইন বা সাইনআপ করুন।
            </p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                মোবাইল নম্বর বা ইমেইল
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={loginInput}
                  onChange={(e) => setLoginInput(e.target.value)}
                  placeholder="017XXXXXXXX বা user@example.com"
                  className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:bg-white focus:border-rose-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs sm:text-sm rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>{language === 'bn' ? 'ওটিপি / লগইন করুন' : 'Continue'}</span>
            </button>
          </form>

          <div className="pt-4 border-t border-slate-100 text-[11px] text-slate-500">
            লগইন করার মাধ্যমে আপনি SR One BD-এর শর্তাবলী ও নীতিমালা মেনে নিচ্ছেন।
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Sidebar */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs text-center space-y-4">
            <div className="relative w-20 h-20 mx-auto">
              <img
                src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
                alt={user.name}
                className="w-full h-full rounded-full object-cover border-2 border-rose-500 shadow-sm"
              />
              <span className="absolute bottom-0 right-0 w-5 h-5 bg-emerald-500 border-2 border-white rounded-full" />
            </div>

            <div>
              <h2 className="text-base font-extrabold text-slate-900">{user.name}</h2>
              <p className="text-xs text-slate-500 mt-0.5">{user.phone}</p>
              <p className="text-xs text-slate-400">{user.email}</p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-center">
              <button
                onClick={logoutUser}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 px-3.5 py-1.5 rounded-xl transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>লগআউট</span>
              </button>
            </div>
          </div>

          {/* Nav Tabs */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-2 shadow-xs space-y-1">
            <button
              onClick={() => setActiveTab('profile')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                activeTab === 'profile' ? 'bg-[#0f2744] text-white' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <User className="w-4 h-4" />
              <span>প্রোফাইল তথ্য (Profile)</span>
            </button>

            <button
              onClick={() => setActiveTab('orders')}
              className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                activeTab === 'orders' ? 'bg-[#0f2744] text-white' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <Package className="w-4 h-4" />
                <span>অর্ডার হিস্টোরি (Orders)</span>
              </div>
              <span className="text-[10px] bg-rose-500 text-white px-2 py-0.5 rounded-full">
                {orders.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('addresses')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                activeTab === 'addresses' ? 'bg-[#0f2744] text-white' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <MapPin className="w-4 h-4" />
              <span>সংরক্ষিত ঠিকানা (Addresses)</span>
            </button>
          </div>
        </div>

        {/* Right Content */}
        <div className="lg:col-span-8">
          {activeTab === 'profile' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-900">ব্যক্তিগত তথ্য</h3>
                {!isEditing && (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="text-xs font-bold text-rose-600 hover:underline"
                  >
                    সম্পাদনা করুন (Edit)
                  </button>
                )}
              </div>

              {isEditing ? (
                <form onSubmit={handleSaveProfile} className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">পূর্ণ নাম</label>
                    <input
                      type="text"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-rose-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">ইমেইল এড্রেস</label>
                    <input
                      type="email"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-rose-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">মোবাইল নম্বর</label>
                    <input
                      type="tel"
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-rose-500 font-mono"
                    />
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl shadow-xs"
                    >
                      সংরক্ষণ করুন
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl"
                    >
                      বাতিল
                    </button>
                  </div>
                </form>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <span className="text-slate-400 block mb-1">পূর্ণ নাম</span>
                    <span className="text-sm font-bold text-slate-900">{user.name}</span>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <span className="text-slate-400 block mb-1">মোবাইল নম্বর</span>
                    <span className="text-sm font-bold text-slate-900 font-mono">{user.phone}</span>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <span className="text-slate-400 block mb-1">ইমেইল</span>
                    <span className="text-sm font-bold text-slate-900">{user.email}</span>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <span className="text-slate-400 block mb-1">অ্যাকাউন্ট স্ট্যাটাস</span>
                    <span className="text-xs font-bold text-emerald-600 flex items-center gap-1 mt-1">
                      <Check className="w-3.5 h-3.5" /> ভেরিফাইড মেম্বার
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-6">
              <h3 className="text-lg font-bold text-slate-900 pb-4 border-b border-slate-100">
                আমার সকল অর্ডার ({orders.length})
              </h3>

              <div className="space-y-4">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="border border-slate-200 rounded-2xl p-4 sm:p-5 hover:border-slate-300 transition-colors space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                      <div>
                        <span className="text-xs text-slate-400 block">অর্ডার আইডি</span>
                        <span className="text-sm font-black text-rose-600 font-mono">{order.id}</span>
                      </div>
                      <div>
                        <span className="text-xs text-slate-400 block">তারিখ</span>
                        <span className="text-xs font-bold text-slate-700">{order.date}</span>
                      </div>
                      <div>
                        <span className="text-xs text-slate-400 block">স্ট্যাটাস</span>
                        <span className="text-xs font-bold px-2 py-0.5 bg-blue-50 text-blue-700 rounded-md uppercase">
                          {order.status}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs text-slate-400 block">সর্বমোট</span>
                        <span className="text-sm font-black text-slate-900">{formatPrice(order.total)}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {order.items.map((item) => (
                        <div key={item.product.id} className="flex items-center gap-3 text-xs">
                          <img
                            src={item.product.thumbnail}
                            alt={item.product.name}
                            className="w-10 h-10 rounded-lg object-cover border border-slate-100"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-slate-800 truncate">
                              {language === 'bn' ? item.product.nameBn : item.product.name}
                            </p>
                            <span className="text-slate-400 text-[11px]">পরিমাণ: {item.quantity} টি</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 flex justify-end">
                      <button
                        onClick={() => setActivePage('tracking')}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 hover:text-rose-700"
                      >
                        <span>লাইভ ট্র্যাক করুন</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'addresses' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-900">সংরক্ষিত ঠিকানা সমূহ</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {user.addresses.map((addr) => (
                  <div key={addr.id} className="p-4 rounded-2xl border-2 border-rose-500/40 bg-rose-50/20 text-xs space-y-2 relative">
                    <span className="px-2 py-0.5 bg-rose-600 text-white rounded text-[10px] font-bold">
                      ডিফল্ট ঠিকানা
                    </span>
                    <h4 className="font-bold text-slate-900">{addr.title}</h4>
                    <p className="text-slate-700"><strong>প্রাপক:</strong> {addr.name}</p>
                    <p className="text-slate-700"><strong>ফোন:</strong> {addr.phone}</p>
                    <p className="text-slate-600">{addr.address}, {addr.district}, {addr.division}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
