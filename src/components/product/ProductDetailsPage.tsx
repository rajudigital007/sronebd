import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { PRODUCTS, MOCK_REVIEWS } from '../../data/products';
import { ProductCard } from '../common/ProductCard';
import { 
  Star, 
  ShoppingBag, 
  Heart, 
  Truck, 
  ShieldCheck, 
  RotateCcw, 
  Plus, 
  Minus, 
  Share2, 
  Check, 
  CreditCard,
  MessageSquare,
  Sparkles,
  ArrowLeft
} from 'lucide-react';

export const ProductDetailsPage: React.FC = () => {
  const { 
    selectedProduct, 
    formatPrice, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    setActivePage,
    setSelectedCategory,
    showToast,
    language 
  } = useShop();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'specifications' | 'reviews' | 'delivery'>('description');
  
  // Review form state
  const [reviewName, setReviewName] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewsList, setReviewsList] = useState(MOCK_REVIEWS);

  if (!selectedProduct) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-xl font-bold text-slate-800">কোনো পণ্য নির্বাচন করা হয়নি</h2>
        <button
          onClick={() => setActivePage('shop')}
          className="mt-4 px-6 py-2.5 bg-[#0f2744] text-white text-xs font-bold rounded-xl"
        >
          শপে ফিরে যান
        </button>
      </div>
    );
  }

  const isLiked = isInWishlist(selectedProduct.id);

  const handleAddToCart = () => {
    addToCart(selectedProduct, quantity);
  };

  const handleBuyNow = () => {
    addToCart(selectedProduct, quantity);
    setActivePage('checkout');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: selectedProduct.name,
        text: selectedProduct.shortDescription,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('লিংক কপি করা হয়েছে', 'পণ্যটির লিংক আপনার ক্লিপবোর্ডে কপি করা হয়েছে।');
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName || !reviewComment) return;

    const newRev = {
      id: `rev-${Date.now()}`,
      userName: `${reviewName} (ভেরিফাইড ক্রেতা)`,
      rating: reviewRating,
      date: 'আজকে',
      comment: reviewComment,
      verifiedPurchase: true,
      helpfulCount: 0,
    };

    setReviewsList([newRev, ...reviewsList]);
    setReviewName('');
    setReviewComment('');
    showToast('রিভিউ যোগ হয়েছে!', 'আপনার মূল্যবান মতামতের জন্য ধন্যবাদ।');
  };

  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === selectedProduct.category && p.id !== selectedProduct.id
  ).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      {/* Back button & Breadcrumb */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => setActivePage('shop')}
          className="flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-rose-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>শপে ফিরে যান</span>
        </button>

        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span>হোম</span>
          <span>/</span>
          <button 
            onClick={() => {
              setSelectedCategory(selectedProduct.category);
              setActivePage('shop');
            }}
            className="hover:text-slate-800"
          >
            {language === 'bn' ? selectedProduct.subcategoryBn : selectedProduct.subcategory}
          </button>
          <span>/</span>
          <span className="text-slate-700 font-semibold truncate max-w-[150px] sm:max-w-xs">
            {selectedProduct.sku}
          </span>
        </div>
      </div>

      {/* Main Product Info Grid (Left Gallery, Right Purchase Box) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-8 shadow-xs">
        
        {/* Left Column: Image Gallery (5 cols on lg) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-square rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden group">
            <img
              src={selectedProduct.images[activeImageIndex] || selectedProduct.thumbnail}
              alt={selectedProduct.name}
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
            {selectedProduct.discountPercent > 0 && (
              <span className="absolute top-4 left-4 bg-rose-600 text-white text-xs font-black px-3 py-1 rounded-lg uppercase tracking-wider shadow-sm">
                {selectedProduct.discountPercent}% OFF
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {selectedProduct.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-1">
              {selectedProduct.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 cursor-pointer ${
                    activeImageIndex === idx ? 'border-rose-600 ring-2 ring-rose-100 shadow-sm' : 'border-slate-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="thumb" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Title, Price, Buy Controls (7 cols on lg) */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div>
            {/* SKU and Brand */}
            <div className="flex items-center justify-between text-xs text-slate-500 font-medium mb-2">
              <span className="bg-slate-100 px-2.5 py-1 rounded-md text-slate-700 font-mono">
                SKU: {selectedProduct.sku}
              </span>
              <span className="text-emerald-600 font-bold flex items-center gap-1">
                <Check className="w-4 h-4" /> ইন-স্টক ({selectedProduct.stockCount} টি এভেইলেবল)
              </span>
            </div>

            {/* Title */}
            <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 leading-tight">
              {language === 'bn' ? selectedProduct.nameBn : selectedProduct.name}
            </h1>

            {/* Rating and Reviews */}
            <div className="flex items-center gap-3 mt-3">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(selectedProduct.rating)
                        ? 'fill-amber-400'
                        : 'text-slate-200 fill-slate-200'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-bold text-slate-800">{selectedProduct.rating} / 5.0</span>
              <span className="text-xs text-slate-400">({selectedProduct.reviewCount} কাস্টমার রিভিউ)</span>
              <span className="text-xs text-slate-300">|</span>
              <span className="text-xs text-slate-500 font-semibold">ব্র্যান্ড: <strong>{selectedProduct.brand}</strong></span>
            </div>

            {/* Price Box */}
            <div className="flex flex-wrap items-baseline gap-3 my-5 p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <span className="text-2xl sm:text-3xl font-black text-rose-600">
                {formatPrice(selectedProduct.price)}
              </span>
              {selectedProduct.originalPrice > selectedProduct.price && (
                <span className="text-sm sm:text-base text-slate-400 line-through">
                  {formatPrice(selectedProduct.originalPrice)}
                </span>
              )}
              <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-md">
                মোট সাশ্রয়: {formatPrice(selectedProduct.originalPrice - selectedProduct.price)}
              </span>
            </div>

            {/* Short Description */}
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {language === 'bn' ? selectedProduct.descriptionBn : selectedProduct.description}
            </p>

            {/* Highlights list */}
            {selectedProduct.features && (
              <div className="mt-4 space-y-1.5">
                {selectedProduct.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                    <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Quantity Selector */}
            <div className="flex items-center gap-4 mt-6">
              <span className="text-xs font-bold text-slate-800">অর্ডার পরিমাণ:</span>
              <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2.5 text-slate-600 hover:bg-slate-200 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center text-sm font-bold text-slate-900">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(selectedProduct.stockCount, quantity + 1))}
                  className="p-2.5 text-slate-600 hover:bg-slate-200 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Action Buttons: Add to Cart, Buy Now, Wishlist, Share */}
          <div className="pt-6 border-t border-slate-100 space-y-3">
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleAddToCart}
                className="flex-1 py-3.5 bg-[#0f2744] hover:bg-slate-800 active:scale-98 text-white font-bold text-xs sm:text-sm rounded-xl flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{language === 'bn' ? 'কার্টে যোগ করুন' : 'Add to Cart'}</span>
              </button>

              <button
                onClick={handleBuyNow}
                className="flex-1 py-3.5 bg-rose-600 hover:bg-rose-500 active:scale-98 text-white font-bold text-xs sm:text-sm rounded-xl flex items-center justify-center gap-2 transition-all shadow-md shadow-rose-900/20 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>{language === 'bn' ? 'এখনই অর্ডার করুন (Buy Now)' : 'Buy Now'}</span>
              </button>

              <div className="flex gap-2">
                <button
                  onClick={() => toggleWishlist(selectedProduct)}
                  className={`p-3.5 rounded-xl border flex items-center justify-center transition-colors ${
                    isLiked ? 'border-rose-500 bg-rose-50 text-rose-600' : 'border-slate-200 hover:bg-slate-100 text-slate-700'
                  }`}
                  title="উইশলিস্টে রাখুন"
                >
                  <Heart className={`w-5 h-5 ${isLiked ? 'fill-rose-600' : ''}`} />
                </button>

                <button
                  onClick={handleShare}
                  className="p-3.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 flex items-center justify-center transition-colors"
                  title="শেয়ার করুন"
                >
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Delivery estimate micro box */}
            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600 mt-2">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-rose-600" />
                <span>ঢাকা সিটিতে ২৪-৪৮ ঘণ্টা | ঢাকার বাইরে ২-৩ দিন</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700 font-semibold">
                <CreditCard className="w-4 h-4 text-emerald-600" />
                <span>ক্যাশ অন ডেলিভারি প্রযোজ্য</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section (Description, Specifications, Reviews, Delivery & Policy) */}
      <div className="mt-12 bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs">
        {/* Tab Headers */}
        <div className="flex border-b border-slate-200 overflow-x-auto no-scrollbar gap-2 sm:gap-4 mb-6">
          <button
            onClick={() => setActiveTab('description')}
            className={`pb-3 px-3 text-xs sm:text-sm font-bold border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'description'
                ? 'border-rose-600 text-rose-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            পণ্যের বিবরণ (Description)
          </button>

          <button
            onClick={() => setActiveTab('specifications')}
            className={`pb-3 px-3 text-xs sm:text-sm font-bold border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'specifications'
                ? 'border-rose-600 text-rose-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            স্পেসিফিকেশন (Specifications)
          </button>

          <button
            onClick={() => setActiveTab('reviews')}
            className={`pb-3 px-3 text-xs sm:text-sm font-bold border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'reviews'
                ? 'border-rose-600 text-rose-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            রিভিউ ও রেটিং ({reviewsList.length})
          </button>

          <button
            onClick={() => setActiveTab('delivery')}
            className={`pb-3 px-3 text-xs sm:text-sm font-bold border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'delivery'
                ? 'border-rose-600 text-rose-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            ডেলিভারি ও রিটার্ন পলিসি
          </button>
        </div>

        {/* Tab Contents */}
        <div className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          {activeTab === 'description' && (
            <div className="space-y-4">
              <p>{selectedProduct.description}</p>
              <p className="text-slate-600 font-bangla">{selectedProduct.descriptionBn}</p>
              {selectedProduct.warranty && (
                <div className="p-4 bg-rose-50 rounded-2xl border border-rose-100 text-rose-900 font-semibold flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-rose-600" />
                  <span>ওয়ারেন্টি সুবিধা: {selectedProduct.warranty}</span>
                </div>
              )}
            </div>
          )}

          {activeTab === 'specifications' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <tbody>
                  {Object.entries(selectedProduct.specifications).map(([key, val], idx) => (
                    <tr key={key} className={idx % 2 === 0 ? 'bg-slate-50' : 'bg-white'}>
                      <td className="py-3 px-4 font-bold text-slate-800 border-b border-slate-200/80 w-1/3">
                        {key}
                      </td>
                      <td className="py-3 px-4 text-slate-600 border-b border-slate-200/80">
                        {val}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-8">
              {/* Existing Reviews */}
              <div className="space-y-4 divide-y divide-slate-100">
                {reviewsList.map((rev) => (
                  <div key={rev.id} className="pt-4 first:pt-0 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900">{rev.userName}</span>
                      <span className="text-xs text-slate-400">{rev.date}</span>
                    </div>
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < rev.rating ? 'fill-amber-400' : 'text-slate-200 fill-slate-200'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-slate-600">{rev.comment}</p>
                  </div>
                ))}
              </div>

              {/* Write Review Form */}
              <div className="pt-6 border-t border-slate-200 bg-slate-50 p-5 rounded-2xl">
                <h4 className="font-bold text-slate-900 mb-3 flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4 text-rose-600" />
                  <span>একটি রিভিউ লিখুন</span>
                </h4>
                <form onSubmit={handleReviewSubmit} className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-slate-600">রেটিং নির্বাচন করুন:</span>
                    <div className="flex text-amber-400 cursor-pointer">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          type="button"
                          key={star}
                          onClick={() => setReviewRating(star)}
                          className="p-0.5"
                        >
                          <Star className={`w-5 h-5 ${star <= reviewRating ? 'fill-amber-400' : 'text-slate-300'}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <input
                    type="text"
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    placeholder="আপনার নাম (যেমন: তানভীর আহমেদ)"
                    className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-rose-500"
                    required
                  />

                  <textarea
                    rows={3}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="পণ্যটির অভিজ্ঞতা ও মান সম্পর্কে লিখুন..."
                    className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-rose-500 font-sans"
                    required
                  />

                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-[#0f2744] hover:bg-rose-600 text-white text-xs font-bold rounded-xl transition-colors"
                  >
                    রিভিউ সাবমিট করুন
                  </button>
                </form>
              </div>
            </div>
          )}

          {activeTab === 'delivery' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <h4 className="font-bold text-slate-900 flex items-center gap-2 mb-2">
                    <Truck className="w-4 h-4 text-rose-600" />
                    <span>ডেলিভারি চার্জ ও সময়</span>
                  </h4>
                  <ul className="list-disc list-inside text-xs text-slate-600 space-y-1">
                    <li>ঢাকা সিটির মধ্যে: ৳৬০ (২৪-৪৮ ঘণ্টার মধ্যে ডেলিভারি)</li>
                    <li>ঢাকার বাইরে সারাদেশে: ৳১২০ (২-৪ কার্যদিবস)</li>
                    <li>৳২,০০০ এর বেশি অর্ডারে <strong>সম্পূর্ণ ফ্রি ডেলিভারি!</strong></li>
                  </ul>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <h4 className="font-bold text-slate-900 flex items-center gap-2 mb-2">
                    <RotateCcw className="w-4 h-4 text-emerald-600" />
                    <span>৭ দিনের সহজ রিটার্ন পলিসি</span>
                  </h4>
                  <p className="text-xs text-slate-600">
                    পণ্য গ্রহণের সময় কোনো ত্রুটি বা অমিল থাকলে আমাদের ডেলিভারি ম্যানের সামনে চেক করে রিসিভ করুন অথবা ৭ দিনের মধ্যে কাস্টমার কেয়ারে যোগাযোগ করে সহজে পরিবর্তন বা রিফান্ড নিন।
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-14">
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-6">
            সম্পর্কিত আরও পণ্য (You May Also Like)
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
