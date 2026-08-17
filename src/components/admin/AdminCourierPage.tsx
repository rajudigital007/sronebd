import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { 
  Truck, 
  Package, 
  Send, 
  Printer, 
  CheckCircle, 
  Clock, 
  Search, 
  ExternalLink, 
  MapPin, 
  Phone, 
  ShieldCheck, 
  AlertCircle, 
  FileText, 
  Check, 
  RefreshCw,
  Copy,
  MessageSquare,
  Sparkles,
  Layers,
  Settings
} from 'lucide-react';
import { Order, OrderStatus } from '../../types';

export const AdminCourierPage: React.FC = () => {
  const { orders, updateOrderStatus, formatPrice, storeSettings } = useShop();

  const [selectedCourier, setSelectedCourier] = useState<'steadfast' | 'pathao' | 'redx' | 'paperfly'>('steadfast');
  const [activeTab, setActiveTab] = useState<'dispatch' | 'manifest' | 'settings'>('dispatch');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrderIds, setSelectedOrderIds] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [alertNotice, setAlertNotice] = useState<string | null>(null);
  const [printedLabelOrder, setPrintedLabelOrder] = useState<Order | null>(null);

  // Filter orders for courier dispatch
  const readyToShipOrders = orders.filter((o) => o.status === 'confirmed' || o.status === 'processing');
  const inTransitOrders = orders.filter((o) => o.status === 'shipped' || o.status === 'out_for_delivery');
  const deliveredOrders = orders.filter((o) => o.status === 'delivered');

  const displayedOrders = orders.filter((o) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      o.id.toLowerCase().includes(q) ||
      o.customerInfo.fullName.toLowerCase().includes(q) ||
      o.customerInfo.phone.includes(q) ||
      (o.trackingNumber && o.trackingNumber.toLowerCase().includes(q))
    );
  });

  const toggleSelectOrder = (id: string) => {
    setSelectedOrderIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleSelectAllReady = () => {
    const readyIds = readyToShipOrders.map((o) => o.id);
    if (selectedOrderIds.length === readyIds.length) {
      setSelectedOrderIds([]);
    } else {
      setSelectedOrderIds(readyIds);
    }
  };

  // Bulk dispatch to courier
  const handleBulkDispatch = (courierName: string) => {
    if (selectedOrderIds.length === 0) {
      alert('অনুগ্রহ করে অন্তত একটি অর্ডার সিলেক্ট করুন!');
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      selectedOrderIds.forEach((id, idx) => {
        const randomConsignment =
          courierName === 'Steadfast Courier'
            ? `STEAD-${Math.floor(100000 + Math.random() * 900000)}`
            : courierName === 'Pathao Courier'
            ? `PTH-${Math.floor(100000 + Math.random() * 900000)}`
            : `REDX-${Math.floor(100000 + Math.random() * 900000)}`;

        updateOrderStatus(id, 'shipped', randomConsignment, courierName);
      });

      setIsProcessing(false);
      setAlertNotice(`সাফল্যের সাথে ${selectedOrderIds.length} টি পার্সেল ${courierName}-এ বুকিং করা হয়েছে!`);
      setSelectedOrderIds([]);

      setTimeout(() => setAlertNotice(null), 5000);
    }, 800);
  };

  // Single order dispatch
  const handleSingleDispatch = (orderId: string, courierName: string) => {
    const consignment =
      courierName === 'Steadfast Courier'
        ? `STEAD-${Math.floor(100000 + Math.random() * 900000)}`
        : `PTH-${Math.floor(100000 + Math.random() * 900000)}`;

    updateOrderStatus(orderId, 'shipped', consignment, courierName);
    setAlertNotice(`অর্ডার #${orderId} সফলভাবে ${courierName}-এ বুকিং সম্পন্ন হয়েছে! (আইডি: ${consignment})`);
    setTimeout(() => setAlertNotice(null), 4000);
  };

  // WhatsApp Alert Generator
  const openWhatsAppAlert = (order: Order) => {
    const trackingLink = `https://sronebd.com/?track=${order.id}`;
    const text = `আসসালামু আলাইকুম ${order.customerInfo.fullName},
SR One BD থেকে আপনার অর্ডার #${order.id} প্রস্তুত করে ${order.courierName || 'Steadfast Courier'}-এ হস্তান্তর করা হয়েছে।
কুরিয়ার ট্র্যাকিং আইডি: ${order.trackingNumber || 'STEAD-892104'}
আপনার পার্সেল ট্র্যাক করুন: ${trackingLink}
ক্যাশ অন ডেলিভারি বকেয়া: ৳${order.paymentStatus === 'paid' ? 0 : order.total}
যেকোনো প্রয়োজনে কল করুন: ${storeSettings.hotline}`;

    const cleanPhone = order.customerInfo.phone.replace(/\D/g, '');
    const intlPhone = cleanPhone.startsWith('88') ? cleanPhone : `88${cleanPhone}`;
    window.open(`https://wa.me/${intlPhone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-rose-600/10 text-rose-600 flex items-center justify-center font-bold">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-900">কুরিয়ার ও পার্সেল বুকিং হাব</h1>
              <p className="text-xs text-slate-500">Steadfast, Pathao & RedX লজিস্টিকস কনসাইনমেন্ট কন্ট্রোল</p>
            </div>
          </div>
        </div>

        {/* Courier Partner Selector Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'steadfast', name: 'Steadfast Courier', logo: '🚚', badge: 'Primary' },
            { id: 'pathao', name: 'Pathao Courier', logo: '⚡', badge: 'Express' },
            { id: 'redx', name: 'RedX Delivery', logo: '📦', badge: 'Nationwide' },
          ].map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCourier(c.id as any)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 border ${
                selectedCourier === c.id
                  ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <span>{c.logo}</span>
              <span>{c.name}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded font-mono ${
                selectedCourier === c.id ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'
              }`}>
                {c.badge}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Alert Notice Toast */}
      {alertNotice && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-900 px-4 py-3 rounded-xl text-xs font-bold flex items-center justify-between shadow-xs animate-in fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>{alertNotice}</span>
          </div>
          <button onClick={() => setAlertNotice(null)} className="text-emerald-700 hover:text-emerald-900 font-mono text-sm">✕</button>
        </div>
      )}

      {/* KPI Counters */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase">বুকিংয়ের জন্য প্রস্তুত</span>
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
          </div>
          <p className="text-2xl font-black text-slate-900 mt-1 font-mono">{readyToShipOrders.length}</p>
          <span className="text-[10px] text-amber-600 font-semibold">কনফার্মড & প্রসেসিং</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase">কুরিয়ারে ট্রানজিট</span>
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
          </div>
          <p className="text-2xl font-black text-blue-600 mt-1 font-mono">{inTransitOrders.length}</p>
          <span className="text-[10px] text-slate-500 font-semibold">রাইডার ও হাব মুভমেন্ট</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase">সফল ডেলিভারি</span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          </div>
          <p className="text-2xl font-black text-emerald-600 mt-1 font-mono">{deliveredOrders.length}</p>
          <span className="text-[10px] text-emerald-600 font-semibold">ক্যাশ সংগৃহীত</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase">ডেলিভারি সাকসেস রেট</span>
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
          </div>
          <p className="text-2xl font-black text-rose-600 mt-1 font-mono">
            {orders.length > 0 ? Math.round((deliveredOrders.length / orders.length) * 100) : 100}%
          </p>
          <span className="text-[10px] text-slate-500 font-semibold">Steadfast SLA</span>
        </div>
      </div>

      {/* Main Courier Action Workspace */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        
        {/* Navigation Tabs & Bulk Actions Bar */}
        <div className="p-4 border-b border-slate-200 bg-slate-50/50 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('dispatch')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                activeTab === 'dispatch' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              পার্সেল ডিসপ্যাচ ও বুকিং ({orders.length})
            </button>
            <button
              onClick={() => setActiveTab('manifest')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1 ${
                activeTab === 'manifest' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Printer className="w-3.5 h-3.5" />
              <span>শিপিং লেবেল প্রিন্ট</span>
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1 ${
                activeTab === 'settings' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              <span>API কনফিগারেশন</span>
            </button>
          </div>

          {/* Bulk Action Controls */}
          {activeTab === 'dispatch' && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={toggleSelectAllReady}
                className="px-3 py-1.5 bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 rounded-xl text-xs font-bold cursor-pointer"
              >
                {selectedOrderIds.length === readyToShipOrders.length && readyToShipOrders.length > 0
                  ? 'সব আনসিলেক্ট'
                  : `সকল প্রস্তুত অর্ডার সিলেক্ট (${readyToShipOrders.length})`}
              </button>

              <button
                disabled={selectedOrderIds.length === 0 || isProcessing}
                onClick={() => handleBulkDispatch(selectedCourier === 'steadfast' ? 'Steadfast Courier' : selectedCourier === 'pathao' ? 'Pathao Courier' : 'RedX Delivery')}
                className="px-4 py-1.5 bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-xs transition-all cursor-pointer flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>
                  {isProcessing ? 'বুকিং হচ্ছে...' : `১-ক্লিকে কুরিয়ার বুকিং (${selectedOrderIds.length})`}
                </span>
              </button>
            </div>
          )}
        </div>

        {/* Tab 1: Dispatch & Booking List */}
        {activeTab === 'dispatch' && (
          <div>
            {/* Search Input */}
            <div className="p-4 border-b border-slate-100 flex items-center gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="অর্ডার আইডি, ফোন নম্বর, কাস্টমার নাম বা ট্র্যাকিং নম্বর দিয়ে খুঁজুন..."
                  className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:bg-white focus:border-rose-500 font-sans"
                />
              </div>
            </div>

            {/* Orders Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    <th className="p-3.5 text-center w-10">
                      <input
                        type="checkbox"
                        checked={selectedOrderIds.length > 0 && selectedOrderIds.length === readyToShipOrders.length}
                        onChange={toggleSelectAllReady}
                        className="rounded accent-rose-600 cursor-pointer"
                      />
                    </th>
                    <th className="p-3.5">অর্ডার ও তারিখ</th>
                    <th className="p-3.5">গ্রাহকের ঠিকানা ও মোবাইল</th>
                    <th className="p-3.5">আইটেম ও ওজন</th>
                    <th className="p-3.5">COD সংগ্রহ</th>
                    <th className="p-3.5">কুরিয়ার ও কনসাইনমেন্ট</th>
                    <th className="p-3.5">স্ট্যাটাস</th>
                    <th className="p-3.5 text-right">অ্যাকশন</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {displayedOrders.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="text-center py-12 text-slate-400 font-semibold">
                        কোনো অর্ডার খুঁজে পাওয়া যায়নি।
                      </td>
                    </tr>
                  ) : (
                    displayedOrders.map((order) => {
                      const isReady = order.status === 'confirmed' || order.status === 'processing';
                      const isSelected = selectedOrderIds.includes(order.id);

                      return (
                        <tr key={order.id} className={`hover:bg-slate-50/80 transition-colors ${isSelected ? 'bg-rose-50/30' : ''}`}>
                          
                          {/* Checkbox */}
                          <td className="p-3.5 text-center">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => toggleSelectOrder(order.id)}
                              className="rounded accent-rose-600 cursor-pointer"
                            />
                          </td>

                          {/* Order ID & Date */}
                          <td className="p-3.5">
                            <span className="font-mono font-black text-slate-900 block">{order.id}</span>
                            <span className="text-[10px] text-slate-400">{order.date}</span>
                          </td>

                          {/* Customer & Location */}
                          <td className="p-3.5">
                            <strong className="text-slate-900 font-bold block">{order.customerInfo.fullName}</strong>
                            <div className="flex items-center gap-1 text-slate-600 text-[11px] font-mono mt-0.5">
                              <Phone className="w-3 h-3 text-slate-400" />
                              <span>{order.customerInfo.phone}</span>
                            </div>
                            <div className="flex items-center gap-1 text-slate-500 text-[10px] mt-0.5">
                              <MapPin className="w-3 h-3 text-rose-500 flex-shrink-0" />
                              <span className="truncate max-w-xs">{order.customerInfo.district}, {order.customerInfo.address}</span>
                            </div>
                          </td>

                          {/* Items & Weight */}
                          <td className="p-3.5">
                            <span className="font-semibold text-slate-800 block">
                              {order.items.reduce((acc, curr) => acc + curr.quantity, 0)} টি পণ্য
                            </span>
                            <span className="text-[10px] text-slate-500">ওজন: আনুমানিক ১ কেজি</span>
                          </td>

                          {/* COD Amount */}
                          <td className="p-3.5">
                            <span className="font-mono font-black text-slate-900 block">
                              {order.paymentStatus === 'paid' ? '৳০ (প্রিপেইড)' : `৳${order.total}`}
                            </span>
                            <span className={`text-[10px] font-bold ${
                              order.paymentStatus === 'paid' ? 'text-emerald-600' : 'text-amber-600'
                            }`}>
                              {order.paymentStatus === 'paid' ? 'Paid Online' : 'Cash On Delivery'}
                            </span>
                          </td>

                          {/* Courier Consignment */}
                          <td className="p-3.5">
                            {order.trackingNumber ? (
                              <div>
                                <span className="font-mono font-bold text-slate-900 text-[11px] bg-slate-100 px-2 py-0.5 rounded border border-slate-200 block max-w-fit">
                                  {order.trackingNumber}
                                </span>
                                <span className="text-[10px] text-rose-600 font-semibold block mt-0.5">
                                  {order.courierName || 'Steadfast Courier'}
                                </span>
                              </div>
                            ) : (
                              <span className="text-[11px] text-slate-400 italic">এখনো বুকিং হয়নি</span>
                            )}
                          </td>

                          {/* Status */}
                          <td className="p-3.5">
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold inline-flex items-center gap-1 ${
                              order.status === 'delivered'
                                ? 'bg-emerald-100 text-emerald-800'
                                : order.status === 'shipped'
                                ? 'bg-blue-100 text-blue-800'
                                : order.status === 'confirmed'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-slate-100 text-slate-700'
                            }`}>
                              {order.status === 'delivered' && '✓ ডেলিভার্ড'}
                              {order.status === 'shipped' && '🚚 ট্রানজিট'}
                              {order.status === 'confirmed' && '⚡ কনফার্মড'}
                              {order.status === 'processing' && '📦 প্রসেসিং'}
                              {order.status === 'placed' && 'নতুন অর্ডার'}
                            </span>
                          </td>

                          {/* Actions */}
                          <td className="p-3.5 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              
                              {/* 1-Click Booking if not shipped */}
                              {!order.trackingNumber ? (
                                <button
                                  onClick={() => handleSingleDispatch(order.id, selectedCourier === 'steadfast' ? 'Steadfast Courier' : 'Pathao Courier')}
                                  className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-[11px] font-bold cursor-pointer transition-colors"
                                  title="কুরিয়ারে পাঠান"
                                >
                                  বুকিং
                                </button>
                              ) : (
                                <>
                                  {/* Print Label */}
                                  <button
                                    onClick={() => {
                                      setPrintedLabelOrder(order);
                                      setTimeout(() => window.print(), 200);
                                    }}
                                    className="p-1.5 hover:bg-slate-100 text-slate-700 rounded-lg transition-colors cursor-pointer"
                                    title="শিপিং স্টিকার প্রিন্ট করুন"
                                  >
                                    <Printer className="w-4 h-4" />
                                  </button>

                                  {/* WhatsApp notification */}
                                  <button
                                    onClick={() => openWhatsAppAlert(order)}
                                    className="p-1.5 hover:bg-emerald-50 text-emerald-600 rounded-lg transition-colors cursor-pointer"
                                    title="WhatsApp এ ট্র্যাকিং পাঠান"
                                  >
                                    <MessageSquare className="w-4 h-4" />
                                  </button>
                                </>
                              )}

                            </div>
                          </td>

                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Printable Shipping Labels / Barcode Stickers */}
        {activeTab === 'manifest' && (
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-extrabold text-base text-slate-900">শিপিং লেবেল ও বারকোড স্টিকার ভিউ</h3>
                <p className="text-xs text-slate-500">পার্সেল বক্সে লাগানোর জন্য স্ট্যান্ডার্ড ৪x৬ ইঞ্চি লেবেল</p>
              </div>
              <button
                onClick={() => window.print()}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <Printer className="w-4 h-4" />
                <span>সব লেবেল প্রিন্ট করুন (A4 / Thermal)</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {orders.slice(0, 4).map((order) => (
                <div key={order.id} className="border-2 border-dashed border-slate-300 rounded-2xl p-5 bg-white space-y-3 relative text-slate-800">
                  
                  {/* Top Barcode Header */}
                  <div className="flex items-center justify-between border-b pb-3">
                    <div>
                      <span className="font-black text-rose-600 text-sm tracking-tight">{storeSettings.storeName}</span>
                      <span className="text-[10px] text-slate-500 block">Hotline: {storeSettings.hotline}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-bold uppercase bg-slate-900 text-white px-2 py-0.5 rounded">
                        {order.courierName || 'Steadfast Courier'}
                      </span>
                      <span className="font-mono text-[10px] block mt-0.5 text-slate-600">
                        {order.trackingNumber || 'STEAD-894102'}
                      </span>
                    </div>
                  </div>

                  {/* Simulated Barcode */}
                  <div className="text-center py-1 bg-slate-50 rounded border border-slate-200">
                    <div className="h-8 flex items-center justify-center tracking-[4px] font-mono text-xl font-bold text-slate-800 select-none">
                      ||||||| | ||||| || |||||| | |||||
                    </div>
                    <span className="font-mono text-[10px] text-slate-600">{order.trackingNumber || `SRO-${order.id}`}</span>
                  </div>

                  {/* Customer Deliver-To Box */}
                  <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-200 text-xs space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">DELIVER TO (গ্রাহক):</span>
                      <span className="font-mono font-bold text-rose-600">{order.customerInfo.phone}</span>
                    </div>
                    <p className="font-extrabold text-slate-900 text-sm">{order.customerInfo.fullName}</p>
                    <p className="text-slate-600 text-[11px] leading-tight">
                      {order.customerInfo.address}, {order.customerInfo.upazila}, {order.customerInfo.district}
                    </p>
                  </div>

                  {/* Financial Due / Item summary */}
                  <div className="flex items-center justify-between pt-1 text-xs">
                    <div>
                      <span className="text-[10px] text-slate-500 block">অর্ডার আইডি:</span>
                      <span className="font-mono font-bold text-slate-900">{order.id}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-slate-500 block">ক্যাশ অন ডেলিভারি (COD Due):</span>
                      <span className="text-base font-black text-rose-600 font-mono">
                        {order.paymentStatus === 'paid' ? '৳০ (PAID)' : `৳${order.total}`}
                      </span>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Courier API Settings */}
        {activeTab === 'settings' && (
          <div className="p-6 max-w-3xl space-y-6">
            <div>
              <h3 className="font-extrabold text-base text-slate-900">Steadfast & Pathao Courier API সেটিংস</h3>
              <p className="text-xs text-slate-500">আপনার মার্চেন্ট অ্যাকাউন্ট এপিআই কী ও ওয়েবহুক কনফিগার করুন</p>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">Steadfast API Key</label>
                <input
                  type="password"
                  defaultValue="srd_live_api_key_8932408239084209384"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 font-mono text-xs focus:outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">Steadfast Secret Key</label>
                <input
                  type="password"
                  defaultValue="srd_secret_sec_78943289043289"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 font-mono text-xs focus:outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">ডিফল্ট রিটার্ন ওয়্যারহাউস ঠিকানা</label>
                <input
                  type="text"
                  defaultValue={storeSettings.address}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-rose-500"
                />
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setAlertNotice('কুরিয়ার API কনফিগারেশন সংরক্ষিত হয়েছে!');
                    setTimeout(() => setAlertNotice(null), 3000);
                  }}
                  className="px-6 py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl transition-colors cursor-pointer"
                >
                  সেটিংস সংরক্ষণ করুন
                </button>
              </div>
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
