import React, { useState, useMemo } from 'react';
import { useShop } from '../../context/ShopContext';
import { CATEGORIES } from '../../data/categories';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit3, 
  Trash2, 
  Copy, 
  Eye, 
  Flame, 
  Sparkles, 
  Award, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  X, 
  Image as ImageIcon,
  Check
} from 'lucide-react';
import { Product, CategoryId } from '../../types';

export const AdminProductsPage: React.FC = () => {
  const { 
    products, 
    addProduct, 
    updateProduct, 
    deleteProduct, 
    duplicateProduct,
    formatPrice, 
    openProductDetails,
    language 
  } = useShop();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<CategoryId | 'all'>('all');
  const [stockFilter, setStockFilter] = useState<'all' | 'in_stock' | 'low_stock' | 'out_of_stock'>('all');
  
  // Modals state
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productToDelete, setProductToDelete] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    nameBn: '',
    slug: '',
    sku: '',
    brand: '',
    category: 'mobile_electronics',
    subcategory: 'Earbuds',
    subcategoryBn: 'এয়ারবাডস',
    price: 1000,
    originalPrice: 1200,
    discountPercent: 17,
    stockCount: 20,
    inStock: true,
    isFlashSale: false,
    isBestSeller: false,
    isNewArrival: true,
    thumbnail: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80',
    images: ['https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80'],
    shortDescription: '',
    shortDescriptionBn: '',
    description: '',
    descriptionBn: '',
    warranty: '6 Months Replacement Warranty',
    features: ['High quality build', 'Fast nationwide delivery'],
    specifications: { 'Origin': 'Imported', 'Quality': 'Original 100%' },
    tags: ['electronics', 'gadgets'],
  });

  const [newImageUrl, setNewImageUrl] = useState('');
  const [newFeatureInput, setNewFeatureInput] = useState('');

  // Filtered Products
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category filter
      if (selectedCategoryFilter !== 'all') {
        if (selectedCategoryFilter === 'flash_sale') {
          if (!p.isFlashSale) return false;
        } else if (p.category !== selectedCategoryFilter) {
          return false;
        }
      }

      // Stock filter
      if (stockFilter === 'in_stock' && (p.stockCount <= 0 || !p.inStock)) return false;
      if (stockFilter === 'low_stock' && (p.stockCount <= 0 || p.stockCount > 5)) return false;
      if (stockFilter === 'out_of_stock' && p.stockCount > 0 && p.inStock) return false;

      // Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchName = p.name.toLowerCase().includes(q) || p.nameBn.toLowerCase().includes(q);
        const matchSku = p.sku.toLowerCase().includes(q);
        const matchBrand = p.brand.toLowerCase().includes(q);
        return matchName || matchSku || matchBrand;
      }

      return true;
    });
  }, [products, selectedCategoryFilter, stockFilter, searchQuery]);

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    const randomSku = `SRO-${Math.floor(100 + Math.random() * 900)}`;
    setFormData({
      name: '',
      nameBn: '',
      slug: '',
      sku: randomSku,
      brand: 'SR One BD',
      category: 'mobile_electronics',
      subcategory: 'Earbuds',
      subcategoryBn: 'এয়ারবাডস',
      price: 1200,
      originalPrice: 1500,
      discountPercent: 20,
      stockCount: 25,
      inStock: true,
      isFlashSale: false,
      isBestSeller: false,
      isNewArrival: true,
      thumbnail: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=600&q=80',
      images: ['https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80'],
      shortDescription: 'High quality premium product from SR One BD.',
      shortDescriptionBn: 'মানসম্মত ও প্রিমিয়াম কোয়ালিটি পণ্য।',
      description: 'Authentic imported product with warranty and fast delivery across Bangladesh.',
      descriptionBn: 'দেশব্যাপী দ্রুত হোম ডেলিভারি ও রিপ্লেসমেন্ট ওয়ারেন্টি সুবিধা।',
      warranty: '6 Months Warranty',
      features: ['১০০% অরিজিনাল পণ্য', 'সিলযুক্ত ইনটেক প্যাকেট', 'দ্রুত হোম ডেলিভারি'],
      specifications: { 'ব্র্যান্ড': 'SR One BD', 'ওয়ারেন্টি': '৬ মাস' },
      tags: ['new', 'trending'],
    });
    setIsFormModalOpen(true);
  };

  const handleOpenEditModal = (product: Product) => {
    setEditingProduct(product);
    setFormData({ ...product });
    setIsFormModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.nameBn || !formData.price) return;

    const discountPercent = formData.originalPrice && formData.originalPrice > Number(formData.price)
      ? Math.round(((formData.originalPrice - Number(formData.price)) / formData.originalPrice) * 100)
      : 0;

    const slug = formData.slug || formData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const finalProduct: Product = {
      id: editingProduct ? editingProduct.id : `prod-custom-${Date.now()}`,
      name: formData.name,
      nameBn: formData.nameBn,
      slug,
      sku: formData.sku || `SRO-${Date.now().toString().slice(-4)}`,
      brand: formData.brand || 'SR One BD',
      category: formData.category as CategoryId,
      subcategory: formData.subcategory || 'General',
      subcategoryBn: formData.subcategoryBn || 'সাধারণ',
      price: Number(formData.price),
      originalPrice: Number(formData.originalPrice) || Number(formData.price),
      discountPercent,
      stockCount: Number(formData.stockCount) || 0,
      inStock: (Number(formData.stockCount) || 0) > 0,
      isFlashSale: !!formData.isFlashSale,
      isBestSeller: !!formData.isBestSeller,
      isNewArrival: !!formData.isNewArrival,
      rating: editingProduct?.rating || 5.0,
      reviewCount: editingProduct?.reviewCount || 1,
      thumbnail: formData.thumbnail || formData.images?.[0] || 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=600&q=80',
      images: formData.images && formData.images.length > 0 ? formData.images : [formData.thumbnail || ''],
      shortDescription: formData.shortDescription || '',
      shortDescriptionBn: formData.shortDescriptionBn || '',
      description: formData.description || '',
      descriptionBn: formData.descriptionBn || '',
      warranty: formData.warranty || '6 Months Warranty',
      features: formData.features || ['অরিজিনাল পণ্য'],
      specifications: formData.specifications || { 'Origin': 'Authentic' },
      tags: formData.tags || ['trending'],
    };

    if (editingProduct) {
      updateProduct(editingProduct.id, finalProduct);
    } else {
      addProduct(finalProduct);
    }

    setIsFormModalOpen(false);
  };

  const handleAddImage = () => {
    if (newImageUrl.trim()) {
      setFormData((prev) => ({
        ...prev,
        images: [...(prev.images || []), newImageUrl.trim()],
      }));
      setNewImageUrl('');
    }
  };

  const handleRemoveImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images?.filter((_, i) => i !== index),
    }));
  };

  const handleAddFeature = () => {
    if (newFeatureInput.trim()) {
      setFormData((prev) => ({
        ...prev,
        features: [...(prev.features || []), newFeatureInput.trim()],
      }));
      setNewFeatureInput('');
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
            <span>পণ্য তালিকা & ইনভেন্টরি (Product Catalog)</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            মোট {products.length} টি পণ্য লাইভ ক্যাটালগে আছে
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs transition-colors self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>নতুন পণ্য যুক্ত করুন (Add Product)</span>
        </button>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          
          {/* Search */}
          <div className="relative sm:col-span-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="পণ্যের নাম, SKU বা ব্র্যান্ড খুঁজুন..."
              className="w-full h-10 pl-9 pr-4 text-xs bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:bg-white focus:ring-2 focus:ring-rose-500/20"
            />
          </div>

          {/* Category Filter */}
          <div>
            <select
              value={selectedCategoryFilter}
              onChange={(e) => setSelectedCategoryFilter(e.target.value as any)}
              className="w-full h-10 bg-slate-50 text-slate-700 text-xs font-semibold px-3 rounded-xl border border-slate-200 focus:outline-none cursor-pointer"
            >
              <option value="all">সকল ক্যাটাগরি ({products.length})</option>
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nameBn} ({products.filter((p) => p.category === c.id).length})
                </option>
              ))}
            </select>
          </div>

          {/* Stock Filter */}
          <div>
            <select
              value={stockFilter}
              onChange={(e) => setStockFilter(e.target.value as any)}
              className="w-full h-10 bg-slate-50 text-slate-700 text-xs font-semibold px-3 rounded-xl border border-slate-200 focus:outline-none cursor-pointer"
            >
              <option value="all">সব স্টক অবস্থা</option>
              <option value="in_stock">ইন-স্টক (In Stock)</option>
              <option value="low_stock">⚠️ লো-স্টক (≤ ৫ পিস)</option>
              <option value="out_of_stock">✕ স্টক শেষ (Out of Stock)</option>
            </select>
          </div>

        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase border-b border-slate-200">
                <th className="py-3.5 px-4">পণ্য</th>
                <th className="py-3.5 px-4">ক্যাটাগরি & SKU</th>
                <th className="py-3.5 px-4">মূল্য (Price)</th>
                <th className="py-3.5 px-4">স্টক পরিমাণ</th>
                <th className="py-3.5 px-4">অফার ব্যাজ</th>
                <th className="py-3.5 px-4 text-right">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400">
                    <AlertCircle className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                    <p className="font-semibold">কোনো পণ্য পাওয়া যায়নি</p>
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-slate-50/70 transition-colors">
                    
                    {/* Product Name & Thumbnail */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.thumbnail}
                          alt={product.name}
                          className="w-12 h-12 object-cover rounded-xl border border-slate-200 flex-shrink-0"
                        />
                        <div className="max-w-xs">
                          <p className="font-bold text-slate-900 line-clamp-1">{product.nameBn}</p>
                          <p className="text-[11px] text-slate-400 line-clamp-1">{product.name}</p>
                          <span className="text-[10px] text-slate-500 font-semibold">{product.brand}</span>
                        </div>
                      </div>
                    </td>

                    {/* Category & SKU */}
                    <td className="py-3.5 px-4">
                      <span className="font-semibold text-slate-700 block">{product.subcategoryBn}</span>
                      <span className="text-[10px] font-mono text-slate-400 font-bold bg-slate-100 px-1.5 py-0.5 rounded inline-block mt-0.5">
                        {product.sku}
                      </span>
                    </td>

                    {/* Price */}
                    <td className="py-3.5 px-4">
                      <span className="font-mono font-bold text-slate-900 block">
                        {formatPrice(product.price)}
                      </span>
                      {product.originalPrice > product.price && (
                        <div className="flex items-center gap-1 mt-0.5">
                          <span className="text-[10px] text-slate-400 line-through font-mono">
                            {formatPrice(product.originalPrice)}
                          </span>
                          <span className="text-[10px] font-bold text-rose-600">
                            -{product.discountPercent}%
                          </span>
                        </div>
                      )}
                    </td>

                    {/* Stock */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1.5">
                        <span className={`w-2 h-2 rounded-full ${
                          product.stockCount > 5 ? 'bg-emerald-500' : product.stockCount > 0 ? 'bg-amber-500' : 'bg-red-500'
                        }`}></span>
                        <span className="font-bold text-slate-800 font-mono">{product.stockCount} পিস</span>
                      </div>
                      <span className="text-[10px] text-slate-400 block mt-0.5">
                        {product.stockCount > 5 ? 'পর্যাপ্ত স্টক' : product.stockCount > 0 ? 'লো স্টক' : 'স্টক শেষ'}
                      </span>
                    </td>

                    {/* Badges / Promotions */}
                    <td className="py-3.5 px-4">
                      <div className="flex flex-wrap gap-1">
                        {product.isFlashSale && (
                          <span className="inline-flex items-center gap-0.5 bg-rose-100 text-rose-700 text-[10px] font-bold px-1.5 py-0.5 rounded">
                            <Flame className="w-3 h-3 text-rose-600" /> ফ্ল্যাশ সেল
                          </span>
                        )}
                        {product.isBestSeller && (
                          <span className="inline-flex items-center gap-0.5 bg-amber-100 text-amber-800 text-[10px] font-bold px-1.5 py-0.5 rounded">
                            <Award className="w-3 h-3 text-amber-600" /> বেস্ট সেলার
                          </span>
                        )}
                        {product.isNewArrival && (
                          <span className="inline-flex items-center gap-0.5 bg-blue-100 text-blue-800 text-[10px] font-bold px-1.5 py-0.5 rounded">
                            <Sparkles className="w-3 h-3 text-blue-600" /> নতুন
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => openProductDetails(product)}
                          title="স্টোরফ্রন্টে দেখুন"
                          className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors cursor-pointer"
                        >
                          <Eye className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => handleOpenEditModal(product)}
                          title="সম্পাদনা করুন"
                          className="p-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors cursor-pointer"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => duplicateProduct(product.id)}
                          title="ক্লোন / অনুলিপি করুন"
                          className="p-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 rounded-lg transition-colors cursor-pointer"
                        >
                          <Copy className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => setProductToDelete(product.id)}
                          title="পণ্য মুছুন"
                          className="p-1.5 hover:bg-red-50 text-slate-400 hover:text-red-600 rounded-lg transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Product Modal */}
      {isFormModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200">
            
            <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base">
                  {editingProduct ? 'পণ্য সম্পাদনা (Edit Product)' : 'নতুন পণ্য যোগ করুন (Add Product)'}
                </h3>
                <p className="text-xs text-slate-400">SR One BD লাইভ শপে অবিলম্বে প্রকাশিত হবে</p>
              </div>
              <button onClick={() => setIsFormModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto text-xs sm:text-sm">
              
              {/* Names */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">পণ্যের নাম (বাংলা) *</label>
                  <input
                    type="text"
                    required
                    value={formData.nameBn}
                    onChange={(e) => setFormData({ ...formData, nameBn: e.target.value })}
                    placeholder="যেমন: আরজিবি মেকানিক্যাল গেমিং কীবোর্ড"
                    className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Product Name (English) *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. RGB Mechanical Gaming Keyboard"
                    className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                  />
                </div>
              </div>

              {/* SKU, Brand & Categories */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">SKU কোড *</label>
                  <input
                    type="text"
                    required
                    value={formData.sku}
                    onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                    className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">ব্র্যান্ড (Brand)</label>
                  <input
                    type="text"
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">ক্যাটাগরি *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as CategoryId })}
                    className="w-full h-9 px-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs cursor-pointer"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>{c.nameBn}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">সাব-ক্যাটাগরি (বাংলা)</label>
                  <input
                    type="text"
                    value={formData.subcategoryBn}
                    onChange={(e) => setFormData({ ...formData, subcategoryBn: e.target.value })}
                    className="w-full h-9 px-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  />
                </div>
              </div>

              {/* Prices & Stock */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 bg-slate-50 rounded-xl border border-slate-200">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">বিক্রয় মূল্য (Sale Price ৳) *</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    className="w-full h-10 px-3 bg-white border border-slate-200 rounded-xl text-xs font-mono font-bold text-rose-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">আসল মূল্য (Regular Price ৳)</label>
                  <input
                    type="number"
                    min={1}
                    value={formData.originalPrice}
                    onChange={(e) => setFormData({ ...formData, originalPrice: Number(e.target.value) })}
                    className="w-full h-10 px-3 bg-white border border-slate-200 rounded-xl text-xs font-mono text-slate-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">মজুদ স্টক সংখ্যা (Stock Qty) *</label>
                  <input
                    type="number"
                    min={0}
                    value={formData.stockCount}
                    onChange={(e) => setFormData({ ...formData, stockCount: Number(e.target.value) })}
                    className="w-full h-10 px-3 bg-white border border-slate-200 rounded-xl text-xs font-mono font-bold text-slate-900"
                  />
                </div>
              </div>

              {/* Promotional Toggles */}
              <div className="grid grid-cols-3 gap-3">
                <label className="flex items-center gap-2 p-3 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-100">
                  <input
                    type="checkbox"
                    checked={formData.isFlashSale}
                    onChange={(e) => setFormData({ ...formData, isFlashSale: e.target.checked })}
                    className="w-4 h-4 text-rose-600 rounded"
                  />
                  <span className="text-xs font-bold text-slate-800">🔥 ফ্ল্যাশ সেল</span>
                </label>

                <label className="flex items-center gap-2 p-3 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-100">
                  <input
                    type="checkbox"
                    checked={formData.isBestSeller}
                    onChange={(e) => setFormData({ ...formData, isBestSeller: e.target.checked })}
                    className="w-4 h-4 text-amber-600 rounded"
                  />
                  <span className="text-xs font-bold text-slate-800">⭐ বেস্ট সেলার</span>
                </label>

                <label className="flex items-center gap-2 p-3 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-100">
                  <input
                    type="checkbox"
                    checked={formData.isNewArrival}
                    onChange={(e) => setFormData({ ...formData, isNewArrival: e.target.checked })}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <span className="text-xs font-bold text-slate-800">✨ নতুন কালেকশন</span>
                </label>
              </div>

              {/* Thumbnail & Image Gallery */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700">ছবি গ্যালারি ও থাম্বনেইল URL *</label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    placeholder="ইমেজ URL পেস্ট করুন (যেমন: Unsplash বা ডাইরেক্ট লিঙ্ক)..."
                    className="flex-1 h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  />
                  <button
                    type="button"
                    onClick={handleAddImage}
                    className="px-3 bg-slate-800 text-white rounded-xl text-xs font-bold hover:bg-slate-900"
                  >
                    + ছবি যোগ করুন
                  </button>
                </div>

                {/* Images Preview Grid */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {formData.images?.map((imgUrl, i) => (
                    <div key={i} className="relative group w-16 h-16 rounded-lg overflow-hidden border border-slate-300">
                      <img src={imgUrl} alt="Preview" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(i)}
                        className="absolute inset-0 bg-red-600/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-xs font-bold"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Descriptions */}
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">সংক্ষিপ্ত বিবরণ (বাংলা)</label>
                  <input
                    type="text"
                    value={formData.shortDescriptionBn}
                    onChange={(e) => setFormData({ ...formData, shortDescriptionBn: e.target.value })}
                    placeholder="১-২ লাইনের মূল আকর্ষণ..."
                    className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">বিস্তারিত বিবরণ (বাংলা)</label>
                  <textarea
                    rows={3}
                    value={formData.descriptionBn}
                    onChange={(e) => setFormData({ ...formData, descriptionBn: e.target.value })}
                    placeholder="পণ্যের সম্পূর্ণ গুণাগুণ, স্পেসিফিকেশন ও বিস্তারিত..."
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  />
                </div>
              </div>

              {/* Warranty */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">ওয়ারেন্টি তথ্য (Warranty)</label>
                <input
                  type="text"
                  value={formData.warranty}
                  onChange={(e) => setFormData({ ...formData, warranty: e.target.value })}
                  placeholder="যেমন: ৬ মাসের রিপ্লেসমেন্ট ওয়ারেন্টি"
                  className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsFormModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold cursor-pointer"
                >
                  {editingProduct ? 'আপডেট সংরক্ষণ করুন' : 'পণ্য প্রকাশ করুন'}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {productToDelete && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl border border-slate-200 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">পণ্যটি মুছে ফেলতে চান?</h3>
              <p className="text-xs text-slate-500 mt-1">
                এই পণ্যটি শপ থেকে স্থায়ীভাবে অপসারণ করা হবে।
              </p>
            </div>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => setProductToDelete(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold"
              >
                বাতিল করুন
              </button>
              <button
                onClick={() => {
                  deleteProduct(productToDelete);
                  setProductToDelete(null);
                }}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold cursor-pointer"
              >
                হ্যাঁ, মুছুন
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
