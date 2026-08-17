import React from 'react';
import { useShop } from '../../context/ShopContext';
import { PRODUCTS } from '../../data/products';
import { ProductCard } from '../common/ProductCard';
import { ArrowRight, Baby, BookOpen, Gift, Laptop, Smartphone } from 'lucide-react';
import { CategoryId } from '../../types';

interface SectionConfig {
  id: CategoryId;
  title: string;
  titleBn: string;
  subtitle: string;
  subtitleBn: string;
  icon: React.ReactNode;
  accentBg: string;
  bannerImage: string;
}

export const CategoryShowcase: React.FC = () => {
  const { setSelectedCategory, setActivePage, language } = useShop();

  const sections: SectionConfig[] = [
    {
      id: 'kids',
      title: 'Kids Collection',
      titleBn: '🧸 Kids Collection',
      subtitle: 'For children’s fun, creativity & brain development',
      subtitleBn: 'শিশুদের আনন্দ ও শেখার জন্য',
      icon: <Baby className="w-5 h-5 text-amber-500" />,
      accentBg: 'bg-amber-500',
      bannerImage: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'books_stationery',
      title: 'Books & Stationery',
      titleBn: '📚 Books & Stationery',
      subtitle: 'Everything needed for modern study and work',
      subtitleBn: 'শিক্ষার প্রয়োজনীয় সবকিছু',
      icon: <BookOpen className="w-5 h-5 text-blue-500" />,
      accentBg: 'bg-blue-600',
      bannerImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'gift_lifestyle',
      title: 'Gift & Lifestyle',
      titleBn: '🎁 Gift & Lifestyle',
      subtitle: 'Thoughtful gifts and curated home lifestyle decor',
      subtitleBn: 'প্রিয়জনকে উপহার দিন',
      icon: <Gift className="w-5 h-5 text-rose-500" />,
      accentBg: 'bg-rose-500',
      bannerImage: 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'computer',
      title: 'Computer & Accessories',
      titleBn: '💻 Computer & Accessories',
      subtitle: 'High performance peripherals and workspace gear',
      subtitleBn: 'আপনার প্রয়োজনীয় টেক অ্যাক্সেসরিজ',
      icon: <Laptop className="w-5 h-5 text-indigo-500" />,
      accentBg: 'bg-indigo-600',
      bannerImage: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'mobile_electronics',
      title: 'Mobile & Electronics',
      titleBn: '📱 Mobile & Electronics',
      subtitle: 'Everyday smart gadgets, fast chargers and audio',
      subtitleBn: 'স্মার্ট লাইফের প্রয়োজনীয় গ্যাজেট',
      icon: <Smartphone className="w-5 h-5 text-cyan-600" />,
      accentBg: 'bg-cyan-600',
      bannerImage: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80',
    },
  ];

  const handleViewCategory = (catId: CategoryId) => {
    setSelectedCategory(catId);
    setActivePage('shop');
  };

  return (
    <div className="space-y-12 sm:space-y-16 py-8">
      {sections.map((sec) => {
        const categoryProducts = PRODUCTS.filter((p) => p.category === sec.id).slice(0, 4);

        return (
          <section key={sec.id} className="max-w-7xl mx-auto px-4 sm:px-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 pb-3 border-b border-slate-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center border border-slate-200">
                  {sec.icon}
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">
                    {language === 'bn' ? sec.titleBn : sec.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 font-medium">
                    “{language === 'bn' ? sec.subtitleBn : sec.subtitle}”
                  </p>
                </div>
              </div>

              <button
                onClick={() => handleViewCategory(sec.id)}
                className="text-xs sm:text-sm font-bold text-[#0f2744] hover:text-rose-600 flex items-center gap-1 transition-colors group self-start sm:self-auto"
              >
                <span>{language === 'bn' ? 'সব পণ্য দেখুন' : 'View All'}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            {/* Products Row */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6">
              {categoryProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
};
