import React from 'react';
import { Product } from '../../types';
import { useShop } from '../../context/ShopContext';
import { Heart, ShoppingBag, Eye, Star, Zap } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  showFlashProgress?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, showFlashProgress = false }) => {
  const { 
    formatPrice, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    openProductDetails, 
    setQuickViewProduct,
    language 
  } = useShop();

  const isLiked = isInWishlist(product.id);

  return (
    <div 
      className="group relative bg-white rounded-2xl border border-slate-200/80 hover:border-rose-400/50 shadow-xs hover:shadow-xl hover:shadow-slate-900/10 transition-all duration-300 flex flex-col h-full overflow-hidden"
    >
      {/* Top Image Container */}
      <div className="relative aspect-square w-full bg-slate-50 overflow-hidden cursor-pointer" onClick={() => openProductDetails(product)}>
        {/* Product Photo */}
        <img
          src={product.thumbnail}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />

        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
          {product.discountPercent > 0 && (
            <span className="bg-rose-600 text-white text-[11px] font-black px-2 py-0.5 rounded-md shadow-sm uppercase tracking-wide">
              {product.discountPercent}% OFF
            </span>
          )}
          {product.isNewArrival && (
            <span className="bg-[#0f2744] text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-xs">
              NEW
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-all z-10 shadow-sm ${
            isLiked 
              ? 'bg-rose-50 text-rose-600 scale-110' 
              : 'bg-white/90 text-slate-500 hover:text-rose-600 hover:bg-white'
          }`}
          aria-label="Add to Wishlist"
        >
          <Heart className={`w-4 h-4 transition-transform active:scale-125 ${isLiked ? 'fill-rose-600 text-rose-600' : ''}`} />
        </button>

        {/* Quick View Button (desktop hover) */}
        <div className="absolute inset-x-0 bottom-2.5 px-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 hidden sm:block z-10">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setQuickViewProduct(product);
            }}
            className="w-full py-2 bg-white/95 hover:bg-[#0f2744] hover:text-white text-slate-800 text-xs font-bold rounded-xl shadow-md flex items-center justify-center gap-1.5 transition-colors backdrop-blur-xs"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{language === 'bn' ? 'কুইক ভিউ' : 'Quick View'}</span>
          </button>
        </div>
      </div>

      {/* Product Content Body */}
      <div className="p-3.5 sm:p-4 flex flex-col flex-1 justify-between">
        <div>
          {/* Subcategory / Brand */}
          <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium mb-1">
            <span className="truncate">{language === 'bn' ? product.subcategoryBn : product.subcategory}</span>
            <span className="font-semibold text-slate-500">{product.brand}</span>
          </div>

          {/* Title */}
          <h3 
            onClick={() => openProductDetails(product)}
            className="text-xs sm:text-sm font-bold text-slate-800 hover:text-rose-600 transition-colors line-clamp-2 cursor-pointer leading-snug min-h-[38px]"
            title={language === 'bn' ? product.nameBn : product.name}
          >
            {language === 'bn' ? product.nameBn : product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mt-2">
            <div className="flex items-center text-amber-400">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
            </div>
            <span className="text-xs font-bold text-slate-700">{product.rating}</span>
            <span className="text-[11px] text-slate-400">({product.reviewCount})</span>
          </div>

          {/* Flash Sale Progress bar (if applicable) */}
          {showFlashProgress && product.soldCount && (
            <div className="mt-2.5">
              <div className="flex justify-between text-[10px] font-semibold text-slate-500 mb-1">
                <span className="flex items-center gap-1 text-rose-600">
                  <Zap className="w-3 h-3 fill-rose-600" />
                  <span>বিক্রি হয়েছে: {product.soldCount} টি</span>
                </span>
                <span className="text-slate-400">স্টক: {product.stockCount} টি</span>
              </div>
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-rose-500 to-amber-500 rounded-full"
                  style={{ width: `${Math.min(100, (product.soldCount / (product.soldCount + product.stockCount)) * 100)}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Pricing & Add to Cart */}
        <div className="pt-3 mt-3 border-t border-slate-100">
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-base sm:text-lg font-black text-rose-600 tracking-tight">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-slate-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Add to Cart Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product, 1);
            }}
            className="w-full py-2.5 px-3 bg-[#0f2744] hover:bg-rose-600 active:scale-98 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-xs"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>{language === 'bn' ? 'কার্টে যোগ করুন' : 'Add to Cart'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
