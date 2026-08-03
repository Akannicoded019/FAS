import { Routes, Route } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import TrustBadges from './components/TrustBadges';
import { ProtectedRoute, AdminLayout } from './components/AdminLayout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import Wishlist from './pages/Wishlist';
import Account from './pages/Account';
import Orders from './pages/Orders';
import OrderDetail from './pages/OrderDetail';
import Addresses from './pages/Addresses';
import NotFound from './pages/NotFound';

// New pages
import About from './pages/About';
import BrandStory from './pages/BrandStory';
import FounderCEO from './pages/FounderCEO';
import Contact from './pages/Contact';
import CustomerCare from './pages/CustomerCare';
import FAQ from './pages/FAQ';
import SizeGuide from './pages/SizeGuide';
import Authenticity from './pages/Authenticity';
import Certificates from './pages/Certificates';
import MediaPress from './pages/MediaPress';
import Careers from './pages/Careers';
import StoreLocator from './pages/StoreLocator';
import LiveChat from './pages/LiveChat';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';
import ShippingPolicy from './pages/ShippingPolicy';
import ReturnPolicy from './pages/ReturnPolicy';
import CookiePolicy from './pages/CookiePolicy';
import SupportTickets from './pages/SupportTickets';
import CreateTicket from './pages/CreateTicket';
import SupportTicketDetail from './pages/SupportTicketDetail';

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminCatalog from './pages/admin/AdminCatalog';
import AdminOrders from './pages/admin/AdminOrders';
import AdminCoupons from './pages/admin/AdminCoupons';
import AdminSupport from './pages/admin/AdminSupport';
import AdminCMS from './pages/admin/AdminCMS';
import AdminFAQs from './pages/admin/AdminFAQs';
import AdminSettings from './pages/admin/AdminSettings';
import AdminStores from './pages/admin/AdminStores';
import AdminCertificates from './pages/admin/AdminCertificates';
import AdminMedia from './pages/admin/AdminMedia';
import AdminCareers from './pages/admin/AdminCareers';
import AdminStats from './pages/admin/AdminStats';

export default function App() {
  const { loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-2 border-gold-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:slug" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />

            {/* Company & Info Pages */}
            <Route path="/about" element={<About />} />
            <Route path="/brand-story" element={<BrandStory />} />
            <Route path="/founder-ceo" element={<FounderCEO />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/customer-care" element={<CustomerCare />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/size-guide" element={<SizeGuide />} />
            <Route path="/authenticity" element={<Authenticity />} />
            <Route path="/certificates" element={<Certificates />} />
            <Route path="/media" element={<MediaPress />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/store-locator" element={<StoreLocator />} />
            <Route path="/live-chat" element={<LiveChat />} />

            {/* Legal Pages */}
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/shipping-policy" element={<ShippingPolicy />} />
            <Route path="/return-policy" element={<ReturnPolicy />} />
            <Route path="/cookie-policy" element={<CookiePolicy />} />

            {/* Support Tickets */}
            <Route path="/support-tickets" element={<SupportTickets />} />
            <Route path="/support-tickets/new" element={<CreateTicket />} />
            <Route path="/support-tickets/:id" element={<SupportTicketDetail />} />

            <Route element={<ProtectedRoute />}>
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/order-confirmation/:id" element={<OrderConfirmation />} />
              <Route path="/account" element={<Account />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/orders/:id" element={<OrderDetail />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/addresses" element={<Addresses />} />
            </Route>

            <Route element={<ProtectedRoute roles={['admin']} />}>
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminDashboard />} />
                <Route path="users" element={<AdminUsers />} />
                <Route path="catalog" element={<AdminCatalog />} />
                <Route path="orders" element={<AdminOrders />} />
                <Route path="coupons" element={<AdminCoupons />} />
                <Route path="support" element={<AdminSupport />} />
                <Route path="cms" element={<AdminCMS />} />
                <Route path="faqs" element={<AdminFAQs />} />
                <Route path="settings" element={<AdminSettings />} />
                <Route path="stores" element={<AdminStores />} />
                <Route path="certificates" element={<AdminCertificates />} />
                <Route path="media" element={<AdminMedia />} />
                <Route path="careers" element={<AdminCareers />} />
                <Route path="stats" element={<AdminStats />} />
              </Route>
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </>
  );
}
