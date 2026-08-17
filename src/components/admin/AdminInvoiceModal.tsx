import React, { useRef } from 'react';
import { Order } from '../../types';
import { useShop } from '../../context/ShopContext';
import { Printer, X, Download, CheckCircle, Truck, Phone, Mail, MapPin, Package } from 'lucide-react';

interface AdminInvoiceModalProps {
  order: Order | null;
  onClose: () => void;
}

export const AdminInvoiceModal: React.FC<AdminInvoiceModalProps> = ({ order, onClose }) => {
  const { formatPrice, storeSettings, language } = useShop();
  const printContentRef = useRef<HTMLDivElement>(null);

  if (!order) return null;

  const handlePrint = () => {
    window.print();
  };

  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'delivered':
        return <span className="bg-emerald-100 text-emerald-800 text-xs px-2.5 py-1 rounded-full font-bold">ডেলিভার্ড (Delivered)</span>;
      case 'shipped':
        return <span className="bg-blue-100 text-blue-800 text-xs px-2.5 py-1 rounded-full font-bold">শিপড (Shipped)</span>;
      case 'processing':
        return <span className="bg-amber-100 text-amber-800 text-xs px-2.5 py-1 rounded-full font-bold">প্রক্রিয়াধীন (Processing)</span>;
      case 'placed':
        return <span className="bg-rose-100 text-rose-800 text-xs px-2.5 py-1 rounded-full font-bold">নতুন অর্ডার (Placed)</span>;
      case 'cancelled':
        return <span className="bg-slate-100 text-slate-800 text-xs px-2.5 py-1 rounded-full font-bold">বাতিল (Cancelled)</span>;
      default:
        return <span className="bg-slate-100 text-slate-800 text-xs px-2.5 py-1 rounded-full font-bold">{status}</span>;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Controls Bar */}
        <div className="bg-slate-900 text-white px-5 py-3.5 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2">
            <Package className="w-5 h-5 text-rose-400" />
            <h3 className="font-bold text-sm sm:text-base">
              অর্ডার ইনভয়েস & প্যাকিং স্লিপ — #{order.id}
            </h3>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>প্রিন্ট করুন (Print)</span>
            </button>
            <button
              onClick={onClose}
              className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Area */}
        <div ref={printContentRef} className="p-6 sm:p-8 bg-white text-slate-800 space-y-6 text-xs sm:text-sm">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-slate-200">
            <div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#0f2744] flex items-center justify-center text-white font-extrabold text-sm">
                  SR
                </div>
                <div>
                  <h1 className="text-xl font-extrabold text-[#0f2744] tracking-tight">
                    {storeSettings.storeName}
                  </h1>
                  <p className="text-[10px] text-slate-500 font-semibold">{storeSettings.storeNameBn} — সব কিছু এক জায়গায়</p>
                </div>
              </div>
              <div className="mt-3 text-slate-600 text-[11px] space-y-0.5">
                <p className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-slate-400" /> {storeSettings.address}
                </p>
                <p className="flex items-center gap-1">
                  <Phone className="w-3 h-3 text-slate-400" /> হটলাইন: {storeSettings.hotline}
                </p>
                <p className="flex items-center gap-1">
                  <Mail className="w-3 h-3 text-slate-400" /> ইমেইল: {storeSettings.email}
                </p>
              </div>
            </div>

            <div className="text-left sm:text-right space-y-1">
              <div className="inline-block bg-slate-100 text-slate-800 font-mono font-black text-sm px-3 py-1 rounded-lg border border-slate-300">
                INVOICE #{order.id}
              </div>
              <p className="text-[11px] text-slate-500 font-medium">অর্ডার তারিখ: <span className="font-semibold text-slate-700">{order.date}</span></p>
              <div className="pt-1 flex sm:justify-end gap-1.5">
                {getStatusBadge(order.status)}
                <span className={`text-[11px] px-2 py-0.5 rounded font-bold ${
                  order.paymentStatus === 'paid' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  {order.paymentStatus === 'paid' ? 'পেমেন্ট সম্পন্ন (Paid)' : 'ক্যাশ অন ডেলিভারি (COD)'}
                </span>
              </div>
            </div>
          </div>

          {/* Customer & Shipping Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200/80">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">গ্রাহকের তথ্য (Customer Details)</p>
              <h4 className="font-bold text-slate-900 text-sm">{order.customerInfo.fullName}</h4>
              <p className="text-slate-700 font-semibold mt-0.5">📞 {order.customerInfo.phone}</p>
              {order.customerInfo.email && <p className="text-slate-500 text-[11px]">✉️ {order.customerInfo.email}</p>}
            </div>

            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">ডেলিভারি ঠিকানা (Shipping Address)</p>
              <p className="text-slate-800 font-medium leading-relaxed">{order.customerInfo.address}</p>
              <p className="text-slate-500 text-[11px] mt-0.5">
                {order.customerInfo.upazila}, {order.customerInfo.district}, {order.customerInfo.division}
              </p>
              {order.customerInfo.note && (
                <div className="mt-2 text-[11px] bg-amber-50 border border-amber-200 text-amber-800 p-1.5 rounded">
                  <strong>গ্রাহকের নোট:</strong> {order.customerInfo.note}
                </div>
              )}
            </div>
          </div>

          {/* Courier Shipping Label Simulator */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-blue-50/70 rounded-xl border border-blue-200 gap-3">
            <div className="flex items-center gap-2.5">
              <Truck className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-[10px] font-bold text-blue-800 uppercase tracking-wider">কুরিয়ার ডেলিভারি পার্টনার</p>
                <p className="text-xs font-bold text-slate-900">{order.courierName}</p>
              </div>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-[10px] font-bold text-blue-800 uppercase tracking-wider">ট্র্যাকিং নাম্বার (Tracking ID)</p>
              <p className="text-xs font-mono font-black text-rose-600 bg-white px-2 py-0.5 rounded border border-blue-200 inline-block">
                {order.trackingNumber}
              </p>
            </div>
          </div>

          {/* Items Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-slate-300 text-[11px] font-bold text-slate-500 uppercase">
                  <th className="py-2.5 px-2">#</th>
                  <th className="py-2.5 px-2">পণ্যের নাম (Item Description)</th>
                  <th className="py-2.5 px-2 text-center">পরিমাণ</th>
                  <th className="py-2.5 px-2 text-right">একক মূল্য</th>
                  <th className="py-2.5 px-2 text-right">মোট টাকা</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {order.items.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50">
                    <td className="py-2.5 px-2 text-slate-400 font-mono text-[11px]">{idx + 1}</td>
                    <td className="py-2.5 px-2">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={item.product.thumbnail}
                          alt={item.product.name}
                          className="w-9 h-9 object-cover rounded border border-slate-200 flex-shrink-0"
                        />
                        <div>
                          <p className="font-bold text-slate-800">{item.product.nameBn}</p>
                          <p className="text-[10px] text-slate-400 font-mono">SKU: {item.product.sku}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-2.5 px-2 text-center font-bold text-slate-700">{item.quantity}</td>
                    <td className="py-2.5 px-2 text-right font-medium text-slate-600">{formatPrice(item.product.price)}</td>
                    <td className="py-2.5 px-2 text-right font-bold text-slate-900">{formatPrice(item.product.price * item.quantity)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Subtotal & Totals */}
          <div className="flex flex-col sm:flex-row justify-between items-start pt-4 border-t-2 border-slate-200 gap-4">
            <div className="text-slate-500 text-[11px] space-y-1 max-w-xs">
              <p>• পণ্য প্রাপ্তির সময় প্যাকেজের সিল অক্ষত আছে কিনা যাচাই করুন।</p>
              <p>• কোনো সমস্যা থাকলে ২৪ ঘণ্টার মধ্যে আমাদের হটলাইনে কল করুন।</p>
              <p>• রিটার্ন পলিসি অনুযায়ী ৭ দিনের মধ্যে পরিবর্তনের সুযোগ রয়েছে।</p>
            </div>

            <div className="w-full sm:w-64 space-y-1.5 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              <div className="flex justify-between text-slate-600">
                <span>সাব-টোটাল (Subtotal):</span>
                <span className="font-semibold">{formatPrice(order.subtotal)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>ডেলিভারি চার্জ:</span>
                <span className="font-semibold">{order.deliveryCharge === 0 ? 'ফ্রি (Free)' : formatPrice(order.deliveryCharge)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-rose-600">
                  <span>ডিসকাউন্ট (ছাড়):</span>
                  <span className="font-semibold">-{formatPrice(order.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-900 font-extrabold text-sm pt-2 border-t border-slate-300">
                <span>সর্বমোট প্রদেয় (Total):</span>
                <span className="text-rose-600 font-mono">{formatPrice(order.total)}</span>
              </div>
            </div>
          </div>

          {/* Signature & Barcode area */}
          <div className="pt-8 border-t border-dashed border-slate-300 flex items-end justify-between">
            <div>
              <div className="font-mono text-center tracking-widest text-slate-400 text-xs py-1 border border-slate-300 px-3 rounded bg-slate-50">
                ||||| | |||| |||||| || |||| ||| {order.trackingNumber} |||||
              </div>
              <p className="text-[9px] text-slate-400 mt-1 text-center">SR One BD Automated Barcode</p>
            </div>

            <div className="text-center">
              <div className="w-36 border-b border-slate-400 mb-1"></div>
              <p className="text-[10px] font-bold text-slate-600">অনুমোদিত স্বাক্ষর (Authorized Signature)</p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
