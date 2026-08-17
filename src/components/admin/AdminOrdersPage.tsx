import React, { useState, useMemo } from 'react';
import { useShop } from '../../context/ShopContext';
import { 
  Search, 
  Filter, 
  Printer, 
  Eye, 
  Trash2, 
  Plus, 
  CheckCircle, 
  Truck, 
  X, 
  Phone, 
  MapPin, 
  Package, 
  Clock,
  Send,
  User,
  Check,
  ChevronDown
} from 'lucide-react';
import { Order, OrderStatus, CartItem, Product } from '../../types';
import { AdminInvoiceModal } from './AdminInvoiceModal';

export const AdminOrdersPage: React.FC = () => {
  const { 
    orders, 
    products,
    updateOrderStatus, 
    updateOrderPaymentStatus, 
    deleteOrder, 
    addManualOrder,
    formatPrice, 
    language 
  } = useShop();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<OrderStatus | 'all'>('all');
  const [selectedPaymentFilter, setSelectedPaymentFilter] = useState<'all' | 'pending' | 'paid'>('all');
  
  const [inspectedOrder, setInspectedOrder] = useState<Order | null>(null);
  const [invoiceOrder, setInvoiceOrder] = useState<Order | null>(null);
  const [isAddOrderOpen, setIsAddOrderOpen] = useState(false);
  const [orderToDelete, setOrderToDelete] = useState<string | null>(null);

  // Status Changer state in details modal
  const [newTrackingInput, setNewTrackingInput] = useState('');
  const [newCourierInput, setNewCourierInput] = useState('Steadfast Courier');

  // Manual Order Form State
  const [manualName, setManualName] = useState('');
  const [manualPhone, setManualPhone] = useState('');
  const [manualAddress, setManualAddress] = useState('');
  const [manualDivision, setManualDivision] = useState('Dhaka');
  const [manualDistrict, setManualDistrict] = useState('Dhaka City');
  const [manualUpazila, setManualUpazila] = useState('Dhanmondi');
  const [manualSelectedProduct, setManualSelectedProduct] = useState<string>(products[0]?.id || '');
  const [manualQuantity, setManualQuantity] = useState(1);
  const [manualDeliveryCharge, setManualDeliveryCharge] = useState(60);
  const [manualPaymentMethod, setManualPaymentMethod] = useState<'cod' | 'bkash' | 'nagad'>('cod');
  const [manualPaymentStatus, setManualPaymentStatus] = useState<'pending' | 'paid'>('pending');
  const [manualNote, setManualNote] = useState('');

  // Filtered Orders
  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      // Status Filter
      if (selectedStatusFilter !== 'all' && order.status !== selectedStatusFilter) {
        return false;
      }
      // Payment Filter
      if (selectedPaymentFilter !== 'all' && order.paymentStatus !== selectedPaymentFilter) {
        return false;
      }
      // Search Filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchId = order.id.toLowerCase().includes(q);
        const matchPhone = order.customerInfo.phone.replace(/\D/g, '').includes(q.replace(/\D/g, ''));
        const matchName = order.customerInfo.fullName.toLowerCase().includes(q);
        const matchTracking = order.trackingNumber.toLowerCase().includes(q);
        return matchId || matchPhone || matchName || matchTracking;
      }
      return true;
    });
  }, [orders, selectedStatusFilter, selectedPaymentFilter, searchQuery]);

  const handleCreateManualOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const prod = products.find((p) => p.id === manualSelectedProduct) || products[0];
    if (!prod) return;

    const subtotal = prod.price * manualQuantity;
    const total = subtotal + Number(manualDeliveryCharge);
    const randomId = `SRO-MAN-${Math.floor(1000 + Math.random() * 9000)}`;
    const randomTracking = `STF-BD-${Math.floor(100000 + Math.random() * 900000)}`;

    const newOrder: Order = {
      id: randomId,
      date: new Date().toISOString().split('T')[0],
      items: [{ product: prod, quantity: manualQuantity }],
      subtotal,
      deliveryCharge: Number(manualDeliveryCharge),
      discount: 0,
      total,
      status: 'placed',
      customerInfo: {
        fullName: manualName || 'গ্রাহক',
        phone: manualPhone || '01700000000',
        email: '',
        division: manualDivision,
        district: manualDistrict,
        upazila: manualUpazila,
        address: manualAddress || 'অফিস পিকআপ / সরাসরি ঠিকানা',
        note: manualNote,
      },
      deliveryMethod: 'home',
      paymentMethod: manualPaymentMethod,
      paymentStatus: manualPaymentStatus,
      trackingNumber: randomTracking,
      courierName: 'Steadfast Courier BD',
      estimatedDelivery: '২-৩ কার্যদিবস',
    };

    addManualOrder(newOrder);
    setIsAddOrderOpen(false);
    // Reset inputs
    setManualName('');
    setManualPhone('');
    setManualAddress('');
  };

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'delivered':
        return <span className="bg-emerald-100 text-emerald-800 text-[11px] px-2.5 py-1 rounded-full font-bold">✓ ডেলিভারড (Delivered)</span>;
      case 'shipped':
        return <span className="bg-blue-100 text-blue-800 text-[11px] px-2.5 py-1 rounded-full font-bold">🚚 শিপড (Shipped)</span>;
      case 'processing':
        return <span className="bg-amber-100 text-amber-800 text-[11px] px-2.5 py-1 rounded-full font-bold">⏳ প্রসেসিং (Processing)</span>;
      case 'confirmed':
        return <span className="bg-indigo-100 text-indigo-800 text-[11px] px-2.5 py-1 rounded-full font-bold">✓ কনফার্মড (Confirmed)</span>;
      case 'placed':
        return <span className="bg-rose-100 text-rose-800 text-[11px] px-2.5 py-1 rounded-full font-bold animate-pulse">● নতুন অর্ডার (Placed)</span>;
      case 'cancelled':
        return <span className="bg-slate-100 text-slate-700 text-[11px] px-2.5 py-1 rounded-full font-bold">✕ বাতিল (Cancelled)</span>;
      default:
        return <span className="bg-slate-100 text-slate-700 text-[11px] px-2.5 py-1 rounded-full font-bold">{status}</span>;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
            <Package className="w-6 h-6 text-rose-600" />
            অর্ডার ব্যবস্থাপনা (Order Management)
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            মোট {orders.length} টি অর্ডার রেকর্ড পাওয়া গেছে
          </p>
        </div>

        <button
          onClick={() => setIsAddOrderOpen(true)}
          className="flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs transition-colors self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>ম্যানুয়াল অর্ডার তৈরি করুন (Add Order)</span>
        </button>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-3">
        
        {/* Search & Payment Filter row */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="অর্ডার আইডি (#SRO), ফোন নাম্বার, গ্রাহকের নাম বা ট্র্যাকিং নাম্বার খুঁজুন..."
              className="w-full h-10 pl-9 pr-4 text-xs bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:bg-white focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
              >
                ✕
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <select
              value={selectedPaymentFilter}
              onChange={(e) => setSelectedPaymentFilter(e.target.value as any)}
              className="h-10 bg-slate-50 text-slate-700 text-xs font-semibold px-3 rounded-xl border border-slate-200 focus:outline-none cursor-pointer"
            >
              <option value="all">সব পেমেন্ট স্ট্যাটাস</option>
              <option value="pending">পেমেন্ট বাকি (Pending / COD)</option>
              <option value="paid">পরিশোধিত (Paid)</option>
            </select>
          </div>
        </div>

        {/* Status Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1">
          {[
            { id: 'all', label: 'সকল অর্ডার', count: orders.length },
            { id: 'placed', label: 'নতুন অর্ডার', count: orders.filter((o) => o.status === 'placed').length, color: 'text-rose-600 bg-rose-50' },
            { id: 'confirmed', label: 'কনফার্মড', count: orders.filter((o) => o.status === 'confirmed').length, color: 'text-indigo-600 bg-indigo-50' },
            { id: 'processing', label: 'প্রক্রিয়াধীন', count: orders.filter((o) => o.status === 'processing').length, color: 'text-amber-600 bg-amber-50' },
            { id: 'shipped', label: 'ডেলিভারিতে (Shipped)', count: orders.filter((o) => o.status === 'shipped').length, color: 'text-blue-600 bg-blue-50' },
            { id: 'delivered', label: 'সম্পন্ন (Delivered)', count: orders.filter((o) => o.status === 'delivered').length, color: 'text-emerald-600 bg-emerald-50' },
            { id: 'cancelled', label: 'বাতিল', count: orders.filter((o) => o.status === 'cancelled').length, color: 'text-slate-600 bg-slate-50' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedStatusFilter(tab.id as any)}
              className={`px-3 py-1.5 text-xs font-bold rounded-xl whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                selectedStatusFilter === tab.id
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <span>{tab.label}</span>
              <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                selectedStatusFilter === tab.id ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase border-b border-slate-200">
                <th className="py-3.5 px-4">অর্ডার আইডি & তারিখ</th>
                <th className="py-3.5 px-4">গ্রাহকের বিবরণ</th>
                <th className="py-3.5 px-4">অর্ডারকৃত পণ্য</th>
                <th className="py-3.5 px-4">বিল ও পেমেন্ট</th>
                <th className="py-3.5 px-4">কুরিয়ার ও ট্র্যাকিং</th>
                <th className="py-3.5 px-4">বর্তমান স্ট্যাটাস</th>
                <th className="py-3.5 px-4 text-right">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    <Package className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                    <p className="font-semibold">কোনো অর্ডার পাওয়া যায়নি</p>
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50/70 transition-colors">
                    
                    {/* Order ID & Date */}
                    <td className="py-3.5 px-4">
                      <span className="font-mono font-bold text-slate-900 block">{order.id}</span>
                      <span className="text-[10px] text-slate-400 font-medium">{order.date}</span>
                    </td>

                    {/* Customer */}
                    <td className="py-3.5 px-4">
                      <span className="font-bold text-slate-800 block">{order.customerInfo.fullName}</span>
                      <a href={`tel:${order.customerInfo.phone}`} className="text-[11px] text-rose-600 hover:underline font-mono block">
                        📞 {order.customerInfo.phone}
                      </a>
                      <span className="text-[10px] text-slate-400 truncate max-w-[180px] block">
                        {order.customerInfo.district}
                      </span>
                    </td>

                    {/* Items */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1.5">
                        {order.items.slice(0, 2).map((item, i) => (
                          <img
                            key={i}
                            src={item.product.thumbnail}
                            alt={item.product.name}
                            className="w-8 h-8 object-cover rounded border border-slate-200"
                            title={`${item.product.nameBn} (${item.quantity}x)`}
                          />
                        ))}
                        {order.items.length > 2 && (
                          <span className="w-8 h-8 rounded bg-slate-100 text-slate-600 text-[10px] font-bold flex items-center justify-center border border-slate-200">
                            +{order.items.length - 2}
                          </span>
                        )}
                        <span className="text-[11px] text-slate-600 font-semibold ml-1">
                          {order.items.reduce((s, it) => s + it.quantity, 0)} পিস
                        </span>
                      </div>
                    </td>

                    {/* Bill & Payment */}
                    <td className="py-3.5 px-4">
                      <span className="font-mono font-bold text-slate-900 block">
                        {formatPrice(order.total)}
                      </span>
                      <div className="flex items-center gap-1 mt-0.5">
                        <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                          order.paymentStatus === 'paid' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {order.paymentMethod.toUpperCase()} ({order.paymentStatus === 'paid' ? 'Paid' : 'COD'})
                        </span>
                      </div>
                    </td>

                    {/* Courier & Tracking */}
                    <td className="py-3.5 px-4">
                      <span className="text-[11px] font-medium text-slate-700 block">{order.courierName}</span>
                      <span className="text-[10px] font-mono text-slate-500 font-bold bg-slate-100 px-1.5 py-0.5 rounded inline-block mt-0.5">
                        {order.trackingNumber}
                      </span>
                    </td>

                    {/* Status Dropdown */}
                    <td className="py-3.5 px-4">
                      <div className="relative inline-block">
                        <select
                          value={order.status}
                          onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                          className="text-xs font-bold py-1.5 px-2.5 pr-6 rounded-xl border border-slate-300 bg-white hover:border-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-500/20 cursor-pointer appearance-none"
                        >
                          <option value="placed">● নতুন অর্ডার (Placed)</option>
                          <option value="confirmed">✓ কনফার্মড (Confirmed)</option>
                          <option value="processing">⏳ প্রসেসিং (Processing)</option>
                          <option value="shipped">🚚 শিপড (Shipped)</option>
                          <option value="delivered">✓ ডেলিভারড (Delivered)</option>
                          <option value="cancelled">✕ বাতিল (Cancelled)</option>
                        </select>
                        <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setInspectedOrder(order)}
                          title="বিস্তারিত তথ্য দেখুন"
                          className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors cursor-pointer"
                        >
                          <Eye className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => setInvoiceOrder(order)}
                          title="ইনভয়েস প্রিন্ট করুন"
                          className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg transition-colors cursor-pointer"
                        >
                          <Printer className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => setOrderToDelete(order.id)}
                          title="অর্ডার মুছুন"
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

      {/* Order Details Drawer / Modal */}
      {inspectedOrder && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            
            <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-rose-400 tracking-wider">অর্ডার বিস্তারিত</span>
                <h3 className="text-lg font-bold">অর্ডার #{inspectedOrder.id}</h3>
              </div>
              <button
                onClick={() => setInspectedOrder(null)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto text-xs sm:text-sm">
              
              {/* Status Update Quick Bar */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="font-bold text-slate-700">অর্ডার স্ট্যাটাস পরিবর্তন করুন:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {(['placed', 'processing', 'shipped', 'delivered', 'cancelled'] as OrderStatus[]).map((st) => (
                      <button
                        key={st}
                        onClick={() => {
                          updateOrderStatus(inspectedOrder.id, st);
                          setInspectedOrder({ ...inspectedOrder, status: st });
                        }}
                        className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                          inspectedOrder.status === st
                            ? 'bg-slate-900 text-white'
                            : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                  <span className="font-bold text-slate-700">পেমেন্ট স্ট্যাটাস:</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        updateOrderPaymentStatus(inspectedOrder.id, 'paid');
                        setInspectedOrder({ ...inspectedOrder, paymentStatus: 'paid' });
                      }}
                      className={`px-3 py-1 rounded-lg text-xs font-bold ${
                        inspectedOrder.paymentStatus === 'paid' ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      পরিশোধিত (Paid) ✓
                    </button>
                    <button
                      onClick={() => {
                        updateOrderPaymentStatus(inspectedOrder.id, 'pending');
                        setInspectedOrder({ ...inspectedOrder, paymentStatus: 'pending' });
                      }}
                      className={`px-3 py-1 rounded-lg text-xs font-bold ${
                        inspectedOrder.paymentStatus === 'pending' ? 'bg-amber-500 text-white' : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      বকেয়া (Pending)
                    </button>
                  </div>
                </div>
              </div>

              {/* Customer Info Card */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">গ্রাহকের যোগাযোগ</span>
                  <p className="font-bold text-slate-900 text-sm">{inspectedOrder.customerInfo.fullName}</p>
                  <p className="text-slate-700">📞 {inspectedOrder.customerInfo.phone}</p>
                  {inspectedOrder.customerInfo.email && <p className="text-slate-500">✉️ {inspectedOrder.customerInfo.email}</p>}
                </div>

                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">ডেলিভারি ঠিকানা</span>
                  <p className="text-slate-800 font-medium">{inspectedOrder.customerInfo.address}</p>
                  <p className="text-slate-500 text-xs">
                    {inspectedOrder.customerInfo.upazila}, {inspectedOrder.customerInfo.district}, {inspectedOrder.customerInfo.division}
                  </p>
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-2">
                <h4 className="font-bold text-slate-800 text-sm">অর্ডারকৃত পণ্য তালিকা:</h4>
                <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
                  {inspectedOrder.items.map((item, idx) => (
                    <div key={idx} className="p-3 bg-white flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.product.thumbnail}
                          alt={item.product.name}
                          className="w-10 h-10 object-cover rounded-lg border border-slate-200"
                        />
                        <div>
                          <p className="font-bold text-slate-800">{item.product.nameBn}</p>
                          <p className="text-[11px] text-slate-400">মূল্য: {formatPrice(item.product.price)} × {item.quantity} পিস</p>
                        </div>
                      </div>
                      <span className="font-mono font-bold text-slate-900">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1.5">
                <div className="flex justify-between text-slate-600">
                  <span>সাব-টোটাল:</span>
                  <span className="font-semibold">{formatPrice(inspectedOrder.subtotal)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>ডেলিভারি ফি:</span>
                  <span className="font-semibold">{formatPrice(inspectedOrder.deliveryCharge)}</span>
                </div>
                {inspectedOrder.discount > 0 && (
                  <div className="flex justify-between text-rose-600 font-semibold">
                    <span>ছাড় (Discount):</span>
                    <span>-{formatPrice(inspectedOrder.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-900 font-black text-base pt-2 border-t border-slate-200">
                  <span>সর্বমোট বিল:</span>
                  <span className="text-rose-600 font-mono">{formatPrice(inspectedOrder.total)}</span>
                </div>
              </div>

            </div>

            <div className="p-4 bg-slate-100 border-t border-slate-200 flex justify-end gap-2">
              <button
                onClick={() => {
                  setInvoiceOrder(inspectedOrder);
                  setInspectedOrder(null);
                }}
                className="flex items-center gap-1.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>ইনভয়েস প্রিন্ট করুন</span>
              </button>
              <button
                onClick={() => setInspectedOrder(null)}
                className="px-4 py-2 bg-white text-slate-700 hover:bg-slate-200 text-xs font-bold rounded-xl border border-slate-300"
              >
                বন্ধ করুন
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Add Manual Order Modal */}
      {isAddOrderOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base">ম্যানুয়াল অর্ডার গ্রহণ (Create Order)</h3>
                <p className="text-xs text-slate-400">হটলাইন কল বা হোয়াটসঅ্যাপ অর্ডারের জন্য</p>
              </div>
              <button onClick={() => setIsAddOrderOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateManualOrder} className="p-6 space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">গ্রাহকের পুরো নাম *</label>
                  <input
                    type="text"
                    required
                    value={manualName}
                    onChange={(e) => setManualName(e.target.value)}
                    placeholder="যেমন: শামীম আহমেদ"
                    className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">মোবাইল নাম্বার *</label>
                  <input
                    type="tel"
                    required
                    value={manualPhone}
                    onChange={(e) => setManualPhone(e.target.value)}
                    placeholder="017XXXXXXXX"
                    className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">ডেলিভারি ঠিকানা *</label>
                <textarea
                  required
                  rows={2}
                  value={manualAddress}
                  onChange={(e) => setManualAddress(e.target.value)}
                  placeholder="বাড়ি/রোড/এলাকার নাম..."
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">বিভাগ</label>
                  <input
                    type="text"
                    value={manualDivision}
                    onChange={(e) => setManualDivision(e.target.value)}
                    className="w-full h-9 px-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">জেলা</label>
                  <input
                    type="text"
                    value={manualDistrict}
                    onChange={(e) => setManualDistrict(e.target.value)}
                    className="w-full h-9 px-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">উপজেলা/থানা</label>
                  <input
                    type="text"
                    value={manualUpazila}
                    onChange={(e) => setManualUpazila(e.target.value)}
                    className="w-full h-9 px-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  />
                </div>
              </div>

              {/* Product selector */}
              <div className="pt-2 border-t border-slate-200 space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">পণ্য নির্বাচন করুন *</label>
                  <select
                    value={manualSelectedProduct}
                    onChange={(e) => setManualSelectedProduct(e.target.value)}
                    className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white cursor-pointer"
                  >
                    {products.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.nameBn} — {formatPrice(p.price)} (স্টক: {p.stockCount})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">পরিমাণ (Qty)</label>
                    <input
                      type="number"
                      min={1}
                      value={manualQuantity}
                      onChange={(e) => setManualQuantity(Number(e.target.value))}
                      className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">ডেলিভারি চার্জ (৳)</label>
                    <input
                      type="number"
                      value={manualDeliveryCharge}
                      onChange={(e) => setManualDeliveryCharge(Number(e.target.value))}
                      className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">পেমেন্ট মেথড</label>
                    <select
                      value={manualPaymentMethod}
                      onChange={(e) => setManualPaymentMethod(e.target.value as any)}
                      className="w-full h-9 px-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                    >
                      <option value="cod">COD (ক্যাশ)</option>
                      <option value="bkash">বিকাশ (bKash)</option>
                      <option value="nagad">নগদ (Nagad)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsAddOrderOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold cursor-pointer"
                >
                  অর্ডার সংরক্ষণ করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {orderToDelete && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl border border-slate-200 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">অর্ডার মুছে ফেলতে চান?</h3>
              <p className="text-xs text-slate-500 mt-1">
                অর্ডার #{orderToDelete} রেকর্ডটি স্থায়ীভাবে মুছে যাবে।
              </p>
            </div>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => setOrderToDelete(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold"
              >
                বাতিল করুন
              </button>
              <button
                onClick={() => {
                  deleteOrder(orderToDelete);
                  setOrderToDelete(null);
                }}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold cursor-pointer"
              >
                হ্যাঁ, মুছুন
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Printable Invoice Modal */}
      <AdminInvoiceModal
        order={invoiceOrder}
        onClose={() => setInvoiceOrder(null)}
      />

    </div>
  );
};
