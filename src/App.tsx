import { Routes, Route } from 'react-router-dom'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import MobileNav from './components/layout/MobileNav'
import LandingPage from './pages/public/LandingPage'
import CatalogPage from './pages/public/CatalogPage'
import ProductDetailPage from './pages/public/ProductDetailPage'
import LoginPage from './pages/public/LoginPage'
import RegisterPage from './pages/public/RegisterPage'
import FlashSalePage from './pages/public/FlashSalePage'
import PromoPage from './pages/public/PromoPage'
import CartPage from './pages/buyer/CartPage'
import ProfilePage from './pages/buyer/ProfilePage'
import OpenStorePage from './pages/buyer/OpenStorePage'
import SellerDashboard from './pages/seller/SellerDashboard'
import AuthStatusPage from './pages/public/AuthStatusPage'
import { CartProvider } from './context/CartContext'
import { UserProvider } from './context/UserContext'
import './App.css'

function App() {
  return (
    <UserProvider>
      <CartProvider>
        <div className="app">
          <Header />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              {/* Placeholder routes - to be implemented */}
              <Route path="/catalog" element={<CatalogPage />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              <Route path="/flash-sale" element={<FlashSalePage />} />
              <Route path="/best-seller" element={<PlaceholderPage title="Best Seller" />} />
              <Route path="/promo" element={<PromoPage />} />
              <Route path="/search" element={<PlaceholderPage title="Pencarian" />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/wishlist" element={<PlaceholderPage title="Wishlist" />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/open-store" element={<OpenStorePage />} />
              <Route path="/orders" element={<PlaceholderPage title="Pesanan Saya" />} />
              <Route path="/seller" element={<SellerDashboard />} />
              <Route path="/auth-status" element={<AuthStatusPage />} />
              <Route path="*" element={<PlaceholderPage title="404 - Halaman Tidak Ditemukan" />} />
            </Routes>
          </main>
          <Footer />
          <MobileNav />
        </div>
      </CartProvider>
    </UserProvider>
  )
}

// Placeholder component for routes not yet implemented
function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="placeholder-page">
      <div className="container">
        <div className="placeholder-content">
          <h1>{title}</h1>
          <p>Halaman ini sedang dalam pengembangan.</p>
        </div>
      </div>
    </div>
  )
}

export default App
