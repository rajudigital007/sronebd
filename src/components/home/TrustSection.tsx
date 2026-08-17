import React from 'react';
import { Truck, ShieldCheck, CreditCard, RotateCcw, Headphones, Award } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const TrustSection: React.FC = () => {
  const { language } = useShop();

  const trustItems = [
    {
      icon: <Truck className="w-8 h-8 text-rose-600" />,
      title: 'দ্রুত ডেলিভারি',
      titleEn: 'Fast Delivery',
      desc: 'দেশব্যাপী দ্রুত ও নির্ভরযোগ্য ডেলিভারি সুবিধা (ঢাকা ২৪-৪৮ ঘণ্টা, সারা বাংলাদেশ ২-৪ দিন)',
      descEn: 'Nationwide reliable fast shipping with real-time tracking',
      bg: 'bg-rose-50/70',
      border: 'border-rose-200/60',
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-blue-600" />,
      title: 'নিরাপদ কেনাকাটা',
      titleEn: 'Secure Shopping',
      desc: 'নিরাপদ ও সহজ অর্ডার ব্যবস্থা, আপনার তথ্যের শতভাগ গোপনীয়তা নিশ্চিত',
      descEn: 'Safe encrypted checkout & 100% verified authentic items',
      bg: 'bg-blue-50/70',
      border: 'border-blue-200/60',
    },
    {
      icon: <CreditCard className="w-8 h-8 text-emerald-600" />,
      title: 'সহজ পেমেন্ট',
      titleEn: 'Flexible Payment',
      desc: 'Cash on Delivery, বিকাশ, নগদ, রকেট ও ভিসা/মাস্টারকার্ড পেমেন্ট',
      descEn: 'Cash on Delivery, bKash, Nagad & card options available',
      bg: 'bg-emerald-50/70',
      border: 'border-emerald-200/60',
    },
    {
      icon: <RotateCcw className="w-8 h-8 text-amber-600" />,
      title: 'সহজ রিটার্ন',
      titleEn: 'Easy Returns',
      desc: 'কোনো সমস্যা বা অমিল থাকলে ৭ দিনের মধ্যে সহজ রিটার্ন ও পরিবর্তন পলিসি',
      descEn: 'Hassle-free 7-day return policy for eligible products',
      bg: 'bg-amber-50/70',
      border: 'border-amber-200/60',
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs">
        <div className="text-center max-w-xl mx-auto mb-8">
          <span className="text-xs font-bold text-rose-600 uppercase tracking-wider">
            WHY CHOOSE SR ONE BD
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
            {language === 'bn' ? 'কেন আমরা আপনার বিশ্বস্ত শপিং পার্টনার?' : 'Why Shop with SR One BD?'}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustItems.map((item, idx) => (
            <div
              key={idx}
              className={`p-5 rounded-2xl ${item.bg} border ${item.border} flex flex-col items-start transition-all duration-300 hover:shadow-md hover:-translate-y-0.5`}
            >
              <div className="p-3 bg-white rounded-xl shadow-xs mb-4">
                {item.icon}
              </div>
              <h3 className="text-base font-extrabold text-slate-900 mb-1.5">
                {language === 'bn' ? item.title : item.titleEn}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {language === 'bn' ? item.desc : item.descEn}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
