import React, { useEffect } from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import { Header } from './components/common/Header';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { CartDrawer } from './components/common/CartDrawer';
import { QuickViewModal } from './components/common/QuickViewModal';
import { MobileBottomNav } from './components/common/MobileBottomNav';

// Home sections
import { HeroSlider } from './components/home/HeroSlider';
import { CategorySection } from './components/home/CategorySection';
import { FlashSaleSection } from './components/home/FlashSaleSection';
import { BestSellingSection } from './components/home/BestSellingSection';
import { NewArrivalsSection } from './components/home/NewArrivalsSection';
import { CategoryShowcase } from './components/home/CategoryShowcase';
import { TrustSection } from './components/home/TrustSection';
import { NewsletterSection } from './components/home/NewsletterSection';

// Pages
import { ShopPage } from './components/shop/ShopPage';
import { ProductDetailsPage } from './components/product/ProductDetailsPage';
import { CartPage } from './components/cart/CartPage';
import { CheckoutPage } from './components/checkout/CheckoutPage';
import { OrderTrackingPage } from './components/tracking/OrderTrackingPage';
import { WishlistPage, AccountPage } from './components/account/AccountWishlistPage';
import { AboutPage, ContactPage, FAQPage, PolicyPage } from './components/info/InfoPages';
import { CourierPage } from './components/courier/CourierPage';
import { AdminLayout } from './components/admin/AdminLayout';

const MainLayout: React.FC = () => {
  const { activePage } = useShop();

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePage]);

  // If in admin mode, display standalone full admin portal shell
  if (activePage === 'admin') {
    return <AdminLayout />;
  }

  const renderContent = () => {
    switch (activePage) {
      case 'home':
        return (
          <main className="space-y-4 sm:space-y-8 pb-12">
            <HeroSlider />
            <CategorySection />
            <FlashSaleSection />
            <CategoryShowcase />
            <BestSellingSection />
            <NewArrivalsSection />
            <TrustSection />
            <NewsletterSection />
          </main>
        );

      case 'shop':
        return <ShopPage />;

      case 'product-details':
        return <ProductDetailsPage />;

      case 'cart':
        return <CartPage />;

      case 'checkout':
        return <CheckoutPage />;

      case 'tracking':
        return <OrderTrackingPage />;

      case 'courier':
        return <CourierPage />;

      case 'wishlist':
        return <WishlistPage />;

      case 'account':
        return <AccountPage />;

      case 'about':
        return <AboutPage />;

      case 'contact':
        return <ContactPage />;

      case 'faq':
        return <FAQPage />;

      case 'terms':
        return <PolicyPage type="terms" />;

      case 'privacy':
        return <PolicyPage type="privacy" />;

      case 'return-policy':
        return <PolicyPage type="return" />;

      case 'shipping-policy':
        return <PolicyPage type="shipping" />;

      default:
        return <ShopPage />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans antialiased selection:bg-rose-500 selection:text-white">
      {/* Top Header & Sticky Navigation */}
      <Header />
      <Navbar />

      {/* Main Page Content */}
      <div className="flex-1 pb-16 md:pb-0">
        {renderContent()}
      </div>

      {/* Footer */}
      <Footer />

      {/* Mobile Floating Bottom Bar */}
      <MobileBottomNav />

      {/* Slide-out Cart Drawer */}
      <CartDrawer />

      {/* Quick View Product Modal */}
      <QuickViewModal />
    </div>
  );
};

export default function App() {
  return (
    <ShopProvider>
      <MainLayout />
    </ShopProvider>
  );
}
