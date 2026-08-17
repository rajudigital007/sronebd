import React from 'react';
import { useShop } from '../../context/ShopContext';
import { CATEGORIES } from '../../data/categories';
import { 
  Baby, 
  BookOpen, 
  Gift, 
  Laptop, 
  Smartphone, 
  Flame, 
  ArrowRight 
} from 'lucide-react';
import { CategoryId } from '../../types';

export const CategorySection: React.FC = () => {
  const { setSelectedCategory, setSelectedSubcategory, setActivePage, language } = useShop();

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Baby': return <Baby className="w-6 h-6" />;
      case 'BookOpen': return <BookOpen className="w-6 h-6" />;
      case 'Gift': return <Gift className="w-6 h-6" />;
      case 'Laptop': return <Laptop className="w-6 h-6" />;
      case 'Smartphone': return <Smartphone className="w-6 h-6" />;
      case 'Flame': return <Flame className="w-6 h-6 text-rose-500 animate-pulse" />;
      default: return null;
    }
  };

  const handleCategoryClick = (id: CategoryId) => {
    setSelectedCategory(id);
    setSelectedSubcategory(null);
    setActivePage('shop');
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      {/* Section Header */}
      <div className="flex items-end justify-between mb-8">
        <div>
          <span className="text-xs font-bold text-rose-600 uppercase tracking-wider block mb-1">
            EXPLORE COLLECTIONS
          </span>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {language === 'bn' ? 'জনপ্রিয় ক্যাটাগরি' : 'Popular Categories'}
          </h2>
        </div>
        <button
          onClick={() => {
            setSelectedCategory('all');
            setActivePage('shop');
          }}
          className="text-xs sm:text-sm font-bold text-[#0f2744] hover:text-rose-600 flex items-center gap-1 transition-colors group"
        >
          <span>{language === 'bn' ? 'সকল ক্যাটাগরি দেখুন' : 'View All'}</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>

      {/* 6 Category Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
        {CATEGORIES.map((cat) => (
          <div
            key={cat.id}
            onClick={() => handleCategoryClick(cat.id)}
            className="group relative bg-white rounded-2xl border border-slate-200/80 hover:border-rose-400 p-4 flex flex-col items-center text-center shadow-xs hover:shadow-xl hover:shadow-slate-900/5 transition-all duration-300 cursor-pointer overflow-hidden transform hover:-translate-y-1"
          >
            {/* Background Subtle Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-slate-50/50 to-transparent group-hover:from-rose-50/40 transition-colors pointer-events-none" />

            {/* Thumbnail Image circle */}
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden mb-3.5 border border-slate-100 shadow-inner group-hover:scale-105 transition-transform duration-300">
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/15 group-hover:bg-black/5 transition-colors" />
              
              {/* Category Floating Icon */}
              <div className="absolute bottom-1 right-1 w-7 h-7 rounded-lg bg-white/95 text-slate-800 flex items-center justify-center shadow-sm">
                {getCategoryIcon(cat.icon)}
              </div>
            </div>

            {/* Title & Count */}
            <div className="relative z-10 w-full">
              <h3 className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-rose-600 transition-colors leading-tight line-clamp-1">
                {language === 'bn' ? cat.nameBn : cat.name}
              </h3>
              <p className="text-[11px] font-medium text-slate-400 mt-1">
                {cat.itemCount}+ {language === 'bn' ? 'আইটেম' : 'Items'}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
