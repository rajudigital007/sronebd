import React, { useState, useEffect } from 'react';
import { useShop } from '../../context/ShopContext';
import { PRODUCTS } from '../../data/products';
import { ProductCard } from '../common/ProductCard';
import { Flame, Clock, ArrowRight, Zap } from 'lucide-react';

export const FlashSaleSection: React.FC = () => {
  const { setSelectedCategory, setActivePage, language } = useShop();

  // 2 days, 15 hours, 42 mins, 18 secs initial countdown
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 15,
    minutes: 42,
    seconds: 18,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: 59, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const flashSaleProducts = PRODUCTS.filter((p) => p.isFlashSale);

  const formatDigit = (num: number) => num.toString().padStart(2, '0');

  return (
    <section className="bg-gradient-to-b from-rose-50/70 via-white to-white py-12 sm:py-16 border-y border-rose-100/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Flash Sale Header Banner */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 bg-white p-5 sm:p-6 rounded-3xl border border-rose-200/80 shadow-sm">
          {/* Title & Subtext */}
          <div>
            <div className="flex items-center gap-2 text-rose-600 font-black text-xs uppercase tracking-wider mb-1">
              <Flame className="w-4 h-4 fill-rose-600 animate-bounce" />
              <span>LIMITED TIME EXCLUSIVE DEALS</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <span>{language === 'bn' ? 'আজকের Flash Sale' : "Today's Flash Sale"}</span>
              <span className="text-xs bg-rose-600 text-white font-extrabold px-2.5 py-1 rounded-full uppercase">
                ৫০% পর্যন্ত ছাড়
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">
              {language === 'bn' ? 'সীমিত সময়ের জন্য বিশেষ মূল্য ও আকর্ষণীয় ডিসকাউন্ট' : 'Special limited-time discounted prices on bestselling products.'}
            </p>
          </div>

          {/* Live Countdown Box */}
          <div className="flex items-center gap-2 bg-slate-900 text-white p-3 sm:px-5 sm:py-3.5 rounded-2xl shadow-md border border-slate-800 flex-shrink-0">
            <div className="flex items-center gap-1.5 text-rose-400 font-bold text-xs mr-1 hidden sm:flex">
              <Clock className="w-4 h-4 animate-spin-slow" />
              <span>অফার শেষ হতে:</span>
            </div>

            <div className="flex items-center gap-1.5 font-mono">
              <div className="flex flex-col items-center bg-slate-800 px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-xl border border-slate-700 min-w-[36px] sm:min-w-[42px]">
                <span className="text-sm sm:text-lg font-black text-white">{formatDigit(timeLeft.days)}</span>
                <span className="text-[9px] text-slate-400 uppercase font-sans">দিন</span>
              </div>
              <span className="text-rose-500 font-bold text-base">:</span>

              <div className="flex flex-col items-center bg-slate-800 px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-xl border border-slate-700 min-w-[36px] sm:min-w-[42px]">
                <span className="text-sm sm:text-lg font-black text-white">{formatDigit(timeLeft.hours)}</span>
                <span className="text-[9px] text-slate-400 uppercase font-sans">ঘণ্টা</span>
              </div>
              <span className="text-rose-500 font-bold text-base">:</span>

              <div className="flex flex-col items-center bg-slate-800 px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-xl border border-slate-700 min-w-[36px] sm:min-w-[42px]">
                <span className="text-sm sm:text-lg font-black text-rose-400">{formatDigit(timeLeft.minutes)}</span>
                <span className="text-[9px] text-slate-400 uppercase font-sans">মিনিট</span>
              </div>
              <span className="text-rose-500 font-bold text-base">:</span>

              <div className="flex flex-col items-center bg-rose-600 px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-xl min-w-[36px] sm:min-w-[42px] animate-pulse">
                <span className="text-sm sm:text-lg font-black text-white">{formatDigit(timeLeft.seconds)}</span>
                <span className="text-[9px] text-rose-100 uppercase font-sans">সেকেন্ড</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {flashSaleProducts.map((product) => (
            <ProductCard key={product.id} product={product} showFlashProgress={true} />
          ))}
        </div>

        {/* Bottom View All Link */}
        <div className="mt-8 text-center">
          <button
            onClick={() => {
              setSelectedCategory('flash_sale');
              setActivePage('shop');
            }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-rose-600 hover:text-white text-rose-600 font-bold text-xs sm:text-sm rounded-xl border-2 border-rose-600 shadow-sm transition-all group"
          >
            <span>{language === 'bn' ? 'সকল Flash Sale অফার দেখুন' : 'View All Flash Sale Deals'}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
};
