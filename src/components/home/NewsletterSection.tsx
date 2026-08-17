import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { Mail, Send, Sparkles, CheckCircle2 } from 'lucide-react';

export const NewsletterSection: React.FC = () => {
  const { showToast, language } = useShop();
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('ভুল ইমেইল', 'অনুগ্রহ করে সঠিক ইমেইল অ্যাড্রেস লিখুন।', 'warning');
      return;
    }
    setIsSubscribed(true);
    showToast(
      'সাবস্ক্রিপশন সম্পন্ন হয়েছে!',
      'ধন্যবাদ! আপনি এখন থেকে বিশেষ অফার ও কুপন ডিসকাউন্ট সবার আগে পাবেন।'
    );
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="relative overflow-hidden bg-gradient-to-br from-[#0f2744] via-[#163861] to-[#0f2744] text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-700">
        {/* Background ambient elements */}
        <div className="absolute -right-16 -top-16 w-64 h-64 bg-rose-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-16 -bottom-16 w-64 h-64 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-2xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-rose-400 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>EXCLUSIVES & SPECIAL DEALS</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight">
            {language === 'bn' ? 'নতুন অফার মিস করবেন না!' : "Don't Miss Any Hot Deals!"}
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-lg mx-auto">
            {language === 'bn'
              ? 'নতুন পণ্য, বিশেষ অফার ও Flash Sale-এর খবর পেতে সাবস্ক্রাইব করুন। প্রথম অর্ডারে পাবেন ১০% অতিরিক্ত ছাড়!'
              : 'Subscribe to get weekly updates on flash sales, new gadgets and exclusive promo codes.'}
          </p>

          {/* Form */}
          {isSubscribed ? (
            <div className="bg-emerald-500/20 border border-emerald-500/40 p-4 rounded-2xl flex items-center justify-center gap-2 text-emerald-300 font-bold text-sm">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span>ধন্যবাদ! আপনি সফলভাবে সাবস্ক্রাইব করেছেন।</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto pt-2">
              <div className="relative flex-1">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={language === 'bn' ? 'আপনার ইমেইল লিখুন' : 'Enter your email address'}
                  className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:bg-white/20 focus:border-rose-500 transition-all font-sans"
                  required
                />
              </div>

              <button
                type="submit"
                className="px-6 py-3 bg-rose-600 hover:bg-rose-500 active:scale-98 text-white text-xs sm:text-sm font-bold rounded-xl shadow-lg shadow-rose-900/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>{language === 'bn' ? 'Subscribe' : 'Subscribe'}</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}

          <p className="text-[11px] text-slate-400">
            আমরা স্প্যাম করি না। যেকোনো সময় আনসাবস্ক্রাইব করতে পারবেন।
          </p>
        </div>
      </div>
    </section>
  );
};
