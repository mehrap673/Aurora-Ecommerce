import { AnimatePresence } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import CartDrawer from './components/CartDrawer.jsx'
import BottomNav from './components/BottomNav.jsx'
import Footer from './components/Footer.jsx'
import Navbar from './components/Navbar.jsx'
import QuickViewModal from './components/QuickViewModal.jsx'
import RouteLoader from './components/RouteLoader.jsx'
import SearchOverlay from './components/SearchOverlay.jsx'
import Cart from './pages/Cart.jsx'
import Home from './pages/Home.jsx'
import ProductDetails from './pages/ProductDetails.jsx'
import Products from './pages/Products.jsx'
import Profile from './pages/Profile.jsx'
import Wishlist from './pages/Wishlist.jsx'

function App() {
  const location = useLocation()

  return (
    <div className="min-h-dvh bg-black text-white">
      <div className="pointer-events-none fixed inset-0 -z-10 noise">
        <div className="absolute inset-0 bg-[radial-gradient(900px_circle_at_20%_10%,rgba(59,130,246,0.22),transparent_55%),radial-gradient(900px_circle_at_80%_20%,rgba(168,85,247,0.18),transparent_60%),radial-gradient(900px_circle_at_40%_90%,rgba(255,255,255,0.06),transparent_55%)]" />
      </div>

      <Navbar />
      <RouteLoader />
      <CartDrawer />
      <SearchOverlay />
      <QuickViewModal />

      <main className="pt-20 pb-24 lg:pb-0">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </AnimatePresence>
      </main>

      <BottomNav />
      <Footer />
    </div>
  )
}

export default App
