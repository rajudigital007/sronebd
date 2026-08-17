import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { 
  Building2, 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  HelpCircle, 
  Send, 
  CheckCircle2, 
  Sparkles,
  ChevronDown
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { language } = useShop();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold text-rose-600 uppercase tracking-widest">
          OUR MISSION & STORY
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          {language === 'bn' ? 'আমাদের সম্পর্কে — SR One BD' : 'About SR One BD'}
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          {language === 'bn'
            ? '“সবকিছু এক জায়গায়” — এই প্রতিপাদ্যকে সামনে রেখে বাংলাদেশের প্রতিটি প্রান্তে নির্ভরযোগ্য ও প্রিমিয়াম অনলাইন শপিং অভিজ্ঞতা পৌঁছে দেওয়াই আমাদের লক্ষ্য।'
            : '“Your One-Stop Online Shop” — Delivering authentic premium products and exceptional e-commerce service across Bangladesh.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white rounded-3xl border border-slate-200/80 shadow-xs space-y-3">
          <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-slate-900 text-base">১০০% জেনুইন পণ্য</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            আমরা সরাসরি মূল উৎপাদনকারী ও অনুমোদিত পরিবেশকদের কাছ থেকে কোয়ালিটি নিশ্চিত করে পণ্য সংগ্রহ করি।
          </p>
        </div>

        <div className="p-6 bg-white rounded-3xl border border-slate-200/80 shadow-xs space-y-3">
          <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center">
            <Truck className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-slate-900 text-base">দ্রুততম ডেলিভারি</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            ঢাকার মধ্যে ১-২ দিন এবং ঢাকার বাইরে সারা বাংলাদেশে ২-৪ কার্যদিবসের মধ্যে নির্ভরযোগ্য ডেলিভারি।
          </p>
        </div>

        <div className="p-6 bg-white rounded-3xl border border-slate-200/80 shadow-xs space-y-3">
          <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center">
            <RotateCcw className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-slate-900 text-base">৭ দিনের রিটার্ন সুবিধা</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            পণ্যে কোনো সমস্যা বা ত্রুটি থাকলে তাৎক্ষণিক ও ঝামেলাহীন রিপ্লেসমেন্ট এবং ক্যাশ রিফান্ড সেবা।
          </p>
        </div>
      </div>

      <div className="bg-[#0f2744] text-white p-8 sm:p-10 rounded-3xl space-y-4">
        <h2 className="text-xl font-bold">আমাদের প্রতিশ্রুতি</h2>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          SR One BD একটি বিশ্বস্ত আধুনিক ই-কমার্স প্ল্যাটফর্ম। ইলেকট্রনিক্স, মোবাইল ও কম্পিউটার এক্সেসরিজ, শিশুদের খেলনা, বই ও স্টেশনারি থেকে শুরু করে লাইফস্টাইল পর্যন্ত সব ধরনের পণ্য আমরা সাশ্রয়ী মূল্যে প্রদান করি। গ্রাহকের সন্তুষ্টিই আমাদের সর্বোচ্চ প্রেরণা।
        </p>
      </div>
    </div>
  );
};

