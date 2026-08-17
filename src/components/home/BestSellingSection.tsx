import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { PRODUCTS } from '../../data/products';
import { ProductCard } from '../common/ProductCard';
import { Star, ArrowRight } from 'lucide-react';
import { CategoryId } from '../../types';

export const BestSellingSection: React.FC = () => {
  const { setSelectedCategory, setActivePage, language } = useShop();
  const [activeFilter, setActiveFilter] = useState<CategoryId | 'all'>('all');

  const filterTabs = [
    { id: 'all', label: language === 'bn' ? 'সব পণ্য' : 'All Products' },
    { id: 'kids', label: language === 'bn' ? '🧸 বাচ্চাদের পণ্য' : 'Kids & Baby' },
    { id: 'computer', label: language === 'bn' ? '💻 কম্পিউটার' : 'Computer' },
    { id: 'mobile_electronics', label: language === 'bn' ? '📱 মোবাইল' : 'Mobile' },
    { id: 'books_stationery', label: language === 'bn' ? '📚 বই ও স্টেশনারি' : 'Books' },
    { id: 'gift_lifestyle', label: language === 'bn' ? '🎁 গিফট' : 'Gifts' },
  ];

  const bestSellers = PRODUCTS.filter((p) => {
    if (activeFilter === 'all') return p.isBestSeller;
    return p.category === activeFilter;
  });

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
      {/* Header & Filter Tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-600 uppercase tracking-wider mb-1">
            <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
            <span>CUSTOMER FAVORITES</span>
          </div>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {language === 'bn' ? 'সবচেয়ে বেশি বিক্রিত পণ্য' : 'Best Selling Products'}
          </h2>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id as CategoryId | 'all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                activeFilter === tab.id
                  ? 'bg-[#0f2744] text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid: Desktop 4-5, Tablet 3, Mobile 2 */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-3.5 sm:gap-6">
        {bestSellers.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Explore More Button */}
      <div className="mt-10 text-center">
        <button
          onClick={() => {
            setSelectedCategory(activeFilter === 'all' ? 'all' : activeFilter);
            setActivePage('shop');
          }}
          className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#0f2744] hover:bg-rose-600 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all group"
        >
          <span>{language === 'bn' ? 'সকল সেরা পণ্য দেখুন' : 'Explore All Bestsellers'}</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </section>
  );
};
