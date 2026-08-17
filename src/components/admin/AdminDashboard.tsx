import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { 
  TrendingUp, 
  ShoppingBag, 
  Package, 
  Users, 
  Clock, 
  AlertTriangle, 
  ArrowUpRight, 
  ArrowRight,
  Eye, 
  Printer,
  CheckCircle,
  Truck,
  Sparkles,
  DollarSign,
  PlusCircle,
  BarChart3
} from 'lucide-react';
import { Order, Product } from '../../types';
import { AdminInvoiceModal } from './AdminInvoiceModal';

interface AdminDashboardProps {
  setActiveAdminTab: (tab: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ setActiveAdminTab }) => {
  const { products, orders, formatPrice, updateOrderStatus, language } = useShop();
  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState<Order | null>(null);

  // Computed Metrics
  const totalRevenue = orders.reduce((sum, o) => (o.status !== 'cancelled' ? sum + o.total : sum), 0);
  const totalOrdersCount = orders.length;
  const pendingOrdersCount = orders.filter((o) => o.status === 'placed' || o.status === 'processing').length;
  const shippedOrdersCount = orders.filter((o) => o.status === 'shipped').length;
  const deliveredOrdersCount = orders.filter((o) => o.status === 'delivered').length;
  
  const lowStockProducts = products.filter((p) => p.stockCount <= 5);
  const outOfStockProducts = products.filter((p) => p.stockCount === 0 || !p.inStock);
  const totalProductsCount = products.length;

  // Recent 5 Orders
  const recentOrders = [...orders].slice(0, 5);

  // Category distribution
  const categoryStats = [
    { label: 'বাচ্চাদের পণ্য', id: 'kids', count: products.filter((p) => p.category === 'kids').length, color: 'bg-amber-500' },
    { label: 'বই ও স্টেশনারি', id: 'books_stationery', count: products.filter((p) => p.category === 'books_stationery').length, color: 'bg-emerald-500' },
    { label: 'গিফট & লাইফস্টাইল', id: 'gift_lifestyle', count: products.filter((p) => p.category === 'gift_lifestyle').length, color: 'bg-rose-500' },
    { label: 'কম্পিউটার অ্যাক্সেসরিজ', id: 'computer', count: products.filter((p) => p.category === 'computer').length, color: 'bg-blue-500' },
    { label: 'মোবাইল & ইলেকট্রনিক্স', id: 'mobile_electronics', count: products.filter((p) => p.category === 'mobile_electronics').length, color: 'bg-indigo-500' },
  ];

  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'delivered':
        return <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">✓ ডেলিভারড</span>;
      case 'shipped':
        return <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">🚚 শিপড</span>;
      case 'processing':
        return <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">⏳ প্রসেসিং</span>;
      case 'placed':
        return <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 font-black animate-pulse">● নতুন অর্ডার</span>;
      case 'cancelled':
        return <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">✕ বাতিল</span>;
      default:
        return <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">{status}</span>;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner / Quick Action Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-[#0f2744] via-[#16375c] to-[#0f2744] text-white p-5 sm:p-6 rounded-2xl shadow-sm">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="bg-rose-600 text-white text-[10px] uppercase font-black tracking-widest px-2 py-0.5 rounded-full">
              LIVE STORE MANAGER
            </span>
            <span className="text-slate-300 text-xs font-semibold">SR One BD কন্ট্রোল হাব</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white">
            অ্যাডমিন ড্যাশবোর্ড ওভারভিউ
          </h2>
          <p className="text-xs text-slate-300">
            রিয়েল-টাইম সেলস, অর্ডার ডেলিভারি ও ইনভেন্টরি পর্যবেক্ষণ করুন।
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setActiveAdminTab('products')}
            className="flex items-center gap-1.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs transition-colors cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>নতুন পণ্য যোগ করুন</span>
          </button>

          <button
            onClick={() => setActiveAdminTab('orders')}
            className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-4 py-2.5 rounded-xl border border-white/20 transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>সকল অর্ডার দেখুন ({orders.length})</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        
        {/* Total Revenue */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">মোট বিক্রয় (Total Sales)</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              ৳
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-black text-slate-900 mt-3">
            {formatPrice(totalRevenue)}
          </p>
          <div className="flex items-center gap-1.5 mt-2 text-xs text-emerald-600 font-semibold">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+18.4% গত সপ্তাহের চেয়ে বৃদ্ধি</span>
          </div>
        </div>

        {/* Total Orders */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">মোট অর্ডার (Orders)</span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-black text-slate-900 mt-3">
            {totalOrdersCount} টি
          </p>
          <div className="flex items-center gap-2 mt-2 text-[11px] text-slate-500 font-medium">
            <span className="text-emerald-600 font-bold">{deliveredOrdersCount} সম্পন্ন</span> • 
            <span className="text-blue-600 font-bold">{shippedOrdersCount} শিপড</span>
          </div>
        </div>

        {/* Pending Orders */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">পেন্ডিং ডেলিভারি</span>
            <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-black text-rose-600 mt-3">
            {pendingOrdersCount} টি
          </p>
          <div className="flex items-center gap-1.5 mt-2 text-xs text-rose-500 font-semibold">
            <span>দ্রুত প্রসেসিং ও প্যাকিং প্রয়োজন</span>
          </div>
        </div>

        {/* Total Products & Low Stock */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">মোট প্রোডাক্ট স্টক</span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-black text-slate-900 mt-3">
            {totalProductsCount} টি
          </p>
          <div className="flex items-center gap-1.5 mt-2 text-xs font-semibold">
            {lowStockProducts.length > 0 ? (
              <span className="text-amber-600 flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" />
                {lowStockProducts.length} টি লো-স্টক আইটেম
              </span>
            ) : (
              <span className="text-emerald-600">সব পণ্যে পর্যাপ্ত স্টক রয়েছে</span>
            )}
          </div>
        </div>

      </div>

      {/* Middle Grid: Weekly Performance & Category Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Sales & Orders Graph Simulator */}
        <div className="lg:col-span-2 bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-sm sm:text-base flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-rose-600" />
                সাপ্তাহিক সেলস ট্র্যাকার (Sales Analytics)
              </h3>
              <p className="text-xs text-slate-500">বিগত ৭ দিনের বিক্রয় চিত্র ও অর্ডার কাউন্ট</p>
            </div>
            <span className="text-xs bg-slate-100 text-slate-700 font-bold px-2.5 py-1 rounded-lg">
              আগস্ট ২০২৬
            </span>
          </div>

          {/* Simple Visual Bar Chart */}
          <div className="pt-4 grid grid-cols-7 gap-2 sm:gap-4 items-end h-48 border-b border-slate-100 pb-2">
            {[
              { day: 'শনি', val: 4200, count: 3, h: '45%' },
              { day: 'রবি', val: 6800, count: 5, h: '65%' },
              { day: 'সোম', val: 3900, count: 3, h: '40%' },
              { day: 'মঙ্গল', val: 8500, count: 6, h: '85%' },
              { day: 'বুধ', val: 5100, count: 4, h: '55%' },
              { day: 'বৃহঃ', val: 9400, count: 7, h: '95%' },
              { day: 'শুক্র', val: 7200, count: 5, h: '72%' },
            ].map((bar, idx) => (
              <div key={idx} className="flex flex-col items-center gap-2 h-full justify-end group">
                <div className="text-[10px] font-mono font-bold text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">
                  ৳{bar.val}
                </div>
                <div 
                  style={{ height: bar.h }}
                  className="w-full bg-slate-100 group-hover:bg-[#0f2744] rounded-t-lg transition-all relative overflow-hidden flex items-end justify-center pb-1"
                >
                  <div className="w-full bg-rose-500/80 group-hover:bg-rose-600 rounded-t-lg h-2/3"></div>
                </div>
                <div className="text-center">
                  <span className="text-[11px] font-bold text-slate-700">{bar.day}</span>
                  <span className="block text-[9px] text-slate-400">{bar.count} অর্ডার</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-rose-600"></span> নেট রেভিনিউ (৳)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-slate-200"></span> গ্রস সেলস
              </span>
            </div>
            <span className="font-semibold text-slate-700">গড় ডেলিভারি সময়: ২৪-৪৮ ঘণ্টা</span>
          </div>
        </div>

        {/* Category Breakdown & Quick Stock Alerts */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-slate-900 text-sm sm:text-base flex items-center justify-between">
              <span>ক্যাটাগরি ভিত্তিক স্টক</span>
              <span className="text-xs text-rose-600 font-bold cursor-pointer hover:underline" onClick={() => setActiveAdminTab('categories')}>
                সব দেখুন →
              </span>
            </h3>
            <p className="text-xs text-slate-500">প্রোডাক্ট ক্যাটাগরি ডিস্ট্রিবিউশন</p>

            <div className="mt-4 space-y-3">
              {categoryStats.map((cat, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-slate-700">
                    <span>{cat.label}</span>
                    <span className="font-mono text-slate-500">{cat.count} টি</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${cat.color} rounded-full`}
                      style={{ width: `${Math.min(100, (cat.count / 8) * 100)}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Low Stock Alert box */}
          {lowStockProducts.length > 0 && (
            <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200 mt-4 space-y-1.5">
              <div className="flex items-center gap-2 text-amber-800 font-bold text-xs">
                <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <span>লো-স্টক সতর্কতা ({lowStockProducts.length} আইটেম)</span>
              </div>
              <p className="text-[11px] text-amber-700">
                {lowStockProducts[0]?.nameBn} সহ আরও কয়েকটি পণ্যে স্টক দ্রুত শেষ হয়ে আসছে।
              </p>
              <button
                onClick={() => setActiveAdminTab('products')}
                className="text-xs font-bold text-amber-900 underline hover:text-amber-950 block pt-0.5"
              >
                স্টক রিস্টক করুন →
              </button>
            </div>
          )}
        </div>

      </div>

      {/* Recent Orders Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-slate-900 text-sm sm:text-base">
              সাম্প্রতিক অর্ডার সমূহ (Recent Orders)
            </h3>
            <p className="text-xs text-slate-500">গ্রাহকদের সর্বশেষ অর্ডারের তথ্য ও স্ট্যাটাস</p>
          </div>

          <button
            onClick={() => setActiveAdminTab('orders')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 px-3.5 py-2 rounded-xl transition-colors self-start sm:self-auto"
          >
            <span>সব অর্ডার ম্যানেজ করুন</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase border-b border-slate-200">
                <th className="py-3 px-4">অর্ডার আইডি</th>
                <th className="py-3 px-4">গ্রাহকের নাম & ফোন</th>
                <th className="py-3 px-4">পণ্য সংখ্যা</th>
                <th className="py-3 px-4">মোট বিল</th>
                <th className="py-3 px-4">পেমেন্ট</th>
                <th className="py-3 px-4">স্ট্যাটাস</th>
                <th className="py-3 px-4 text-right">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-50/70 transition-colors">
                  
                  {/* Order ID & Date */}
                  <td className="py-3.5 px-4">
                    <span className="font-mono font-bold text-slate-900 block">{order.id}</span>
                    <span className="text-[10px] text-slate-400">{order.date}</span>
                  </td>

                  {/* Customer */}
                  <td className="py-3.5 px-4">
                    <span className="font-semibold text-slate-800 block">{order.customerInfo.fullName}</span>
                    <span className="text-[11px] text-slate-500 font-mono">📞 {order.customerInfo.phone}</span>
                  </td>

                  {/* Items */}
                  <td className="py-3.5 px-4 text-slate-600">
                    <span className="font-semibold">{order.items.reduce((s, i) => s + i.quantity, 0)} টি আইটেম</span>
                  </td>

                  {/* Bill */}
                  <td className="py-3.5 px-4 font-mono font-bold text-slate-900">
                    {formatPrice(order.total)}
                  </td>

                  {/* Payment */}
                  <td className="py-3.5 px-4">
                    <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded ${
                      order.paymentStatus === 'paid' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {order.paymentMethod.toUpperCase()} ({order.paymentStatus === 'paid' ? 'Paid' : 'COD'})
                    </span>
                  </td>

                  {/* Status badge */}
                  <td className="py-3.5 px-4">
                    {getStatusBadge(order.status)}
                  </td>

                  {/* Actions */}
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => setSelectedInvoiceOrder(order)}
                        title="ইনভয়েস প্রিন্ট করুন"
                        className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors cursor-pointer"
                      >
                        <Printer className="w-4 h-4" />
                      </button>

                      {order.status === 'placed' && (
                        <button
                          onClick={() => updateOrderStatus(order.id, 'processing')}
                          title="প্রসেসিং করুন"
                          className="px-2.5 py-1 bg-amber-500 hover:bg-amber-600 text-white rounded-lg text-[10px] font-bold transition-colors cursor-pointer"
                        >
                          কনফার্ম করুন
                        </button>
                      )}

                      {order.status === 'processing' && (
                        <button
                          onClick={() => updateOrderStatus(order.id, 'shipped')}
                          title="শিপ করুন"
                          className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-[10px] font-bold transition-colors cursor-pointer"
                        >
                          শিপ করুন 🚚
                        </button>
                      )}

                      {order.status === 'shipped' && (
                        <button
                          onClick={() => updateOrderStatus(order.id, 'delivered')}
                          title="ডেলিভারড মার্ক করুন"
                          className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[10px] font-bold transition-colors cursor-pointer"
                        >
                          ডেলিভারড ✓
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Printable Invoice Modal */}
      <AdminInvoiceModal
        order={selectedInvoiceOrder}
        onClose={() => setSelectedInvoiceOrder(null)}
      />

    </div>
  );
};
