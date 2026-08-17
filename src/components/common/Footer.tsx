import React from 'react';
import { useShop } from '../../context/ShopContext';
import { Logo } from './Logo';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  CreditCard,
  Facebook,
  Youtube,
  Instagram,
  Heart
} from 'lucide-react';
import { CategoryId } from '../../types';

export const Footer: React.FC = () => {
  const { setActivePage, setSelectedCategory, language } = useShop();

  const handleCategoryClick = (catId: CategoryId) => {
    setSelectedCategory(catId);
    setActivePage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0b1b2d] text-slate-300 pt-12 pb-24 lg:pb-12 border-t border-slate-800">
      {/* Top trust band */}
      <div className="max-w-7xl mx-auto px-4 pb-12 border-b border-slate-800/80">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 flex-shrink-0">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">দেশব্যাপী হোম ডেলিভারি</h4>
              <p className="text-xs text-slate-400 mt-0.5">ঢাকা ও সারা বাংলাদেশে দ্রুত পৌঁছানো হয়</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 flex-shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">১০০% অথেনটিক পণ্য</h4>
              <p className="text-xs text-slate-400 mt-0.5">সরাসরি ব্র‍্যান্ড সোর্স থেকে সংগৃহীত</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">সহজ রিটার্ন পলিসি</h4>
              <p className="text-xs text-slate-400 mt-0.5">৭ দিনের মধ্যে সহজে পরিবর্তন সুবিধা</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 flex-shrink-0">
              <CreditCard className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">নিরাপদ পেমেন্ট গেটওয়ে</h4>
              <p className="text-xs text-slate-400 mt-0.5">ক্যাশ অন ডেলিভারি ও মোবাইল ব্যাংকিং</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main 4-Column Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Column 1: Brand & Contact Info (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white/10 p-2.5 rounded-2xl inline-block backdrop-blur-xs">
              <Logo size="md" />
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              <strong>SR One BD (sronebd.com)</strong> — আপনার নির্ভরযোগ্য ও প্রিমিয়াম জেনারেল ই-কমার্স শপিং প্ল্যাটফর্ম। বাচ্চাদের খেলনা, বই ও স্টেশনারি, উপহার সামগ্রী, কম্পিউটার এবং মোবাইল অ্যাক্সেসরিজের এক বিশাল সমাহার।
            </p>

            <div className="space-y-2 pt-2 text-xs text-slate-300">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-rose-500 flex-shrink-0" />
                <span>হাউজ # ৪২, রোড # ১১, সেক্টর # ৪, উত্তরা, ঢাকা-১২৩০</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-rose-500 flex-shrink-0" />
                <span>হটলাইন: <strong>০১৭১২-৩৪৫৬৭৮</strong> (সকাল ৯টা - রাত ১০টা)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-rose-500 flex-shrink-0" />
                <span>ইমেইল: support@sronebd.com</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>অনলাইন অর্ডার: সপ্তাহের ৭ দিন, ২৪ ঘণ্টা সক্রিয়</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-3">
              <a
                href="#facebook"
                aria-label="Facebook"
                className="w-8 h-8 rounded-xl bg-slate-800 hover:bg-blue-600 text-white flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#youtube"
                aria-label="YouTube"
                className="w-8 h-8 rounded-xl bg-slate-800 hover:bg-red-600 text-white flex items-center justify-center transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="#instagram"
                aria-label="Instagram"
                className="w-8 h-8 rounded-xl bg-slate-800 hover:bg-pink-600 text-white flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#tiktok"
                aria-label="TikTok"
                className="w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center transition-colors font-bold text-xs"
              >
                TK
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-rose-600 pb-2 inline-block">
              কুইক লিংকস
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => { setActivePage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-rose-400 transition-colors"
                >
                  হোম পেজ (Home)
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setActivePage('shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-rose-400 transition-colors"
                >
                  সকল পণ্য (Shop)
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setActivePage('courier'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-rose-400 transition-colors font-semibold text-rose-300 flex items-center gap-1"
                >
                  <span>🚚 কুরিয়ার & ডেলিভারি হাব</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setActivePage('tracking'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-rose-400 transition-colors font-semibold text-rose-400"
                >
                  🔥 অর্ডার ট্র্যাক করুন (Track Order)
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setActivePage('about'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-rose-400 transition-colors"
                >
                  আমাদের সম্পর্কে (About Us)
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setActivePage('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-rose-400 transition-colors"
                >
                  যোগাযোগ ও সাপোর্ট (Contact Us)
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setActivePage('account'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-rose-400 transition-colors"
                >
                  আমার অ্যাকাউন্ট (Account)
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setActivePage('admin'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-rose-400 transition-colors font-bold text-slate-300 flex items-center gap-1"
                >
                  <span>🔒 মার্চেন্ট অ্যাডমিন প্যানেল</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Service */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-rose-600 pb-2 inline-block">
              কাস্টমার সার্ভিস
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => { setActivePage('shipping-policy'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-rose-400 transition-colors"
                >
                  ডেলিভারি ও শিপিং পলিসি
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setActivePage('return-policy'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-rose-400 transition-colors"
                >
                  রিটার্ন ও রিফান্ড পলিসি
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setActivePage('privacy'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-rose-400 transition-colors"
                >
                  প্রাইভেসি পলিসি
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setActivePage('terms'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-rose-400 transition-colors"
                >
                  শর্তাবলী ও নীতিমালা (Terms)
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setActivePage('faq'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-rose-400 transition-colors"
                >
                  সাধারণ জিজ্ঞাসা (FAQ)
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Main Categories */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-rose-600 pb-2 inline-block">
              মূল ক্যাটাগরি
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <button onClick={() => handleCategoryClick('kids')} className="hover:text-rose-400 transition-colors">
                  🧸 বাচ্চাদের পণ্য (Kids)
                </button>
              </li>
              <li>
                <button onClick={() => handleCategoryClick('books_stationery')} className="hover:text-rose-400 transition-colors">
                  📚 বই ও স্টেশনারি (Books)
                </button>
              </li>
              <li>
                <button onClick={() => handleCategoryClick('gift_lifestyle')} className="hover:text-rose-400 transition-colors">
                  🎁 গিফট & লাইফস্টাইল (Gifts)
                </button>
              </li>
              <li>
                <button onClick={() => handleCategoryClick('computer')} className="hover:text-rose-400 transition-colors">
                  💻 কম্পিউটার ও অ্যাক্সেসরিজ
                </button>
              </li>
              <li>
                <button onClick={() => handleCategoryClick('mobile_electronics')} className="hover:text-rose-400 transition-colors">
                  📱 মোবাইল ও ইলেকট্রনিক্স
                </button>
              </li>
              <li>
                <button onClick={() => handleCategoryClick('flash_sale')} className="hover:text-rose-400 transition-colors font-bold text-rose-400">
                  🔥 অফার & Flash Sale
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Payment Methods BD & Security */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center flex-wrap gap-2 text-xs text-slate-400">
            <span className="font-semibold text-slate-300 mr-1">পেমেন্ট মেথড:</span>
            <span className="px-2 py-1 rounded bg-slate-800 text-pink-400 font-bold border border-pink-500/30">bKash</span>
            <span className="px-2 py-1 rounded bg-slate-800 text-orange-400 font-bold border border-orange-500/30">Nagad</span>
            <span className="px-2 py-1 rounded bg-slate-800 text-purple-400 font-bold border border-purple-500/30">Rocket</span>
            <span className="px-2 py-1 rounded bg-slate-800 text-blue-400 font-bold border border-blue-500/30">VISA / Master</span>
            <span className="px-2 py-1 rounded bg-slate-800 text-emerald-400 font-bold border border-emerald-500/30">Cash on Delivery</span>
          </div>

          <div className="text-xs text-slate-500 flex items-center gap-1">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>for Bangladesh E-commerce</span>
          </div>
        </div>

        {/* Copyright notice */}
        <div className="mt-6 pt-6 border-t border-slate-800/60 text-center text-xs text-slate-500">
          <p>© 2026 <strong>SR One BD</strong> (sronebd.com). All Rights Reserved. সবকিছু এক জায়গায়।</p>
        </div>
      </div>
    </footer>
  );
};
