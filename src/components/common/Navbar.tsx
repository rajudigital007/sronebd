import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { CATEGORIES } from '../../data/categories';
import { 
  Menu, 
  ChevronDown, 
  Flame, 
  Baby, 
  BookOpen, 
  Gift, 
  Laptop, 
  Smartphone, 
  LayoutGrid, 
  X, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { CategoryId } from '../../types';

export const Navbar: React.FC = () => {
  const { 
    activePage, 
    setActivePage, 
    selectedCategory, 
    setSelectedCategory, 
    setSelectedSubcategory, 
    language 
  } = useShop();

  const [hoveredCategory, setHoveredCategory] = useState<CategoryId | null>(null);
  const [isCategoryMenuOpen, setIsCategoryMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Baby': return <Baby className="w-4 h-4" />;
      case 'BookOpen': return <BookOpen className="w-4 h-4" />;
      case 'Gift': return <Gift className="w-4 h-4" />;
      case 'Laptop': return <Laptop className="w-4 h-4" />;
      case 'Smartphone': return <Smartphone className="w-4 h-4" />;
      case 'Flame': return <Flame className="w-4 h-4 text-rose-500" />;
      default: return <LayoutGrid className="w-4 h-4" />;
    }
  };

  const navItems = [
    {
      id: 'home',
      label: language === 'bn' ? 'হোম' : 'Home',
      onClick: () => {
        setActivePage('home');
        setSelectedCategory('all');
        setSelectedSubcategory(null);
      },
      isActive: activePage === 'home',
    },
    {
      id: 'shop',
      label: language === 'bn' ? 'শপ' : 'Shop',
      onClick: () => {
        setActivePage('shop');
        setSelectedCategory('all');
        setSelectedSubcategory(null);
      },
      isActive: activePage === 'shop' && selectedCategory === 'all',
    },
    {
      id: 'kids',
      label: language === 'bn' ? 'বাচ্চাদের পণ্য' : 'Kids & Baby',
      catId: 'kids' as CategoryId,
      onClick: () => {
        setSelectedCategory('kids');
        setSelectedSubcategory(null);
        setActivePage('shop');
      },
      isActive: selectedCategory === 'kids' && activePage === 'shop',
    },
    {
      id: 'books_stationery',
      label: language === 'bn' ? 'বই ও স্টেশনারি' : 'Books & Stationery',
      catId: 'books_stationery' as CategoryId,
      onClick: () => {
        setSelectedCategory('books_stationery');
        setSelectedSubcategory(null);
        setActivePage('shop');
      },
      isActive: selectedCategory === 'books_stationery' && activePage === 'shop',
    },
    {
      id: 'gift_lifestyle',
      label: language === 'bn' ? 'গিফট & লাইফস্টাইল' : 'Gift & Lifestyle',
      catId: 'gift_lifestyle' as CategoryId,
      onClick: () => {
        setSelectedCategory('gift_lifestyle');
        setSelectedSubcategory(null);
        setActivePage('shop');
      },
      isActive: selectedCategory === 'gift_lifestyle' && activePage === 'shop',
    },
    {
      id: 'computer',
      label: language === 'bn' ? 'কম্পিউটার' : 'Computer',
      catId: 'computer' as CategoryId,
      onClick: () => {
        setSelectedCategory('computer');
        setSelectedSubcategory(null);
        setActivePage('shop');
      },
      isActive: selectedCategory === 'computer' && activePage === 'shop',
    },
    {
      id: 'mobile_electronics',
      label: language === 'bn' ? 'মোবাইল & ইলেকট্রনিক্স' : 'Mobile & Electronics',
      catId: 'mobile_electronics' as CategoryId,
      onClick: () => {
        setSelectedCategory('mobile_electronics');
        setSelectedSubcategory(null);
        setActivePage('shop');
      },
      isActive: selectedCategory === 'mobile_electronics' && activePage === 'shop',
    },
    {
      id: 'flash_sale',
      label: language === 'bn' ? '🔥 Flash Sale' : '🔥 Flash Sale',
      catId: 'flash_sale' as CategoryId,
      onClick: () => {
        setSelectedCategory('flash_sale');
        setSelectedSubcategory(null);
        setActivePage('shop');
      },
      isActive: selectedCategory === 'flash_sale' && activePage === 'shop',
      isHighlight: true,
    },
    {
      id: 'courier',
      label: language === 'bn' ? '🚚 কুরিয়ার হাব' : '🚚 Courier',
      onClick: () => {
        setActivePage('courier');
        setSelectedCategory('all');
        setSelectedSubcategory(null);
      },
      isActive: activePage === 'courier',
    },
  ];

  return (
    <nav className="bg-[#0f2744] text-white border-t border-slate-700/60 select-none shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between">
          
          {/* All Categories Dropdown Trigger (Desktop) */}
          <div className="relative">
            <button
              onClick={() => setIsCategoryMenuOpen(!isCategoryMenuOpen)}
              onMouseEnter={() => setIsCategoryMenuOpen(true)}
              className="hidden lg:flex items-center gap-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs uppercase tracking-wider py-3.5 px-4 transition-colors cursor-pointer"
            >
              <Menu className="w-4 h-4" />
              <span>{language === 'bn' ? 'সকল ক্যাটাগরি' : 'All Categories'}</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isCategoryMenuOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Desktop Category Dropdown Menu */}
            {isCategoryMenuOpen && (
              <div 
                onMouseLeave={() => setIsCategoryMenuOpen(false)}
                className="absolute top-full left-0 w-72 bg-white text-slate-800 rounded-b-xl shadow-2xl border border-slate-200 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
              >
                {CATEGORIES.map((cat) => (
                  <div
                    key={cat.id}
                    onMouseEnter={() => setHoveredCategory(cat.id)}
                    className="group"
                  >
                    <button
                      onClick={() => {
                        setSelectedCategory(cat.id);
                        setSelectedSubcategory(null);
                        setActivePage('shop');
                        setIsCategoryMenuOpen(false);
                      }}
                      className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-slate-50 text-xs font-semibold text-slate-700 hover:text-rose-600 transition-colors text-left"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-slate-500 group-hover:text-rose-600">
                          {getCategoryIcon(cat.icon)}
                        </span>
                        <span>{language === 'bn' ? cat.nameBn : cat.name}</span>
                      </div>
                      <span className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-mono group-hover:bg-rose-100 group-hover:text-rose-600">
                        {cat.itemCount}
                      </span>
                    </button>

                    {/* Subcategories Flyout */}
                    {hoveredCategory === cat.id && cat.subcategories.length > 0 && (
                      <div className="absolute left-full top-0 w-64 bg-white border border-slate-200 rounded-xl shadow-2xl py-2 -ml-1">
                        <div className="px-3 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 mb-1">
                          {language === 'bn' ? `${cat.nameBn} সাবক্যাটাগরি` : `${cat.name} Subcategories`}
                        </div>
                        {cat.subcategories.map((sub, idx) => (
                          <button
                            key={idx}
                            onClick={() => {
                              setSelectedCategory(cat.id);
                              setSelectedSubcategory(sub.name);
                              setActivePage('shop');
                              setIsCategoryMenuOpen(false);
                            }}
                            className="w-full text-left px-4 py-2 text-xs text-slate-600 hover:text-rose-600 hover:bg-slate-50 flex items-center justify-between"
                          >
                            <span>{language === 'bn' ? sub.nameBn : sub.name}</span>
                            <ArrowRight className="w-3 h-3 text-slate-300 group-hover:text-rose-500" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Horizontal Desktop Nav Items */}
          <div className="hidden lg:flex items-center space-x-1 xl:space-x-2 overflow-x-auto no-scrollbar py-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={item.onClick}
                className={`px-3 py-2 text-xs font-semibold rounded-lg whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  item.isActive
                    ? 'bg-white/15 text-white shadow-inner font-bold'
                    : item.isHighlight
                    ? 'text-rose-400 hover:text-rose-300 font-bold bg-rose-950/40 px-3'
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile Horizontal Quick Category Scroll & Toggle */}
          <div className="flex lg:hidden items-center justify-between w-full py-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex items-center gap-1.5 bg-slate-800 text-slate-200 px-3 py-1.5 rounded-lg text-xs font-bold"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              <span>{language === 'bn' ? 'মেনু' : 'Menu'}</span>
            </button>

            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar ml-2">
              <button
                onClick={() => {
                  setSelectedCategory('kids');
                  setActivePage('shop');
                }}
                className="px-2.5 py-1 text-[11px] font-semibold bg-slate-800 text-slate-200 rounded-full whitespace-nowrap"
              >
                🧸 কিডস
              </button>
              <button
                onClick={() => {
                  setSelectedCategory('computer');
                  setActivePage('shop');
                }}
                className="px-2.5 py-1 text-[11px] font-semibold bg-slate-800 text-slate-200 rounded-full whitespace-nowrap"
              >
                💻 টেক
              </button>
              <button
                onClick={() => {
                  setSelectedCategory('flash_sale');
                  setActivePage('shop');
                }}
                className="px-2.5 py-1 text-[11px] font-bold text-rose-400 bg-rose-950/60 rounded-full whitespace-nowrap border border-rose-800/40"
              >
                🔥 সেল
              </button>
            </div>
          </div>

          {/* Right Tagline badge (Desktop) */}
          <div className="hidden xl:flex items-center gap-1 text-slate-400 text-xs font-medium">
            <Sparkles className="w-3.5 h-3.5 text-rose-400" />
            <span>১০০% নিরাপদ কেনাকাটা</span>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-900 border-t border-slate-800 px-4 py-4 space-y-3 animate-in slide-in-from-top duration-200">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            {language === 'bn' ? 'ক্যাটাগরি সমূহ' : 'All Categories'}
          </div>
          <div className="grid grid-cols-2 gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setSelectedSubcategory(null);
                  setActivePage('shop');
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-2 p-2.5 bg-slate-800/80 hover:bg-rose-600 rounded-xl text-xs font-medium text-slate-200 text-left transition-colors"
              >
                <span>{getCategoryIcon(cat.icon)}</span>
                <span className="truncate">{language === 'bn' ? cat.nameBn : cat.name}</span>
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-800 flex flex-col gap-1.5 text-xs text-slate-300">
            <button 
              onClick={() => { setActivePage('courier'); setMobileMenuOpen(false); }}
              className="py-1.5 text-left text-rose-400 font-bold hover:text-white flex items-center justify-between"
            >
              <span>🚚 {language === 'bn' ? 'কুরিয়ার ও ডেলিভারি হাব' : 'Courier & Delivery Hub'}</span>
              <ArrowRight className="w-3.5 h-3.5 text-rose-400" />
            </button>
            <button 
              onClick={() => { setActivePage('tracking'); setMobileMenuOpen(false); }}
              className="py-1.5 text-left hover:text-white flex items-center justify-between"
            >
              <span>{language === 'bn' ? 'অর্ডার ট্র্যাক করুন' : 'Track Order'}</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
            </button>
            <button 
              onClick={() => { setActivePage('about'); setMobileMenuOpen(false); }}
              className="py-1.5 text-left hover:text-white flex items-center justify-between"
            >
              <span>{language === 'bn' ? 'আমাদের সম্পর্কে (About Us)' : 'About Us'}</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
            </button>
            <button 
              onClick={() => { setActivePage('contact'); setMobileMenuOpen(false); }}
              className="py-1.5 text-left hover:text-white flex items-center justify-between"
            >
              <span>{language === 'bn' ? 'যোগাযোগ ও সাপোর্ট' : 'Contact & Support'}</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
