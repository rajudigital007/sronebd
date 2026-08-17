import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { 
  X, 
  Star, 
  ShoppingBag, 
  Heart, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Plus, 
  Minus,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const QuickViewModal: React.FC = () => {
  const { 
    quickViewProduct, 
    setQuickViewProduct, 
    formatPrice, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    openProductDetails,
    language 
  } = useShop();

  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!quickViewProduct) return null;

  const isLiked = isInWishlist(quickViewProduct.id);

  const handleAddToCart = () => {
    addToCart(quickViewProduct, quantity);
  };

  const handleBuyNow = () => {
    addToCart(quickViewProduct, quantity);
    setQuickViewProduct(null);
    openProductDetails(quickViewProduct);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-950/60 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative bg-white w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden border border-slate-200"
        >
          {/* Close Button */}
          <button
            onClick={() => setQuickViewProduct(null)}
            className="absolute top-3.5 right-3.5 z-10 w-9 h-9 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 sm:p-8 max-h-[85vh] overflow-y-auto">
            {/* Left: Gallery */}
            <div className="flex flex-col gap-3">
              <div className="aspect-square bg-slate-50 rounded-2xl overflow-hidden border border-slate-200/80 relative">
                <img
                  src={quickViewProduct.images[activeImageIndex] || quickViewProduct.thumbnail}
                  alt={quickViewProduct.name}
                  className="w-full h-full object-cover object-center"
                />
                {quickViewProduct.discountPercent > 0 && (
                  <span className="absolute top-3 left-3 bg-rose-600 text-white text-xs font-black px-2.5 py-1 rounded-md uppercase">
                    {quickViewProduct.discountPercent}% OFF
                  </span>
                )}
              </div>

              {/* Thumbnails */}
              {quickViewProduct.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {quickViewProduct.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`w-16 h-16 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                        activeImageIndex === idx ? 'border-rose-600 ring-2 ring-rose-100' : 'border-slate-200 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="thumb" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Info */}
            <div className="flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs text-slate-400 font-medium mb-1">
                  <span>SKU: {quickViewProduct.sku}</span>
                  <span className="text-emerald-600 font-bold flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> ইন-স্টক ({quickViewProduct.stockCount} টি আছে)
                  </span>
                </div>

                <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                  {language === 'bn' ? quickViewProduct.nameBn : quickViewProduct.name}
                </h2>

                {/* Rating */}
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(quickViewProduct.rating)
                            ? 'fill-amber-400'
                            : 'text-slate-200 fill-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-slate-700">{quickViewProduct.rating}</span>
                  <span className="text-xs text-slate-400">({quickViewProduct.reviewCount} কাস্টমার রিভিউ)</span>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-3 my-4 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <span className="text-2xl font-black text-rose-600">
                    {formatPrice(quickViewProduct.price)}
                  </span>
                  {quickViewProduct.originalPrice > quickViewProduct.price && (
                    <span className="text-sm text-slate-400 line-through">
                      {formatPrice(quickViewProduct.originalPrice)}
                    </span>
                  )}
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                    সাশ্রয়: {formatPrice(quickViewProduct.originalPrice - quickViewProduct.price)}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {language === 'bn' ? quickViewProduct.descriptionBn : quickViewProduct.description}
                </p>

                {/* Quantity */}
                <div className="flex items-center gap-4 mt-5">
                  <span className="text-xs font-bold text-slate-700">পরিমাণ:</span>
                  <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2 text-slate-600 hover:bg-slate-200 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-10 text-center text-xs font-bold text-slate-800">{quantity}</span>
                    <button
                      onClick={() => setQuantity(Math.min(quickViewProduct.stockCount, quantity + 1))}
                      className="p-2 text-slate-600 hover:bg-slate-200 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 mt-4 border-t border-slate-100 space-y-2.5">
                <div className="flex gap-2">
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 py-3 bg-[#0f2744] hover:bg-slate-800 text-white text-xs sm:text-sm font-bold rounded-xl flex items-center justify-center gap-2 transition-colors shadow-xs"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>{language === 'bn' ? 'কার্টে যোগ করুন' : 'Add to Cart'}</span>
                  </button>

                  <button
                    onClick={() => toggleWishlist(quickViewProduct)}
                    className={`p-3 rounded-xl border flex items-center justify-center transition-colors ${
                      isLiked ? 'border-rose-500 bg-rose-50 text-rose-600' : 'border-slate-200 hover:bg-slate-100 text-slate-700'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isLiked ? 'fill-rose-600' : ''}`} />
                  </button>
                </div>

                <button
                  onClick={handleBuyNow}
                  className="w-full py-2.5 text-center text-xs font-bold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-xl transition-colors"
                >
                  {language === 'bn' ? 'বিস্তারিত পণ্য পেজ দেখুন →' : 'View Full Details Page →'}
                </button>

                {/* Micro trust badges */}
                <div className="grid grid-cols-3 gap-2 text-[10px] text-slate-500 pt-2 text-center border-t border-slate-100">
                  <div className="flex items-center justify-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-slate-400" />
                    <span>ক্যাশ অন ডেলিভারি</span>
                  </div>
                  <div className="flex items-center justify-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
                    <span>জেনুইন প্রোডাক্ট</span>
                  </div>
                  <div className="flex items-center justify-center gap-1">
                    <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
                    <span>৭ দিনের রিটার্ন</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
