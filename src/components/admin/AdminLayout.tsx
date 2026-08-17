import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Package, 
  Layers, 
  Tag, 
  Users, 
  Settings, 
  LogOut, 
  Store, 
  ExternalLink, 
  Menu, 
  X, 
  Bell, 
  Search, 
  ShieldCheck, 
  ChevronRight,
  Truck,
  Palette,
  Globe
} from 'lucide-react';
import { AdminLoginPage } from './AdminLoginPage';
import { AdminDashboard } from './AdminDashboard';
import { AdminOrdersPage } from './AdminOrdersPage';
import { AdminCourierPage } from './AdminCourierPage';
import { AdminProductsPage } from './AdminProductsPage';
import { AdminCategoriesPage } from './AdminCategoriesPage';
import { AdminMarketingPage } from './AdminMarketingPage';
import { AdminCustomersPage } from './AdminCustomersPage';
import { AdminDesignPage } from './AdminDesignPage';
import { AdminDomainHostingPage } from './AdminDomainHostingPage';
import { AdminSettingsPage } from './AdminSettingsPage';

export const AdminLayout: React.FC = () => {
  const { 
    isAdminLoggedIn, 
    adminLogout, 
    setActivePage, 
    orders, 
    products, 
    storeSettings 
  } = useShop();

  const [activeTab, setActiveTab] = useState<'dashboard' | 'orders' | 'courier' | 'products' | 'categories' | 'marketing' | 'customers' | 'design' | 'domain' | 'settings'>('dashboard');
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  if (!isAdminLoggedIn) {
    return <AdminLoginPage />;
  }

  const pendingOrdersCount = orders.filter((o) => o.status === 'placed').length;
  const readyToShipCount = orders.filter((o) => o.status === 'confirmed' || o.status === 'processing').length;

  const navItems = [
    { id: 'dashboard', label: 'ড্যাশবোর্ড ওভারভিউ', labelEn: 'Dashboard', icon: LayoutDashboard },
    { id: 'orders', label: 'অর্ডার ব্যবস্থাপনা', labelEn: 'Orders', icon: ShoppingBag, badge: pendingOrdersCount > 0 ? pendingOrdersCount : undefined },
    { id: 'courier', label: 'কুরিয়ার & পার্সেল', labelEn: 'Courier & Shipping', icon: Truck, badge: readyToShipCount > 0 ? readyToShipCount : undefined },
    { id: 'products', label: 'পণ্য ও ইনভেন্টরি', labelEn: 'Products', icon: Package, badge: products.length },
    { id: 'categories', label: 'ক্যাটাগরি সমূহ', labelEn: 'Categories', icon: Layers },
    { id: 'marketing', label: 'মার্কেটিং & কুপন', labelEn: 'Marketing', icon: Tag },
    { id: 'customers', label: 'গ্রাহক ডিরেক্টরি', labelEn: 'Customers', icon: Users },
    { id: 'design', label: 'থিম & ডিজাইন স্টুডিও', labelEn: 'Theme & Design', icon: Palette },
    { id: 'domain', label: 'ডোমেইন & হোস্টিং', labelEn: 'Domain & Hosting', icon: Globe },
    { id: 'settings', label: 'স্টোর সেটিংস', labelEn: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row text-slate-800">
      
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-[#0f2744] text-white flex-shrink-0 border-r border-slate-800 min-h-screen sticky top-0 h-screen z-30">
        
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-600 flex items-center justify-center font-black text-white text-lg shadow-md">
              SR
            </div>
            <div>
              <h1 className="font-extrabold text-sm tracking-tight text-white">{storeSettings.storeName}</h1>
              <span className="text-[10px] text-rose-400 font-bold uppercase tracking-wider block">Super Admin Panel</span>
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="p-3 space-y-1 flex-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>

                {item.badge !== undefined && (
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-bold ${
                    isActive ? 'bg-white text-rose-600' : 'bg-slate-800 text-slate-300'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Quick Return to Store & Logout Footer */}
        <div className="p-4 border-t border-slate-800 space-y-2 bg-[#0b1e35]">
          <button
            onClick={() => setActivePage('home')}
            className="w-full flex items-center justify-center gap-2 bg-slate-800/80 hover:bg-slate-800 text-slate-200 hover:text-white px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer"
          >
            <Store className="w-4 h-4 text-emerald-400" />
            <span>লাইভ স্টোরফ্রন্ট দেখুন</span>
            <ExternalLink className="w-3 h-3 text-slate-400" />
          </button>

          <button
            onClick={adminLogout}
            className="w-full flex items-center justify-center gap-2 bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>লগআউট করুন</span>
          </button>
        </div>

      </aside>

      {/* Mobile Top Navbar */}
      <div className="md:hidden bg-[#0f2744] text-white p-4 flex items-center justify-between sticky top-0 z-40 shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-rose-600 flex items-center justify-center font-bold text-sm">
            SR
          </div>
          <div>
            <span className="font-bold text-xs block leading-tight">{storeSettings.storeName}</span>
            <span className="text-[10px] text-rose-400 font-semibold">Admin Panel</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActivePage('home')}
            className="p-2 bg-slate-800 rounded-lg text-xs font-bold text-slate-200"
          >
            <Store className="w-4 h-4 text-emerald-400" />
          </button>
          <button
            onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
            className="p-2 bg-rose-600 rounded-lg text-white"
          >
            {isMobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {isMobileNavOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex flex-col pt-16 p-4">
          <div className="bg-[#0f2744] rounded-2xl p-4 space-y-1 text-white border border-slate-800">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id as any);
                    setIsMobileNavOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-xs font-bold ${
                    isActive ? 'bg-rose-600 text-white' : 'text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}

            <div className="pt-3 border-t border-slate-800 flex gap-2">
              <button
                onClick={() => {
                  setActivePage('home');
                  setIsMobileNavOpen(false);
                }}
                className="flex-1 py-2.5 bg-slate-800 text-slate-200 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5"
              >
                <Store className="w-4 h-4 text-emerald-400" />
                <span>স্টোর</span>
              </button>
              <button
                onClick={() => {
                  adminLogout();
                  setIsMobileNavOpen(false);
                }}
                className="flex-1 py-2.5 bg-rose-600 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5"
              >
                <LogOut className="w-4 h-4" />
                <span>লগআউট</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header Bar */}
        <header className="hidden md:flex bg-white border-b border-slate-200 px-6 py-3.5 items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <span>অ্যাডমিন হাব</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-900 font-bold">
              {navItems.find((n) => n.id === activeTab)?.label}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {pendingOrdersCount > 0 && (
              <button
                onClick={() => setActiveTab('orders')}
                className="flex items-center gap-1.5 bg-rose-50 text-rose-600 border border-rose-200 px-3 py-1.5 rounded-xl text-xs font-bold animate-pulse cursor-pointer"
              >
                <Bell className="w-3.5 h-3.5" />
                <span>{pendingOrdersCount} টি নতুন অর্ডার অপেক্ষমাণ</span>
              </button>
            )}

            <div className="flex items-center gap-2 pl-3 border-l border-slate-200">
              <div className="w-7 h-7 rounded-full bg-[#0f2744] text-white flex items-center justify-center font-bold text-xs">
                A
              </div>
              <span className="text-xs font-bold text-slate-800">Super Admin</span>
            </div>
          </div>
        </header>

        {/* Tab View Container */}
        <div className="p-4 sm:p-6 lg:p-8 flex-1 max-w-7xl w-full mx-auto">
          {activeTab === 'dashboard' && <AdminDashboard setActiveAdminTab={setActiveTab} />}
          {activeTab === 'orders' && <AdminOrdersPage />}
          {activeTab === 'courier' && <AdminCourierPage />}
          {activeTab === 'products' && <AdminProductsPage />}
          {activeTab === 'categories' && <AdminCategoriesPage />}
          {activeTab === 'marketing' && <AdminMarketingPage />}
          {activeTab === 'customers' && <AdminCustomersPage />}
          {activeTab === 'design' && <AdminDesignPage />}
          {activeTab === 'domain' && <AdminDomainHostingPage />}
          {activeTab === 'settings' && <AdminSettingsPage />}
        </div>

      </main>

    </div>
  );
};
