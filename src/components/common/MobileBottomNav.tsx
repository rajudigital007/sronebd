import React from 'react';
import { useShop } from '../../context/ShopContext';
import { Home, Search, ShoppingBag, Heart, ShoppingCart } from 'lucide-react';

export const MobileBottomNav: React.FC = () => {
  const { 
    activePage, 
    setActivePage, 
    cartCount, 
    wishlistCount, 
    setIsCartDrawerOpen, 
    setSelectedCategory,
    language 
  } = useShop();

  return (
    <div className="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-slate-200 z-40 lg:hidden shadow-lg safe-area-bottom">
      <div className="grid grid-cols-5 items-center py-2 px-1 text-center">
        {/* Home */}
        <button
          onClick={() => {
            setActivePage('home');
            setSelectedCategory('all');
          }}
          className={`flex flex-col items-center justify-center gap-0.5 py-1 ${
            activePage === 'home' ? 'text-rose-600 font-bold' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] leading-tight">{language === 'bn' ? 'হোম' : 'Home'}</span>
        </button>

        {/* Search / Explore */}
        <button
          onClick={() => {
            setActivePage('shop');
          }}
          className={`flex flex-col items-center justify-center gap-0.5 py-1 ${
            activePage === 'shop' ? 'text-rose-600 font-bold' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Search className="w-5 h-5" />
          <span className="text-[10px] leading-tight">{language === 'bn' ? 'খুঁজুন' : 'Search'}</span>
        </button>

        {/* Shop */}
        <button
          onClick={() => {
            setActivePage('shop');
            setSelectedCategory('all');
          }}
          className="flex flex-col items-center justify-center gap-0.5 py-1 -mt-3 text-slate-700"
        >
          <div className="w-11 h-11 bg-[#0f2744] hover:bg-rose-600 text-white rounded-full flex items-center justify-center shadow-md border-2 border-white transition-colors">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-bold text-slate-800 leading-tight">{language === 'bn' ? 'শপ' : 'Shop'}</span>
        </button>

        {/* Wishlist */}
        <button
          onClick={() => setActivePage('wishlist')}
          className={`relative flex flex-col items-center justify-center gap-0.5 py-1 ${
            activePage === 'wishlist' ? 'text-rose-600 font-bold' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <div className="relative">
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-rose-600 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </div>
          <span className="text-[10px] leading-tight">{language === 'bn' ? 'উইশলিস্ট' : 'Wishlist'}</span>
        </button>

        {/* Cart Drawer */}
        <button
          onClick={() => setIsCartDrawerOpen(true)}
          className="relative flex flex-col items-center justify-center gap-0.5 py-1 text-slate-500 hover:text-slate-800"
        >
          <div className="relative">
            <ShoppingCart className="w-5 h-5 text-[#0f2744]" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-rose-600 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-[10px] leading-tight font-semibold text-slate-800">{language === 'bn' ? 'কার্ট' : 'Cart'}</span>
        </button>
      </div>
    </div>
  );
};
