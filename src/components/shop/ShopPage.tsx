import React, { useState, useMemo } from 'react';
import { useShop } from '../../context/ShopContext';
import { PRODUCTS } from '../../data/products';
import { CATEGORIES } from '../../data/categories';
import { ProductCard } from '../common/ProductCard';
import { 
  Filter, 
  SlidersHorizontal, 
  ChevronDown, 
  X, 
  Grid3X3, 
  LayoutList, 
  Search,
  Sparkles,
  Check
} from 'lucide-react';
import { CategoryId } from '../../types';

export const ShopPage: React.FC = () => {
  const { 
    selectedCategory, 
    setSelectedCategory, 
    selectedSubcategory, 
    setSelectedSubcategory, 
    formatPrice,
    language 
  } = useShop();

  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating' | 'newest'>('featured');
  const [maxPrice, setMaxPrice] = useState<number>(3000);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [minRating, setMinRating] = useState<number>(0);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState<boolean>(false);
  const [localSearch, setLocalSearch] = useState<string>('');

  const currentCategoryData = CATEGORIES.find((c) => c.id === selectedCategory);

  // Filtered & Sorted Products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      // Category filter
      if (selectedCategory !== 'all') {
        if (selectedCategory === 'flash_sale') {
          if (!p.isFlashSale) return false;
        } else if (p.category !== selectedCategory) {
          return false;
        }
      }

      // Subcategory filter
      if (selectedSubcategory) {
        if (p.subcategory !== selectedSubcategory && p.subcategoryBn !== selectedSubcategory) {
          return false;
        }
      }

      // Price filter
      if (p.price > maxPrice) return false;

      // In stock
      if (inStockOnly && !p.inStock) return false;

      // Rating
      if (minRating > 0 && p.rating < minRating) return false;

      // Local search
      if (localSearch.trim()) {
        const query = localSearch.toLowerCase();
        const match =
          p.name.toLowerCase().includes(query) ||
          p.nameBn.toLowerCase().includes(query) ||
          p.brand.toLowerCase().includes(query) ||
          p.tags.some((t) => t.toLowerCase().includes(query));
        if (!match) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'newest') return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
      return 0; // featured default
    });
  }, [selectedCategory, selectedSubcategory, maxPrice, inStockOnly, minRating, localSearch, sortBy]);

  const clearAllFilters = () => {
    setSelectedCategory('all');
    setSelectedSubcategory(null);
    setMaxPrice(3000);
    setInStockOnly(false);
    setMinRating(0);
    setLocalSearch('');
    setSortBy('featured');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      {/* Breadcrumb / Page Title */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
          <span>হোম</span>
          <span>/</span>
          <span>শপ</span>
          {currentCategoryData && (
            <>
              <span>/</span>
              <span className="text-slate-700 font-semibold">{language === 'bn' ? currentCategoryData.nameBn : currentCategoryData.name}</span>
            </>
          )}
          {selectedSubcategory && (
            <>
              <span>/</span>
              <span className="text-rose-600 font-bold">{selectedSubcategory}</span>
            </>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {selectedCategory === 'all' 
                ? (language === 'bn' ? 'সকল পণ্য সমাহার' : 'All Products Collection')
                : currentCategoryData 
                ? (language === 'bn' ? currentCategoryData.nameBn : currentCategoryData.name)
                : 'Products'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              মোট <strong>{filteredProducts.length}</strong> টি পণ্য পাওয়া গেছে
            </p>
          </div>

          {/* Controls: Sort & Filter Toggle */}
          <div className="flex items-center gap-3">
            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-800 shadow-xs"
            >
              <SlidersHorizontal className="w-4 h-4 text-rose-600" />
              <span>ফিল্টার</span>
            </button>

            {/* Sort dropdown */}
            <div className="relative flex items-center">
              <span className="text-xs text-slate-400 mr-2 hidden sm:inline">সর্ট করুন:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-white border border-slate-200 text-slate-800 text-xs font-bold py-2 px-3 pr-8 rounded-xl focus:outline-none focus:border-rose-500 cursor-pointer shadow-xs appearance-none"
              >
                <option value="featured">জনপ্রিয়তা (Featured)</option>
                <option value="price-low">দাম: কম থেকে বেশি</option>
                <option value="price-high">দাম: বেশি থেকে কম</option>
                <option value="rating">সর্বোচ্চ রেটিং</option>
                <option value="newest">নতুন পণ্যসমূহ</option>
              </select>
              <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-[10px]">
                ▼
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* ========================================================================= */}
        {/* LEFT SIDEBAR FILTERS (Desktop) */}
        {/* ========================================================================= */}
        <aside className="hidden lg:block lg:col-span-1 space-y-6">
          {/* Filter Container */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs space-y-6 sticky top-24">
            
            {/* Header & Reset */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2 font-extrabold text-sm text-slate-900">
                <SlidersHorizontal className="w-4 h-4 text-rose-600" />
                <span>ফিল্টার অপশন</span>
              </div>
              <button
                onClick={clearAllFilters}
                className="text-[11px] font-bold text-rose-600 hover:underline"
              >
                রিসেট করুন
              </button>
            </div>

            {/* In-catalog keyword search */}
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">সার্চ করুন</label>
              <div className="relative">
                <input
                  type="text"
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  placeholder="নাম বা ব্র্যান্ড..."
                  className="w-full pl-8 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-rose-500"
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {/* Categories list */}
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-2">ক্যাটাগরি</label>
              <div className="space-y-1">
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSelectedSubcategory(null);
                  }}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${
                    selectedCategory === 'all'
                      ? 'bg-rose-50 text-rose-600 font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span>সব ক্যাটাগরি (All)</span>
                  <span className="text-[10px] text-slate-400">{PRODUCTS.length}</span>
                </button>

                {CATEGORIES.map((cat) => (
                  <div key={cat.id}>
                    <button
                      onClick={() => {
                        setSelectedCategory(cat.id);
                        setSelectedSubcategory(null);
                      }}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${
                        selectedCategory === cat.id
                          ? 'bg-rose-50 text-rose-600 font-bold'
                          : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <span className="truncate">{language === 'bn' ? cat.nameBn : cat.name}</span>
                      <span className="text-[10px] text-slate-400">{cat.itemCount}</span>
                    </button>

                    {/* Subcategories if category selected */}
                    {selectedCategory === cat.id && cat.subcategories.length > 0 && (
                      <div className="pl-4 pr-1 py-1 space-y-0.5 border-l-2 border-rose-200 ml-2 mt-1">
                        {cat.subcategories.map((sub, idx) => (
                          <button
                            key={idx}
                            onClick={() => setSelectedSubcategory(sub.name === selectedSubcategory ? null : sub.name)}
                            className={`w-full text-left py-1 text-[11px] flex items-center justify-between transition-colors ${
                              selectedSubcategory === sub.name
                                ? 'text-rose-600 font-bold'
                                : 'text-slate-500 hover:text-slate-800'
                            }`}
                          >
                            <span>• {language === 'bn' ? sub.nameBn : sub.name}</span>
                            {selectedSubcategory === sub.name && <Check className="w-3 h-3 text-rose-600" />}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Price Range Slider */}
            <div className="pt-2 border-t border-slate-100">
              <div className="flex justify-between items-center text-xs font-bold text-slate-700 mb-2">
                <span>সর্বোচ্চ বাজেট:</span>
                <span className="text-rose-600 font-black">{formatPrice(maxPrice)}</span>
              </div>
              <input
                type="range"
                min={300}
                max={3000}
                step={50}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-rose-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                <span>৳৩০০</span>
                <span>৳৩,০০০</span>
              </div>
            </div>

            {/* Availability */}
            <div className="pt-2 border-t border-slate-100 space-y-2">
              <label className="text-xs font-bold text-slate-700 block">স্টক স্ট্যাটাস</label>
              <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="rounded text-rose-600 focus:ring-rose-500 w-4 h-4"
                />
                <span>শুধু ইন-স্টক পণ্য দেখান</span>
              </label>
            </div>

            {/* Rating Filter */}
            <div className="pt-2 border-t border-slate-100 space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">রেটিং</label>
              {[4.8, 4.5, 4.0].map((rate) => (
                <button
                  key={rate}
                  onClick={() => setMinRating(minRating === rate ? 0 : rate)}
                  className={`w-full text-left px-2 py-1 rounded text-xs flex items-center justify-between ${
                    minRating === rate ? 'bg-amber-50 text-amber-900 font-bold' : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span className="flex items-center gap-1">
                    ★ {rate} ও তার বেশি
                  </span>
                  {minRating === rate && <Check className="w-3 h-3 text-amber-600" />}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* ========================================================================= */}
        {/* RIGHT PRODUCTS GRID */}
        {/* ========================================================================= */}
        <div className="lg:col-span-3">
          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-4">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-800">কোনো পণ্য পাওয়া যায়নি</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                আপনার নির্বাচিত ফিল্টার বা সার্চ কিওয়ার্ডের সাথে মিল রেখে কোনো পণ্য পাওয়া যায়নি। অনুগ্রহ করে ফিল্টার পরিবর্তন করুন।
              </p>
              <button
                onClick={clearAllFilters}
                className="px-6 py-2.5 bg-[#0f2744] hover:bg-rose-600 text-white text-xs font-bold rounded-xl transition-colors"
              >
                সব ফিল্টার রিসেট করুন
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Drawer Modal */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div 
            onClick={() => setIsMobileFilterOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs" 
          />
          <div className="relative ml-auto w-full max-w-xs bg-white h-full p-5 overflow-y-auto shadow-2xl space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="text-sm font-bold text-slate-900">ফিল্টার অপশন</h3>
                <button 
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="p-1 text-slate-500 hover:text-slate-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Category */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-2">ক্যাটাগরি</label>
                <div className="space-y-1">
                  <button
                    onClick={() => {
                      setSelectedCategory('all');
                      setSelectedSubcategory(null);
                    }}
                    className={`w-full text-left px-2 py-1.5 rounded-lg text-xs ${
                      selectedCategory === 'all' ? 'bg-rose-50 text-rose-600 font-bold' : 'text-slate-600'
                    }`}
                  >
                    সব ক্যাটাগরি
                  </button>
                  {CATEGORIES.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => {
                        setSelectedCategory(c.id);
                        setSelectedSubcategory(null);
                      }}
                      className={`w-full text-left px-2 py-1.5 rounded-lg text-xs ${
                        selectedCategory === c.id ? 'bg-rose-50 text-rose-600 font-bold' : 'text-slate-600'
                      }`}
                    >
                      {language === 'bn' ? c.nameBn : c.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile Price */}
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                  <span>বাজেট:</span>
                  <span className="text-rose-600">{formatPrice(maxPrice)}</span>
                </div>
                <input
                  type="range"
                  min={300}
                  max={3000}
                  step={50}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-rose-600"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-2">
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="w-full py-3 bg-[#0f2744] text-white text-xs font-bold rounded-xl"
              >
                ফিল্টার প্রয়োগ করুন ({filteredProducts.length} টি পণ্য)
              </button>
              <button
                onClick={() => {
                  clearAllFilters();
                  setIsMobileFilterOpen(false);
                }}
                className="w-full py-2 bg-slate-100 text-slate-700 text-xs font-bold rounded-xl"
              >
                রিসেট করুন
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
