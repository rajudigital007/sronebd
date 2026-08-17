import React, { useState, useRef, useEffect } from 'react';
import { useShop } from '../../context/ShopContext';
import { Logo } from './Logo';
import { CATEGORIES } from '../../data/categories';
import { PRODUCTS } from '../../data/products';
import { 
  Search, 
  ShoppingCart, 
  Heart, 
  User, 
  Truck, 
  PhoneCall, 
  Sparkles, 
  X, 
  ChevronRight,
  TrendingUp
} from 'lucide-react';
import { CategoryId } from '../../types';

export const Header: React.FC = () => {
  const { 
    cartCount, 
    cartSubtotal, 
    wishlistCount, 
    setIsCartDrawerOpen, 
    setActivePage, 
    language, 
    setLanguage,
    setSelectedCategory,
    formatPrice,
    openProductDetails,
    isLoggedIn,
  } = useShop();

  const [searchInput, setSearchInput] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [selectedCatFilter, setSelectedCatFilter] = useState<CategoryId | 'all'>('all');
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Filter products live
  const searchResults = searchInput.trim() === '' ? [] : PRODUCTS.filter((p) => {
    const matchCat = selectedCatFilter === 'all' || p.category === selectedCatFilter;
    const matchText = 
      p.name.toLowerCase().includes(searchInput.toLowerCase()) ||
      p.nameBn.toLowerCase().includes(searchInput.toLowerCase()) ||
      p.subcategory.toLowerCase().includes(searchInput.toLowerCase()) ||
      p.subcategoryBn.toLowerCase().includes(searchInput.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(searchInput.toLowerCase()));
    return matchCat && matchText;
  }).slice(0, 5);

  // Close search dropdown when clicked outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setSelectedCategory(selectedCatFilter);
      setActivePage('shop');
      setIsSearchFocused(false);
    }
  };

  const trendingTags = [
    { label: 'এয়ারবাডস', en: 'Earbuds', cat: 'mobile_electronics' },
    { label: 'মেকানিক্যাল কীবোর্ড', en: 'Keyboard', cat: 'computer' },
    { label: 'বাচ্চাদের খেলনা', en: 'Kids Toys', cat: 'kids' },
    { label: 'পাওয়ার ব্যাংক', en: 'Power Bank', cat: 'mobile_electronics' },
    { label: 'ডায়েরি ও স্টেশনারি', en: 'Stationery', cat: 'books_stationery' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm transition-all">
      {/* Top Announcement Bar */}
      <div className="bg-[#0f2744] text-slate-200 text-xs py-1.5 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 truncate">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-rose-400 font-medium">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>{language === 'bn' ? 'সবকিছু এক জায়গায়' : 'Your One-Stop Online Shop'}</span>
            </span>
            <span className="hidden md:inline text-slate-500">|</span>
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <Truck className="w-3.5 h-3.5 text-emerald-400" />
              <span>{language === 'bn' ? 'দেশব্যাপী হোম ডেলিভারি সুবিধা (৳২,০০০+ অর্ডারে ফ্রি ডেলিভারি)' : 'Nationwide Home Delivery (Free above ৳2,000)'}</span>
            </span>
          </div>

          <div className="flex items-center gap-4 flex-shrink-0 text-slate-300">
            <a 
              href="tel:01712345678" 
              className="hidden lg:inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <PhoneCall className="w-3 h-3 text-rose-400" />
              <span>হটলাইন: ০১৭১২-৩৪৫৬৭৮</span>
            </a>
            
            <button
              onClick={() => setActivePage('courier')}
              className="hover:text-rose-300 transition-colors flex items-center gap-1 font-semibold"
            >
              <span>🚚 {language === 'bn' ? 'কুরিয়ার ও ডেলিভারি' : 'Courier & Delivery'}</span>
            </button>

            <button
              onClick={() => setActivePage('tracking')}
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              <span>{language === 'bn' ? 'অর্ডার ট্র্যাক' : 'Track Order'}</span>
            </button>

            <button
              onClick={() => setActivePage('admin')}
              className="hover:text-rose-400 transition-colors flex items-center gap-1 text-[11px] font-bold bg-rose-950/60 text-rose-300 px-2 py-0.5 rounded border border-rose-800/40 cursor-pointer"
              title="SR One BD মার্চেন্ট কন্ট্রোল"
            >
              <span>🔒 {language === 'bn' ? 'অ্যাডমিন' : 'Admin'}</span>
            </button>

            {/* Language Switch */}
            <div className="flex items-center bg-slate-800/80 rounded-md p-0.5 border border-slate-700">
              <button
                onClick={() => setLanguage('bn')}
                className={`px-1.5 py-0.5 rounded text-[10px] font-semibold transition-all ${
                  language === 'bn' ? 'bg-rose-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
                }`}
              >
                বাংলা
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-1.5 py-0.5 rounded text-[10px] font-semibold transition-all ${
                  language === 'en' ? 'bg-rose-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
                }`}
              >
                ENG
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-3 sm:py-3.5">
        <div className="flex items-center justify-between gap-3 md:gap-6">
          {/* Logo */}
          <div 
            onClick={() => {
              setActivePage('home');
              setSelectedCategory('all');
            }} 
            className="cursor-pointer flex-shrink-0"
          >
            <Logo size="md" />
          </div>

          {/* Center Search Bar */}
          <div ref={searchContainerRef} className="relative flex-1 max-w-2xl hidden md:block">
            <form onSubmit={handleSearchSubmit} className="relative flex items-center">
              {/* Category selector within search */}
              <div className="relative">
                <select
                  value={selectedCatFilter}
                  onChange={(e) => setSelectedCatFilter(e.target.value as CategoryId | 'all')}
                  className="h-11 bg-slate-100 text-slate-700 text-xs font-semibold px-3 pr-6 rounded-l-xl border-y border-l border-slate-200 focus:outline-none focus:bg-slate-200 cursor-pointer appearance-none"
                >
                  <option value="all">{language === 'bn' ? 'সব ক্যাটাগরি' : 'All Categories'}</option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {language === 'bn' ? cat.nameBn : cat.name}
                    </option>
                  ))}
                </select>
                <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-[10px]">
                  ▼
                </div>
              </div>

              {/* Input */}
              <div className="relative flex-1">
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  placeholder={language === 'bn' ? 'আপনি কী খুঁজছেন?' : 'Search for products, electronics, books, kids toys...'}
                  className="w-full h-11 bg-slate-50 text-slate-800 text-sm px-4 pr-10 border-y border-slate-200 focus:outline-none focus:bg-white focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all font-sans"
                />
                {searchInput && (
                  <button
                    type="button"
                    onClick={() => setSearchInput('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Search Button */}
              <button
                type="submit"
                className="h-11 bg-[#0f2744] hover:bg-rose-600 text-white px-5 rounded-r-xl font-medium text-sm flex items-center justify-center transition-colors border border-transparent"
                aria-label="Search"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>

            {/* Search Dropdown / Live Results */}
            {isSearchFocused && (
              <div className="absolute top-full left-0 right-0 mt-1.5 bg-white rounded-xl shadow-2xl border border-slate-200 p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                {searchResults.length > 0 ? (
                  <div>
                    <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1">
                      {language === 'bn' ? 'পণ্যসমূহ' : 'Matching Products'}
                    </div>
                    <div className="divide-y divide-slate-100">
                      {searchResults.map((prod) => (
                        <div
                          key={prod.id}
                          onClick={() => {
                            openProductDetails(prod);
                            setIsSearchFocused(false);
                            setSearchInput('');
                          }}
                          className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors"
                        >
                          <img
                            src={prod.thumbnail}
                            alt={prod.name}
                            className="w-11 h-11 object-cover rounded-md border border-slate-100 flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-semibold text-slate-800 truncate">
                              {language === 'bn' ? prod.nameBn : prod.name}
                            </p>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-xs font-bold text-rose-600">{formatPrice(prod.price)}</span>
                              <span className="text-[11px] text-slate-400 line-through">{formatPrice(prod.originalPrice)}</span>
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-400" />
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={() => {
                        setSelectedCategory(selectedCatFilter);
                        setActivePage('shop');
                        setIsSearchFocused(false);
                      }}
                      className="w-full mt-2 py-2 text-center text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                    >
                      {language === 'bn' ? 'সব ফলাফল দেখুন →' : 'View all results →'}
                    </button>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 px-1 mb-2">
                      <TrendingUp className="w-3.5 h-3.5 text-rose-600" />
                      <span>{language === 'bn' ? 'জনপ্রিয় অনুসন্ধান' : 'Trending Searches'}</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {trendingTags.map((item, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            setSearchInput(item.label);
                            setSelectedCategory(item.cat as CategoryId);
                            setActivePage('shop');
                            setIsSearchFocused(false);
                          }}
                          className="text-xs bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-700 px-2.5 py-1 rounded-full border border-slate-200/60 transition-colors"
                        >
                          {language === 'bn' ? item.label : item.en}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Account */}
            <button
              onClick={() => setActivePage('account')}
              className="flex items-center gap-2 text-slate-700 hover:text-rose-600 p-2 sm:px-2.5 sm:py-2 rounded-xl hover:bg-slate-100 transition-colors"
              title={isLoggedIn ? 'আমার অ্যাকাউন্ট' : 'লগইন করুন'}
            >
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 border border-slate-200">
                <User className="w-4 h-4" />
              </div>
              <div className="hidden xl:flex flex-col text-left">
                <span className="text-[10px] text-slate-400 leading-none">
                  {isLoggedIn ? (language === 'bn' ? 'স্বাগতম' : 'Account') : (language === 'bn' ? 'লগইন / সাইনআপ' : 'Sign In')}
                </span>
                <span className="text-xs font-bold text-slate-800 leading-tight">
                  {isLoggedIn ? (language === 'bn' ? 'আমার প্রোফাইল' : 'My Profile') : (language === 'bn' ? 'অ্যাকাউন্ট' : 'Join')}
                </span>
              </div>
            </button>

            {/* Wishlist */}
            <button
              onClick={() => setActivePage('wishlist')}
              className="relative p-2 text-slate-700 hover:text-rose-600 rounded-xl hover:bg-slate-100 transition-colors"
              aria-label="Wishlist"
              title="পছন্দের তালিকা"
            >
              <Heart className="w-6 h-6" />
              {wishlistCount > 0 && (
                <span className="absolute 1 top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center ring-2 ring-white">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Trigger */}
            <button
              onClick={() => setIsCartDrawerOpen(true)}
              className="relative flex items-center gap-2.5 bg-[#0f2744] hover:bg-rose-600 text-white px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl shadow-xs transition-all cursor-pointer group"
              aria-label="Shopping Cart"
            >
              <div className="relative">
                <ShoppingCart className="w-5 h-5 transition-transform group-hover:scale-110" />
                {cartCount > 0 && (
                  <span className="absolute -top-2.5 -right-2.5 bg-rose-600 text-white text-[10px] font-black rounded-full min-w-[18px] h-[18px] px-1 flex items-center justify-center ring-2 ring-white animate-bounce shadow-sm">
                    {cartCount}
                  </span>
                )}
              </div>
              <div className="hidden sm:flex flex-col text-left">
                <span className="text-[10px] text-slate-300 leading-none">
                  {language === 'bn' ? 'কার্ট' : 'Cart'}
                </span>
                <span className="text-xs font-bold text-white leading-tight">
                  {formatPrice(cartSubtotal)}
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Search Bar (Visible on mobile screens) */}
        <div className="mt-2.5 md:hidden">
          <form onSubmit={handleSearchSubmit} className="relative flex items-center">
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder={language === 'bn' ? 'আপনি কী খুঁজছেন?' : 'Search products...'}
              className="w-full h-10 bg-slate-100 text-slate-800 text-xs px-3.5 pr-9 rounded-lg border border-slate-200 focus:outline-none focus:bg-white focus:ring-1 focus:ring-rose-500"
            />
            <button
              type="submit"
              className="absolute right-1 text-slate-400 hover:text-slate-700 p-1.5"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </header>
  );
};