export const ContactPage: React.FC = () => {
  const { language } = useShop();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-10">
      <div className="text-center max-w-xl mx-auto space-y-2">
        <span className="text-xs font-bold text-rose-600 uppercase tracking-widest">
          GET IN TOUCH
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900">
          {language === 'bn' ? 'যোগাযোগ করুন' : 'Contact Us'}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          যেকোনো প্রশ্ন, পণ্যের অনুসন্ধান বা সহযোগিতার জন্য আমাদের সাথে সরাসরি যোগাযোগ করুন।
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Contact Info */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-6">
            <h3 className="font-bold text-slate-900 text-base">আমাদের কাস্টমার কেয়ার</h3>
            
            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-rose-600 mt-0.5" />
                <div>
                  <strong className="block text-slate-800">হটলাইন নম্বর:</strong>
                  <span className="text-slate-600 font-mono">০১৭১২-৩৪৫৬৭৮ / ০১৯৮৭-৬৫৪৩২১</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-rose-600 mt-0.5" />
                <div>
                  <strong className="block text-slate-800">ইমেইল:</strong>
                  <span className="text-slate-600">support@sronebd.com</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-rose-600 mt-0.5" />
                <div>
                  <strong className="block text-slate-800">প্রধান কার্যালয়:</strong>
                  <span className="text-slate-600">হাউজ #১২, রোড #০৫, ধানমন্ডি, ঢাকা-১২০৫, বাংলাদেশ</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-rose-600 mt-0.5" />
                <div>
                  <strong className="block text-slate-800">অফিস সময়:</strong>
                  <span className="text-slate-600">শনিবার – বৃহস্পতিবার: সকাল ৯টা থেকে রাত ১০টা</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Message Form */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs">
            {submitted ? (
              <div className="p-8 text-center space-y-3">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-slate-900 text-lg">মেসেজ পাঠানো সফল হয়েছে!</h3>
                <p className="text-xs text-slate-500">
                  ধন্যবাদ। আমাদের কাস্টমার সাপোর্ট টিম অতি দ্রুত আপনার সাথে যোগাযোগ করবে।
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: '', phone: '', email: '', message: '' });
                  }}
                  className="px-5 py-2 bg-slate-100 text-xs font-bold text-slate-700 rounded-xl"
                >
                  নতুন বার্তা পাঠান
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-bold text-slate-900 text-base mb-4">আমাদের সরাসরি বার্তা পাঠান</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">আপনার নাম *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="মোঃ কামরুল ইসলাম"
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-rose-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">ফোন নম্বর *</label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="017XXXXXXXX"
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-rose-500 font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">ইমেইল এড্রেস</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@domain.com"
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-rose-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">আপনার বার্তা / মেসেজ *</label>
                  <textarea
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="আপনার প্রশ্ন বা মতামত বিস্তারিত লিখুন..."
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-rose-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs sm:text-sm rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>বার্তা পাঠান (Send Message)</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const FAQPage: React.FC = () => {
  const faqs = [
    {
      q: 'অর্ডার করার কতদিনের মধ্যে আমি ডেলিভারি পাব?',
      a: 'ঢাকার মেট্রোপলিটন এলাকার মধ্যে ১-২ কার্যদিবস এবং ঢাকার বাইরে সারা বাংলাদেশে ২-৪ কার্যদিবসের মধ্যে পণ্য পৌঁছে দেওয়া হয়।',
    },
    {
      q: 'আমি কি ক্যাশ অন ডেলিভারি (COD) পদ্ধতিতে পণ্য নিতে পারব?',
      a: 'হ্যাঁ, SR One BD-তে সারা বাংলাদেশে ক্যাশ অন ডেলিভারি সুবিধা রয়েছে। পণ্য হাতে পেয়ে চেক করে ডেলিভারিম্যানকে টাকা পরিশোধ করতে পারবেন।',
    },
    {
      q: 'বিকাশ বা নগদে অগ্রিম পেমেন্ট করার কোনো নিয়ম আছে কি?',
      a: 'চেকআউটের সময় আপনি বিকাশ বা নগদ পেমেন্ট গেটওয়ের মাধ্যমে সরাসরি নিরাপদভাবে পেমেন্ট সম্পন্ন করতে পারবেন।',
    },
    {
      q: 'পণ্য পছন্দ না হলে বা ত্রুটি থাকলে রিটার্ন করার নিয়ম কী?',
      a: 'পণ্য গ্রহণের পর ৭ দিনের মধ্যে আমাদের কাস্টমার সার্ভিসে অবহিত করে সম্পূর্ণ ফ্রিতে রিপ্লেসমেন্ট অথবা রিফান্ড গ্রহণ করতে পারবেন।',
    },
    {
      q: 'ডেলিভারি চার্জ কত?',
      a: 'ঢাকার ভেতরে ডেলিভারি চার্জ ৬০ টাকা এবং ঢাকার বাইরে ১২০ টাকা। ২০০০ টাকার বেশি অর্ডারে সারা দেশে ডেলিভারি সম্পূর্ণ ফ্রি!',
    },
  ];

  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-8">
      <div className="text-center space-y-2">
        <span className="text-xs font-bold text-rose-600 uppercase tracking-widest">
          FREQUENTLY ASKED QUESTIONS
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">সাধারণ জিজ্ঞাসাসমূহ (FAQ)</h1>
      </div>

      <div className="space-y-3">
        {faqs.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden transition-all shadow-xs"
            >
              <button
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer font-bold text-xs sm:text-sm text-slate-900"
              >
                <span>{item.q}</span>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180 text-rose-600' : ''}`} />
              </button>
              {isOpen && (
                <div className="px-4 sm:px-5 pb-5 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-100">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const PolicyPage: React.FC<{ type: 'terms' | 'privacy' | 'return' | 'shipping' }> = ({ type }) => {
  const content = {
    terms: {
      title: 'শর্তাবলী ও নীতিমালা (Terms & Conditions)',
      body: 'SR One BD ব্যবহার করার জন্য আপনাকে স্বাগতম। এই ওয়েবসাইটের মাধ্যমে পণ্য ক্রয়ের পূর্বে আমাদের শর্তাবলী মনোযোগ দিয়ে পড়ুন। অর্ডারের সময় সঠিক নাম, ঠিকানা ও ফোন নম্বর প্রদান করতে হবে। ভুয়া বা অযৌক্তিক অর্ডার বাতিল করার অধিকার কর্তৃপক্ষ সংরক্ষণ করে।',
    },
    privacy: {
      title: 'প্রাইভেসি পলিসি (Privacy Policy)',
      body: 'আমাদের প্ল্যাটফর্মে আপনার ব্যক্তিগত তথ্য যেমন ফোন নম্বর, ইমেইল ও ডেলিভারি ঠিকানা সম্পূর্ণ সুরক্ষিত রাখা হয়। আমরা কোনো অবস্থাতেই তৃতীয় পক্ষের সাথে গ্রাহকের গোপনীয় তথ্য শেয়ার বা বিক্রয় করি না।',
    },
    return: {
      title: 'রিটার্ন ও রিফান্ড পলিসি (Return & Refund Policy)',
      body: 'পণ্য পাওয়ার ৭ দিনের মধ্যে যেকোনো ক্ষতিগ্রস্থ, ত্রুটিপূর্ণ বা ভুল পণ্য সম্পূর্ণ বিনামূল্যে পরিবর্তন করে দেওয়া হয়। রিটার্ন প্রক্রিয়া শুরু করতে পণ্যটির আনবক্সিং ভিডিও বা ছবি আমাদের হেল্পলাইনে প্রেরণ করুন। রিফান্ড অনুরোধের ৩-৫ কার্যদিবসের মধ্যে গ্রাহকের বিকাশ বা ব্যাংক একাউন্টে টাকা ফেরত প্রদান করা হবে।',
    },
    shipping: {
      title: 'ডেলিভারি ও শিপিং পলিসি (Shipping Policy)',
      body: 'আমরা দেশের শীর্ষস্থানীয় কুরিয়ার সার্ভিস (Steadfast, Pathao, RedX, Paperfly) দ্বারা সারা বাংলাদেশে সর্বোচ্চ নিরাপত্তায় পণ্য সরবরাহ করি। ঢাকার ভিতরে ডেলিভারি সময় ১-২ দিন এবং ঢাকার বাইরে ২-৪ কার্যদিবস। ২০০০ টাকার উপরে যেকোনো অর্ডারে ডেলিভারি চার্জ সম্পূর্ণ ফ্রি।',
    },
  }[type];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-6">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 border-b border-slate-100 pb-4">
        {content.title}
      </h1>
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs text-xs sm:text-sm text-slate-600 leading-relaxed space-y-4">
        <p>{content.body}</p>
        <p>যেকোনো জিজ্ঞাসা বা তথ্যের জন্য আমাদের কাস্টমার কেয়ারে কল করুন: <strong>০১৭১২-৩৪৫৬৭৮</strong> অথবা ইমেইল করুন: <strong>support@sronebd.com</strong></p>
      </div>
    </div>
  );
};
