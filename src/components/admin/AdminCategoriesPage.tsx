import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { CATEGORIES } from '../../data/categories';
import { 
  Layers, 
  Plus, 
  FolderPlus, 
  Package, 
  Check, 
  ArrowRight, 
  Baby, 
  BookOpen, 
  Gift, 
  Laptop, 
  Smartphone, 
  Flame, 
  LayoutGrid 
} from 'lucide-react';

export const AdminCategoriesPage: React.FC = () => {
  const { products, language } = useShop();

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Baby': return <Baby className="w-5 h-5 text-amber-500" />;
      case 'BookOpen': return <BookOpen className="w-5 h-5 text-emerald-500" />;
      case 'Gift': return <Gift className="w-5 h-5 text-rose-500" />;
      case 'Laptop': return <Laptop className="w-5 h-5 text-blue-500" />;
      case 'Smartphone': return <Smartphone className="w-5 h-5 text-indigo-500" />;
      case 'Flame': return <Flame className="w-5 h-5 text-rose-500" />;
      default: return <LayoutGrid className="w-5 h-5 text-slate-500" />;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
            <Layers className="w-6 h-6 text-rose-600" />
            ক্যাটাগরি ও সাব-ক্যাটাগরি ব্যবস্থাপনা
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            মোট {CATEGORIES.length} টি প্রধান ক্যাটাগরি ও সাব-ক্যাটাগরি গ্রুপ
          </p>
        </div>
      </div>

      {/* Categories Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {CATEGORIES.map((cat) => {
          const catProductsCount = products.filter((p) => p.category === cat.id).length;
          
          return (
            <div 
              key={cat.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-4 hover:border-slate-300 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-100">
                      {getCategoryIcon(cat.icon)}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm sm:text-base">{cat.nameBn}</h3>
                      <p className="text-[11px] text-slate-400 font-medium">{cat.name}</p>
                    </div>
                  </div>

                  <span className="text-xs font-mono font-bold bg-rose-50 text-rose-600 px-2.5 py-1 rounded-full border border-rose-100">
                    {catProductsCount} পণ্য
                  </span>
                </div>

                {/* Subcategories list */}
                <div className="mt-4 pt-3 border-t border-slate-100 space-y-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    সাব-ক্যাটাগরি তালিকা ({cat.subcategories.length})
                  </span>
                  
                  <div className="flex flex-wrap gap-1.5">
                    {cat.subcategories.map((sub, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg font-medium"
                      >
                        {sub.nameBn}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="font-mono">ID: {cat.id}</span>
                <span className="text-emerald-600 font-semibold flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> অ্যাক্টিভ স্টোর মেনু
                </span>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
