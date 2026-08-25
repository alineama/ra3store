import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { CartProvider } from '@/contexts/CartContext';
import { WishlistProvider } from '@/contexts/WishlistContext';
import { AdminProvider, useAdmin } from '@/contexts/AdminContext';
import { AuthProvider } from '@/contexts/AuthContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileNav from '@/components/MobileNav';
import CartDrawer from '@/components/CartDrawer';
import LoadingScreen from '@/components/LoadingScreen';
import ScrollToTop from '@/components/ScrollToTop';
import ChatWidget from '@/components/ChatWidget';
import CosmicBackground from '@/components/CosmicBackground';

import HomePage from '@/pages/HomePage';
import ShopPage from '@/pages/ShopPage';
import CollectionsPage, { CollectionDetailPage } from '@/pages/CollectionsPage';
import ProductDetailPage from '@/pages/ProductDetailPage';
import AboutPage from '@/pages/AboutPage';
import LookbookPage from '@/pages/LookbookPage';
import ContactPage from '@/pages/ContactPage';
import FAQPage from '@/pages/FAQPage';
import SizeGuidePage from '@/pages/SizeGuidePage';
import ShippingReturnsPage from '@/pages/ShippingReturnsPage';
import LegalPage from '@/pages/LegalPage';
import CartPage from '@/pages/CartPage';
import CheckoutPage from '@/pages/CheckoutPage';
import WishlistPage from '@/pages/WishlistPage';
import AuthPage from '@/pages/AuthPage';
import AccountPage from '@/pages/AccountPage';
import OrderTrackingPage from '@/pages/OrderTrackingPage';
import SearchPage from '@/pages/SearchPage';
import NotFoundPage from '@/pages/NotFoundPage';

import AdminLogin from '@/pages/admin/AdminLogin';
import AdminDashboard from '@/pages/admin/AdminDashboard';
import AdminProductsPage from '@/pages/admin/AdminProductsPage';
import AdminProductEditPage from '@/pages/admin/AdminProductEditPage';
import AdminCategoriesPage from '@/pages/admin/AdminCategoriesPage';
import AdminCollectionsPage from '@/pages/admin/AdminCollectionsPage';
import AdminOrdersPage from '@/pages/admin/AdminOrdersPage';
import AdminPaymentMethodsPage from '@/pages/admin/AdminPaymentMethodsPage';
import AdminContentPage from '@/pages/admin/AdminContentPage';
import AdminChatPage from '@/pages/admin/AdminChatPage';
import AdminInstagramPage from '@/pages/admin/AdminInstagramPage';

import { useParams } from 'react-router-dom';

function AdminGate({ children }: { children: React.ReactNode }) {
  const { isAuthed } = useAdmin();
  if (!isAuthed) return <AdminLogin />;
  return <>{children}</>;
}

function App() {
  return (
    <LanguageProvider>
      <WishlistProvider>
        <CartProvider>
          <AdminProvider>
            <AuthProvider>
            <BrowserRouter>
              <LoadingScreen />
              <ScrollToTop />
              <Routes>
                {/* Admin routes — protected by password gate */}
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin" element={<AdminGate><AdminDashboard /></AdminGate>} />
                <Route path="/admin/orders" element={<AdminGate><AdminOrdersPage /></AdminGate>} />
                <Route path="/admin/products" element={<AdminGate><AdminProductsPage /></AdminGate>} />
                <Route path="/admin/products/new" element={<AdminGate><AdminProductEditPage /></AdminGate>} />
                <Route path="/admin/products/:id/edit" element={<AdminGate><AdminProductEditPage /></AdminGate>} />
                <Route path="/admin/categories" element={<AdminGate><AdminCategoriesPage /></AdminGate>} />
                <Route path="/admin/collections" element={<AdminGate><AdminCollectionsPage /></AdminGate>} />
                <Route path="/admin/payment-methods" element={<AdminGate><AdminPaymentMethodsPage /></AdminGate>} />
                <Route path="/admin/content" element={<AdminGate><AdminContentPage /></AdminGate>} />
                <Route path="/admin/chat" element={<AdminGate><AdminChatPage /></AdminGate>} />
                <Route path="/admin/instagram" element={<AdminGate><AdminInstagramPage /></AdminGate>} />

                {/* Public routes */}
                <Route
                  path="/*"
                  element={
                    <div className="flex flex-col min-h-screen bg-sand relative">
                      <CosmicBackground />
                      <Header />
                      <main className="flex-1 pb-20 lg:pb-0 relative z-10">
                        <Routes>
                          <Route path="/" element={<HomePage />} />
                          <Route path="/shop" element={<ShopPage />} />
                          <Route path="/new-arrivals" element={<ShopPage filter="new" title="New Arrivals" />} />
                          <Route path="/best-sellers" element={<ShopPage filter="bestSeller" title="Best Sellers" />} />
                          <Route path="/category/:category" element={<CategoryRoute />} />
                          <Route path="/collections" element={<CollectionsPage />} />
                          <Route path="/collection/:slug" element={<CollectionDetailPage />} />
                          <Route path="/product/:slug" element={<ProductDetailPage />} />
                          <Route path="/about" element={<AboutPage />} />
                          <Route path="/lookbook" element={<LookbookPage />} />
                          <Route path="/contact" element={<ContactPage />} />
                          <Route path="/faq" element={<FAQPage />} />
                          <Route path="/size-guide" element={<SizeGuidePage />} />
                          <Route path="/shipping-returns" element={<ShippingReturnsPage />} />
                          <Route path="/privacy" element={<LegalPage type="privacy" />} />
                          <Route path="/terms" element={<LegalPage type="terms" />} />
                          <Route path="/cart" element={<CartPage />} />
                          <Route path="/checkout" element={<CheckoutPage />} />
                          <Route path="/wishlist" element={<WishlistPage />} />
                          <Route path="/auth" element={<AuthPage />} />
                          <Route path="/account" element={<AccountPage />} />
                          <Route path="/track-order" element={<OrderTrackingPage />} />
                          <Route path="/search" element={<SearchPage />} />
                          <Route path="*" element={<NotFoundPage />} />
                        </Routes>
                      </main>
                      <div className="relative z-10">
                        <Footer />
                        <MobileNav />
                      </div>
                      <CartDrawer />
                      <ChatWidget />
                    </div>
                  }
                />
              </Routes>
            </BrowserRouter>
            </AuthProvider>
          </AdminProvider>
        </CartProvider>
      </WishlistProvider>
    </LanguageProvider>
  );
}

function CategoryRoute() {
  const { category } = useParams<{ category: string }>();
  if (!category) return <NotFoundPage />;
  return <ShopPage category={category} />;
}

export default App;
