import React, { useState, useEffect } from 'react';
import { useShop } from '../../context/ShopContext';
import { 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  ArrowRight, 
  Flame, 
  ShieldCheck, 
  ShoppingBag 
} from 'lucide-react';
import { CategoryId } from '../../types';

interface Slide {
  id: number;
  tag: string;
  tagBn: string;
  title: string;
  titleBn: string;
  subtitle: string;
  subtitleBn: string;
  badge: string;
  category: CategoryId;
  bgGradient: string;
  image: string;
}

export const HeroSlider: React.FC = () => {
  const { setActivePage, setSelectedCategory, language } = useShop();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slides: Slide[] = [
    {
      id: 1,
      tag: 'HOT DEALS',
      tagBn: 'মেগা অফার',
      title: 'বিশেষ Flash Sale — Up to 50% Off',
      titleBn: 'বিশেষ Flash Sale — ৫০% পর্যন্ত মেগা ছাড়',
      subtitle: 'Premium gadgets, stationery, toys & lifestyle products at unbeatable prices.',
      subtitleBn: 'মানসম্মত পণ্য, আকর্ষণীয় দাম এবং দেশব্যাপী ক্যাশ অন ডেলিভারি সুবিধা।',
      badge: '🔥 সীমিত সময়ের ডিল',
      category: 'flash_sale',
      bgGradient: 'from-[#0b1a2e] via-[#0f2744] to-[#1e3a8a]',
      image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1000&q=80',
    },
    {
      id: 2,
      tag: 'KIDS & BABY',
      tagBn: 'বাচ্চাদের পণ্য',
      title: 'Kids Collection — Fun & Learning Toys',
      titleBn: 'Kids Collection — শিশুদের আনন্দ ও শেখার জন্য',
      subtitle: 'Montessori educational puzzles, sensory learning cards and creative building blocks.',
      subtitleBn: 'শিশুদের মেধা বিকাশ, স্ক্রিন-ফ্রি শিক্ষণীয় খেলনা ও আর্ট সামগ্রী।',
      badge: '🧸 কিডস ফেভারিট',
      category: 'kids',
      bgGradient: 'from-[#0d2137] via-[#1a365d] to-[#7c2d12]',
      image: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=1000&q=80',
    },
    {
      id: 3,
      tag: 'TECH & GADGETS',
      tagBn: 'টেক ও গ্যাজেট',
      title: 'Computer & Accessories — Tech Deals',
      titleBn: 'Computer & Accessories — টেক পণ্যে বিশেষ অফার',
      subtitle: 'Mechanical RGB keyboards, silent wireless mice, 4K USB-C hubs & webcams.',
      subtitleBn: 'আপনার প্রয়োজনীয় সেরা কম্পিউটার, ল্যাপটপ ও মোবাইল অ্যাক্সেসরিজ।',
      badge: '💻 টপ রেটেড গ্যাজেট',
      category: 'computer',
      bgGradient: 'from-[#0a192f] via-[#0f2744] to-[#134e4a]',
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1000&q=80',
    },
    {
      id: 4,
      tag: 'BOOKS & CRAFT',
      tagBn: 'বই ও স্টেশনারি',
      title: 'Books & Stationery — Study Essentials',
      titleBn: 'Books & Stationery — শিক্ষার প্রয়োজনীয় সবকিছু',
      subtitle: 'Premium leather journals, dual-tip artist markers & ergonomic wooden bookstands.',
      subtitleBn: 'স্কুল, কলেজ ও অফিসের জন্য আকর্ষণীয় প্রিমিয়াম স্টেশনারি সম্ভার।',
      badge: '📚 প্রিমিয়াম স্টেশনারি',
      category: 'books_stationery',
      bgGradient: 'from-[#111827] via-[#1e293b] to-[#4c1d95]',
      image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1000&q=80',
    },
  ];

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isPaused, slides.length]);

  const goToPrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const current = slides[currentSlide];

  const handleShopNow = (cat: CategoryId) => {
    setSelectedCategory(cat);
    setActivePage('shop');
  };

  return (
    <section 
      className="relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-xl mx-4 sm:mx-6 lg:mx-auto max-w-7xl mt-4 sm:mt-6 bg-[#0f2744]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className={`relative min-h-[380px] sm:min-h-[440px] md:min-h-[480px] bg-gradient-to-r ${current.bgGradient} transition-colors duration-700 flex items-center`}>
        {/* Background glow & subtle overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(225,29,72,0.15),transparent_70%)] pointer-events-none" />
        
        <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 lg:px-14 py-10 z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Text Content */}
          <div className="lg:col-span-7 text-white space-y-4 sm:space-y-5">
            {/* Tag Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-1 rounded-full text-xs font-bold tracking-wide text-rose-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{current.badge}</span>
            </div>

            {/* Headline */}
            <div className="space-y-2">
              <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.15] text-white">
                {language === 'bn' ? current.titleBn : current.title}
              </h1>
              <p className="text-sm sm:text-base text-slate-200/90 font-normal leading-relaxed max-w-xl">
                {language === 'bn' ? current.subtitleBn : current.subtitle}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => handleShopNow(current.category)}
                className="px-6 py-3.5 bg-rose-600 hover:bg-rose-500 active:scale-98 text-white text-xs sm:text-sm font-bold rounded-xl shadow-lg shadow-rose-900/30 flex items-center gap-2 transition-all cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{language === 'bn' ? 'এখনই শপ করুন' : 'Shop Now'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  setSelectedCategory('flash_sale');
                  setActivePage('shop');
                }}
                className="px-6 py-3.5 bg-white/10 hover:bg-white/20 active:scale-98 text-white border border-white/20 text-xs sm:text-sm font-bold rounded-xl backdrop-blur-md flex items-center gap-2 transition-all cursor-pointer"
              >
                <Flame className="w-4 h-4 text-rose-400" />
                <span>{language === 'bn' ? 'অফার দেখুন' : 'View Deals'}</span>
              </button>
            </div>

            {/* Micro value props */}
            <div className="flex items-center gap-4 sm:gap-6 pt-2 text-[11px] sm:text-xs text-slate-300 font-medium">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                ১০০% জেনুইন
              </span>
              <span>•</span>
              <span>দেশব্যাপী ক্যাশ অন ডেলিভারি</span>
              <span>•</span>
              <span>৭ দিনের রিটার্ন</span>
            </div>
          </div>

          {/* Right Product Spotlight Image */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            <div className="relative w-full max-w-sm sm:max-w-md aspect-4/3 rounded-2xl overflow-hidden shadow-2xl border-2 border-white/10 group">
              <img
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover object-center transform transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              
              {/* Floating promotional badge */}
              <div className="absolute bottom-3 left-3 bg-[#0f2744]/90 backdrop-blur-md text-white border border-white/20 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-lg">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>SR One BD ভেরিফাইড অফার</span>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Arrow Controls */}
        <button
          onClick={goToPrev}
          aria-label="Previous Slide"
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/30 hover:bg-black/60 text-white flex items-center justify-center backdrop-blur-xs transition-colors z-20 border border-white/10"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={goToNext}
          aria-label="Next Slide"
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/30 hover:bg-black/60 text-white flex items-center justify-center backdrop-blur-xs transition-colors z-20 border border-white/10"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Slide Indicator Dots */}
        <div className="absolute bottom-4 inset-x-0 flex justify-center items-center gap-2 z-20">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentSlide === idx ? 'w-8 bg-rose-500' : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
