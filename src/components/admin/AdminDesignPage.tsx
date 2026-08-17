import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { 
  Palette, 
  Layout, 
  Sliders, 
  Eye, 
  Sparkles, 
  Check, 
  Save, 
  Image as ImageIcon, 
  Type, 
  Layers, 
  CheckCircle2, 
  RefreshCw, 
  Smartphone, 
  Monitor, 
  Plus, 
  Trash2, 
  ArrowRight,
  Flame,
  ShieldCheck,
  ShoppingBag
} from 'lucide-react';

export const AdminDesignPage: React.FC = () => {
  const { storeSettings, updateStoreSettings, language, setActivePage } = useShop();

  const [activeTab, setActiveTab] = useState<'theme' | 'sections' | 'banners' | 'announcement' | 'branding'>('theme');
  const [selectedThemePreset, setSelectedThemePreset] = useState<string>('classic_navy');
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Sections toggle states
  const [sectionConfig, setSectionConfig] = useState({
    showHeroSlider: true,
    showCategoryGrid: true,
    showFlashSale: true,
    showCategoryShowcase: true,
    showBestSellers: true,
    showNewArrivals: true,
    showTrustBadges: true,
    showNewsletter: true,
    showMarquee: true,
  });

  // Announcement Bar Form
  const [announcementBn, setAnnouncementBn] = useState(storeSettings.announcementBn || '🔥 স্পেশাল অফার: সারা বাংলাদেশে ৳২,৫০০+ অর্ডারে ডেলিভারি ফ্রি! ক্যাশ অন ডেলিভারি সুবিধা।');
  const [announcementEn, setAnnouncementEn] = useState(storeSettings.announcementEn || 'Special Offer: Free delivery on orders over ৳2,500 across Bangladesh! Cash on Delivery.');

  // Theme Presets
  const themePresets = [
    {
      id: 'classic_navy',
      name: 'SR One Classic (ক্লাসিক নেভি & রোজ)',
      primary: '#0f2744',
      accent: '#e11d48',
      desc: 'ব্র্যান্ডের মূল সিগনেচার ডিজাইন: ডিপ নেভি ব্লু ও গাঢ় ক্রিমসন রোজ।',
      previewClasses: 'bg-[#0f2744] text-white',
    },
    {
      id: 'emerald_green',
      name: 'Modern Emerald (মডার্ন এমারেল্ড গ্রিন)',
      primary: '#064e3b',
      accent: '#10b981',
      desc: 'ফ্রেশ ও বিশ্বাসযোগ্য লুক: ডার্ক ফরেস্ট গ্রিন ও ব্রাইট এমারেল্ড।',
      previewClasses: 'bg-[#064e3b] text-white',
    },
    {
      id: 'royal_violet',
      name: 'Royal Purple (রয়্যাল ভায়োলেট & গোল্ড)',
      primary: '#2e1065',
      accent: '#9333ea',
      desc: 'লাক্সারি ও প্রিমিয়াম গ্যাজেট লুক: রয়্যাল পার্পল ও ভাইব্রেন্ট অ্যাকসেন্ট।',
      previewClasses: 'bg-[#2e1065] text-white',
    },
    {
      id: 'ocean_indigo',
      name: 'Ocean Indigo (ডিপ ওশান ব্লু)',
      primary: '#1e1b4b',
      accent: '#3b82f6',
      desc: 'টেক ও ইলেকট্রনিক্স লুক: ডিপ ওশান ব্লু ও স্যাফায়ার ব্লু।',
      previewClasses: 'bg-[#1e1b4b] text-white',
    },
    {
      id: 'sunset_amber',
      name: 'Sunset Amber & Mocha (সানসেট অ্যাম্বার)',
      primary: '#18181b',
      accent: '#f59e0b',
      desc: 'হাই-কনট্রাস্ট মিনিমালিস্ট লুক: জেট ব্ল্যাক ও গোল্ডেন অ্যাম্বার।',
      previewClasses: 'bg-[#18181b] text-white',
    },
  ];

  // Hero Banners Editable State
  const [bannerList, setBannerList] = useState([
    {
      id: 1,
      titleBn: 'বিশেষ Flash Sale — ৫০% পর্যন্ত মেগা ছাড়',
      subtitleBn: 'মানসম্মত পণ্য, আকর্ষণীয় দাম এবং দেশব্যাপী ক্যাশ অন ডেলিভারি সুবিধা।',
      badge: '🔥 সীমিত সময়ের ডিল',
      image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1000&q=80',
    },
    {
      id: 2,
      titleBn: 'Kids Collection — শিশুদের আনন্দ ও শেখার জন্য',
      subtitleBn: 'শিশুদের মেধা বিকাশ, স্ক্রিন-ফ্রি শিক্ষণীয় খেলনা ও আর্ট সামগ্রী।',
      badge: '🧸 কিডস ফেভারিট',
      image: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=1000&q=80',
    },
    {
      id: 3,
      titleBn: 'Computer & Accessories — টেক পণ্যে বিশেষ অফার',
      subtitleBn: 'আপনার প্রয়োজনীয় সেরা কম্পিউটার, ল্যাপটপ ও মোবাইল অ্যাক্সেসরিজ।',
      badge: '💻 টপ রেটেড গ্যাজেট',
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1000&q=80',
    },
  ]);

  const handleSaveDesign = () => {
    updateStoreSettings({
      announcementBn,
      announcementEn,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-rose-600/10 text-rose-600 flex items-center justify-center font-bold">
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-900">সম্পূর্ণ স্টোর ডিজাইন & থিম কাস্টমাইজার</h1>
              <p className="text-xs text-slate-500">হোমপেজ লেআউট, কালার থিম, ব্যানার স্লাইডার ও ব্র্যান্ডিং নিয়ন্ত্রণ করুন</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setActivePage('home')}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <Eye className="w-4 h-4 text-slate-500" />
            <span>লাইভ স্টোর প্রিভিউ</span>
          </button>

          <button
            onClick={handleSaveDesign}
            className="px-5 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl shadow-xs transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Save className="w-4 h-4" />
            <span>ডিজাইন সংরক্ষণ করুন</span>
          </button>
        </div>
      </div>

      {savedSuccess && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-900 px-4 py-3 rounded-xl text-xs font-bold flex items-center justify-between shadow-xs animate-in fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>আপনার স্টোর ডিজাইন ও থিম সেটিংস সফলভাবে আপডেট করা হয়েছে!</span>
          </div>
          <button onClick={() => setSavedSuccess(false)} className="text-emerald-700 font-mono text-sm">✕</button>
        </div>
      )}

      {/* Tabs Row */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-2">
        {[
          { id: 'theme', label: 'কালার থিম & প্যালেট', icon: Palette },
          { id: 'sections', label: 'হোমপেজ সেকশন লেআউট', icon: Layout },
          { id: 'banners', label: 'হিরো ব্যানার স্লাইডার', icon: ImageIcon },
          { id: 'announcement', label: 'টপ অ্যানাউন্সমেন্ট বার', icon: Type },
          { id: 'branding', label: 'ব্র্যান্ড লোগো & আইডেন্টিটি', icon: Sparkles },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                isActive
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-rose-400' : 'text-slate-400'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Color Themes & Presets */}
      {activeTab === 'theme' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="font-extrabold text-base text-slate-900">থিম কালার স্কিম নির্বাচন করুন</h3>
            <p className="text-xs text-slate-500">
              একটি থিম সিলেক্ট করলে আপনার স্টোরফ্রন্টের হেডার, ফুটার, বাটন ও হাইলাইটস স্বয়ংক্রিয়ভাবে মানানসই রঙে পরিবর্তিত হবে।
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
              {themePresets.map((preset) => (
                <div
                  key={preset.id}
                  onClick={() => setSelectedThemePreset(preset.id)}
                  className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                    selectedThemePreset === preset.id
                      ? 'border-rose-600 bg-rose-50/20 ring-2 ring-rose-500/20 shadow-xs'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full border border-slate-300 shadow-xs" style={{ backgroundColor: preset.primary }} />
                        <div className="w-6 h-6 rounded-full border border-slate-300 shadow-xs" style={{ backgroundColor: preset.accent }} />
                      </div>
                      {selectedThemePreset === preset.id && (
                        <span className="text-[10px] font-bold bg-rose-600 text-white px-2 py-0.5 rounded-full flex items-center gap-1">
                          <Check className="w-3 h-3" /> সিলেক্টেড
                        </span>
                      )}
                    </div>

                    <h4 className="font-extrabold text-xs text-slate-900">{preset.name}</h4>
                    <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">{preset.desc}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-600">
                    <span>Primary: {preset.primary}</span>
                    <span>Accent: {preset.accent}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Homepage Sections Manager */}
      {activeTab === 'sections' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div>
            <h3 className="font-extrabold text-base text-slate-900">হোমপেজ সেকশন কাস্টমাইজেশন ও ভিজিবিলিটি</h3>
            <p className="text-xs text-slate-500">যেকোনো সেকশন সক্রিয় (On) বা নিষ্ক্রিয় (Off) করুন আপনার প্রয়োজন অনুযায়ী।</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-2">
            {[
              { key: 'showHeroSlider', title: 'হিরো ব্যানার স্লাইডার (Hero Slider)', desc: 'মূল আকর্ষণ ও ডিসকাউন্ট অফার স্লাইডার' },
              { key: 'showCategoryGrid', title: 'ক্যাটাগরি আইকন গ্রিড (Category Icons)', desc: 'বাচ্চাদের পণ্য, গ্যাজেট, বই ও স্টেশনারি শর্টকাট' },
              { key: 'showFlashSale', title: '🔥 ফ্ল্যাশ সেল সেকশন (Flash Sale Countdown)', desc: 'কাউন্টডাউন টাইমার সহ স্পেশাল ডিসকাউন্ট ডিল' },
              { key: 'showCategoryShowcase', title: 'ক্যাটাগরি ব্যানার শোকেস (Category Banners)', desc: 'ফিচার্ড সাবক্যাটাগরি গ্রিড ও প্রোডাক্ট হাইলাইটস' },
              { key: 'showBestSellers', title: '⭐ বেস্ট সেলিং পণ্য (Best Selling Products)', desc: 'সর্বোচ্চ বিক্রিত পণ্যের অটোমেটিক গ্রিড' },
              { key: 'showNewArrivals', title: '✨ নতুন কালেকশন (New Arrivals Collection)', desc: 'সম্প্রতি যুক্ত করা ফ্রেশ প্রোডাক্টের সারি' },
              { key: 'showTrustBadges', title: '🛡️ সিকিউরিটি ও ট্রাস্ট ব্যাজ (Trust & Badges)', desc: 'ফ্রি ডেলিভারি, ক্যাশ অন ডেলিভারি ও ৭ দিন রিটার্ন নিশ্চয়তা' },
              { key: 'showNewsletter', title: '✉️ ভিআইপি নিউজলেটার সাবস্ক্রিপশন', desc: 'গ্রাহকদের ডিসকাউন্ট কুপন ইমেইল সাবস্ক্রিপশন বক্স' },
            ].map((sec) => (
              <div
                key={sec.key}
                className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 flex items-center justify-between gap-4"
              >
                <div>
                  <h4 className="font-bold text-xs text-slate-900">{sec.title}</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">{sec.desc}</p>
                </div>

                <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                  <input
                    type="checkbox"
                    checked={(sectionConfig as any)[sec.key]}
                    onChange={(e) =>
                      setSectionConfig({ ...sectionConfig, [sec.key]: e.target.checked })
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                </label>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Hero Banner Slider Editor */}
      {activeTab === 'banners' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-base text-slate-900">হিরো ব্যানার স্লাইডস এডিটর</h3>
              <p className="text-xs text-slate-500">ব্যানারের শিরোনাম, সাবটাইটেল এবং ব্যাকগ্রাউন্ড ছবি কাস্টমাইজ করুন</p>
            </div>
            <button
              onClick={() => {
                setBannerList([
                  ...bannerList,
                  {
                    id: Date.now(),
                    titleBn: 'নতুন মেগা ক্যাম্পেইন ২০২৬',
                    subtitleBn: 'সেরা কোয়ালিটির পণ্য এখন আকর্ষণীয় ছাড়ে কিনুন।',
                    badge: '🔥 নতুন অফার',
                    image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1000&q=80',
                  },
                ]);
              }}
              className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>নতুন স্লাইড যোগ করুন</span>
            </button>
          </div>

          <div className="space-y-4">
            {bannerList.map((banner, index) => (
              <div key={banner.id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                  <span className="font-bold text-xs text-rose-600">স্লাইড #{index + 1}</span>
                  {bannerList.length > 1 && (
                    <button
                      onClick={() => setBannerList(bannerList.filter((b) => b.id !== banner.id))}
                      className="text-rose-600 hover:text-rose-700 text-xs font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>মুছুন</span>
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">ব্যানার হেডিং (Title)</label>
                    <input
                      type="text"
                      value={banner.titleBn}
                      onChange={(e) => {
                        const updated = [...bannerList];
                        updated[index].titleBn = e.target.value;
                        setBannerList(updated);
                      }}
                      className="w-full h-9 px-3 bg-white border border-slate-200 rounded-xl focus:border-rose-500 text-xs font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">অফার ব্যাজ (Badge Text)</label>
                    <input
                      type="text"
                      value={banner.badge}
                      onChange={(e) => {
                        const updated = [...bannerList];
                        updated[index].badge = e.target.value;
                        setBannerList(updated);
                      }}
                      className="w-full h-9 px-3 bg-white border border-slate-200 rounded-xl focus:border-rose-500 text-xs"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block font-bold text-slate-700 mb-1">সাবটাইটেল বিবরণ (Subtitle)</label>
                    <input
                      type="text"
                      value={banner.subtitleBn}
                      onChange={(e) => {
                        const updated = [...bannerList];
                        updated[index].subtitleBn = e.target.value;
                        setBannerList(updated);
                      }}
                      className="w-full h-9 px-3 bg-white border border-slate-200 rounded-xl focus:border-rose-500 text-xs"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block font-bold text-slate-700 mb-1">ব্যানার ইমেজ URL (Image URL)</label>
                    <input
                      type="text"
                      value={banner.image}
                      onChange={(e) => {
                        const updated = [...bannerList];
                        updated[index].image = e.target.value;
                        setBannerList(updated);
                      }}
                      className="w-full h-9 px-3 bg-white border border-slate-200 rounded-xl focus:border-rose-500 text-xs font-mono"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Top Announcement Bar Editor */}
      {activeTab === 'announcement' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div>
            <h3 className="font-extrabold text-base text-slate-900">টপ অ্যানাউন্সমেন্ট ও অফার বার</h3>
            <p className="text-xs text-slate-500">ওয়েবসাইটের শীর্ষে চলমান ডিসকাউন্ট ও ফ্রি ডেলিভারি নোটিস এডিট করুন</p>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">অ্যানাউন্সমেন্ট টেক্সট (বাংলা)</label>
              <textarea
                rows={2}
                value={announcementBn}
                onChange={(e) => setAnnouncementBn(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-rose-500 text-xs font-medium"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">অ্যানাউন্সমেন্ট টেক্সট (English)</label>
              <textarea
                rows={2}
                value={announcementEn}
                onChange={(e) => setAnnouncementEn(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-rose-500 text-xs font-medium"
              />
            </div>

            {/* Live Card Preview */}
            <div className="pt-2">
              <span className="block font-bold text-slate-600 mb-2 uppercase text-[10px] tracking-wider">লাইভ প্রিভিউ:</span>
              <div className="bg-slate-900 text-slate-200 px-4 py-2.5 rounded-xl text-xs font-medium flex items-center justify-between border border-slate-800 shadow-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                  <span>{announcementBn}</span>
                </div>
                <span className="text-[10px] text-rose-400 font-bold bg-rose-950/60 px-2 py-0.5 rounded border border-rose-800">
                  LIVE
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: Branding & Identity */}
      {activeTab === 'branding' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div>
            <h3 className="font-extrabold text-base text-slate-900">ব্র্যান্ড পরিচিতি & ফুটার তথ্য</h3>
            <p className="text-xs text-slate-500">আপনার ব্র্যান্ড স্লোগান ও শপের বিবরণ পরিবর্তন করুন</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">স্টোরের নাম (English)</label>
              <input
                type="text"
                defaultValue={storeSettings.storeName}
                className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white text-xs font-bold"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">স্টোরের নাম (বাংলা)</label>
              <input
                type="text"
                defaultValue={storeSettings.storeNameBn}
                className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white text-xs font-bold"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-bold text-slate-700 mb-1">হটলাইন ও কাস্টমার কেয়ার নম্বর</label>
              <input
                type="text"
                defaultValue={storeSettings.hotline}
                className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white text-xs font-mono"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-bold text-slate-700 mb-1">ওয়্যারহাউস ও সেন্ট্রাল অফিস ঠিকানা</label>
              <textarea
                rows={2}
                defaultValue={storeSettings.address}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white text-xs"
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
