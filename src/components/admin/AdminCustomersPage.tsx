import React, { useState, useMemo } from 'react';
import { useShop } from '../../context/ShopContext';
import { 
  Users, 
  Search, 
  Phone, 
  Mail, 
  MapPin, 
  ShoppingBag, 
  MessageCircle, 
  UserCheck,
  Calendar
} from 'lucide-react';

export const AdminCustomersPage: React.FC = () => {
  const { orders, formatPrice, language } = useShop();
  const [searchQuery, setSearchQuery] = useState('');

  // Extract unique customers from orders
  const customerDirectory = useMemo(() => {
    const map = new Map<string, {
      name: string;
      phone: string;
      email: string;
      division: string;
      district: string;
      address: string;
      totalOrders: number;
      totalSpent: number;
      lastOrderDate: string;
      ordersList: typeof orders;
    }>();

    orders.forEach((order) => {
      const key = order.customerInfo.phone.replace(/\D/g, '') || order.customerInfo.fullName;
      const existing = map.get(key);

      if (existing) {
        existing.totalOrders += 1;
        if (order.status !== 'cancelled') {
          existing.totalSpent += order.total;
        }
        if (order.date > existing.lastOrderDate) {
          existing.lastOrderDate = order.date;
        }
        existing.ordersList.push(order);
      } else {
        map.set(key, {
          name: order.customerInfo.fullName,
          phone: order.customerInfo.phone,
          email: order.customerInfo.email || '',
          division: order.customerInfo.division,
          district: order.customerInfo.district,
          address: order.customerInfo.address,
          totalOrders: 1,
          totalSpent: order.status !== 'cancelled' ? order.total : 0,
          lastOrderDate: order.date,
          ordersList: [order],
        });
      }
    });

    return Array.from(map.values());
  }, [orders]);

  const filteredCustomers = useMemo(() => {
    if (!searchQuery.trim()) return customerDirectory;
    const q = searchQuery.toLowerCase().trim();
    return customerDirectory.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.phone.replace(/\D/g, '').includes(q.replace(/\D/g, '')) ||
        c.district.toLowerCase().includes(q)
    );
  }, [customerDirectory, searchQuery]);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
            <Users className="w-6 h-6 text-rose-600" />
            গ্রাহক তালিকা & ডিরেক্টরি (Customer Directory)
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            মোট {customerDirectory.length} জন রেজিস্টার্ড ও অর্ডারিং ক্রেতা
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="গ্রাহকের নাম, মোবাইল নাম্বার বা জেলা লিখে খুঁজুন..."
            className="w-full h-10 pl-9 pr-4 text-xs bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:bg-white focus:ring-2 focus:ring-rose-500/20"
          />
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase border-b border-slate-200">
                <th className="py-3.5 px-4">গ্রাহকের নাম & প্রোফাইল</th>
                <th className="py-3.5 px-4">যোগাযোগ (Phone / Email)</th>
                <th className="py-3.5 px-4">ঠিকানা ও জেলা</th>
                <th className="py-3.5 px-4">মোট অর্ডার</th>
                <th className="py-3.5 px-4">মোট কেনাকাটা</th>
                <th className="py-3.5 px-4">সর্বশেষ অর্ডার</th>
                <th className="py-3.5 px-4 text-right">যোগাযোগ অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredCustomers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400 font-semibold">
                    কোনো গ্রাহকের রেকর্ড পাওয়া যায়নি
                  </td>
                </tr>
              ) : (
                filteredCustomers.map((cust, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                    
                    {/* Customer */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-700 border border-slate-200">
                          {cust.name.slice(0, 1)}
                        </div>
                        <div>
                          <span className="font-bold text-slate-900 block">{cust.name}</span>
                          <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-0.5">
                            <UserCheck className="w-3 h-3" /> ভেরিফাইড বায়ার
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Phone & Email */}
                    <td className="py-3.5 px-4">
                      <a href={`tel:${cust.phone}`} className="text-slate-800 font-mono font-bold hover:text-rose-600 block">
                        {cust.phone}
                      </a>
                      {cust.email && <span className="text-[11px] text-slate-400 truncate block">{cust.email}</span>}
                    </td>

                    {/* Address */}
                    <td className="py-3.5 px-4 max-w-[200px]">
                      <span className="font-medium text-slate-800 line-clamp-1">{cust.address}</span>
                      <span className="text-[10px] text-slate-500 font-semibold block">{cust.district}, {cust.division}</span>
                    </td>

                    {/* Total Orders */}
                    <td className="py-3.5 px-4">
                      <span className="font-mono font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded-full">
                        {cust.totalOrders} টি অর্ডার
                      </span>
                    </td>

                    {/* Total Spent */}
                    <td className="py-3.5 px-4 font-mono font-black text-rose-600">
                      {formatPrice(cust.totalSpent)}
                    </td>

                    {/* Last Order Date */}
                    <td className="py-3.5 px-4 text-slate-500 font-mono">
                      {cust.lastOrderDate}
                    </td>

                    {/* Action button */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <a
                          href={`tel:${cust.phone}`}
                          title="সরাসরি ফোন করুন"
                          className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors inline-block"
                        >
                          <Phone className="w-4 h-4" />
                        </a>
                        <a
                          href={`https://wa.me/88${cust.phone.replace(/\D/g, '')}`}
                          target="_blank"
                          rel="noreferrer"
                          title="হোয়াটসঅ্যাপে মেসেজ পাঠান"
                          className="p-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 rounded-lg transition-colors inline-block"
                        >
                          <MessageCircle className="w-4 h-4" />
                        </a>
                      </div>
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
