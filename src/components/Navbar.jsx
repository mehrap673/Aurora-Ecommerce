import { motion, useMotionTemplate, useScroll, useTransform } from 'framer-motion'
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useUI } from '../context/UIContext.jsx'
import MobileMenu from './MobileMenu.jsx'

const navLinkClass = ({ isActive }) =>
  [
    'rounded-full px-3 py-2 text-sm transition',
    isActive ? 'bg-white/10 text-white' : 'text-white/70 hover:bg-white/5 hover:text-white',
  ].join(' ')

export default function Navbar() {
  const { count, toggleCart } = useCart()
  const { openSearch } = useUI()
  const { scrollY } = useScroll()
  const blurPx = useTransform(scrollY, [0, 120], [0, 18])
  const bgAlpha = useTransform(scrollY, [0, 120], [0, 0.55])
  const backdropFilter = useMotionTemplate`blur(${blurPx}px)`
  const backgroundColor = useMotionTemplate`rgba(0, 0, 0, ${bgAlpha})`

  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const canSearch = useMemo(() => location.pathname !== '/products', [location.pathname])

  return (
    <>
      <motion.header
        style={{ backdropFilter, backgroundColor }}
        className="fixed left-0 right-0 top-0 z-40 border-b border-white/10"
      >
        <div className="container-pad">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/90 transition hover:bg-white/10 lg:hidden"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>

              <Link to="/" className="group inline-flex items-center gap-2">
                <div className="h-8 w-8 rounded-2xl bg-[linear-gradient(135deg,rgba(59,130,246,0.9),rgba(168,85,247,0.9))] shadow-[0_16px_40px_-18px_rgba(168,85,247,0.75)]" />
                <div className="leading-tight">
                  <div className="text-sm font-semibold tracking-[0.18em] text-white/90">
                    AURORA
                  </div>
                  <div className="text-[11px] text-white/55 group-hover:text-white/70 transition">
                    premium commerce
                  </div>
                </div>
              </Link>
            </div>

            <nav className="hidden items-center gap-1 lg:flex">
              <NavLink to="/" className={navLinkClass} end>
                Home
              </NavLink>
              <NavLink to="/products" className={navLinkClass}>
                Products
              </NavLink>
              <NavLink to="/wishlist" className={navLinkClass}>
                Wishlist
              </NavLink>
              <NavLink to="/cart" className={navLinkClass}>
                Cart
              </NavLink>
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => openSearch()}
                className={[
                  'hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-white/80 transition hover:bg-white/7 sm:flex',
                  canSearch ? '' : 'opacity-60',
                ].join(' ')}
                aria-label="Open search"
              >
                <Search className="h-4 w-4 text-white/60" />
                <span className="text-sm text-white/60">Search</span>
                <span className="rounded-full border border-white/10 bg-black/30 px-2 py-0.5 text-[11px] text-white/55">
                  /
                </span>
              </button>

              <Link
                to="/wishlist"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/90 transition hover:bg-white/10"
                aria-label="Wishlist"
              >
                <Heart className="h-5 w-5" />
              </Link>

              <button
                onClick={toggleCart}
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/90 transition hover:bg-white/10"
                aria-label="Open cart"
              >
                <ShoppingBag className="h-5 w-5" />
                {count > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-[11px] font-semibold text-black">
                    {count > 99 ? '99+' : count}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)}>
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold tracking-[0.16em] text-white/90">AURORA</div>
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/90"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <button
          type="button"
          className="mt-4 flex w-full items-center gap-2 rounded-2xl glass px-4 py-3 text-left"
          onClick={() => {
            setMenuOpen(false)
            openSearch()
          }}
        >
          <Search className="h-4 w-4 text-white/60" />
          <span className="text-sm text-white/70">Search products</span>
          <span className="ml-auto chip">Open</span>
        </button>

        <div className="mt-4 grid gap-2">
          <NavLink onClick={() => setMenuOpen(false)} to="/" className={navLinkClass} end>
            Home
          </NavLink>
          <NavLink onClick={() => setMenuOpen(false)} to="/products" className={navLinkClass}>
            Products
          </NavLink>
          <NavLink onClick={() => setMenuOpen(false)} to="/wishlist" className={navLinkClass}>
            Wishlist
          </NavLink>
          <NavLink onClick={() => setMenuOpen(false)} to="/cart" className={navLinkClass}>
            Cart
          </NavLink>
        </div>

        <div className="mt-6 flex gap-2">
          <button onClick={toggleCart} className="btn-primary w-full" type="button">
            <ShoppingBag className="h-4 w-4" />
            Open cart
          </button>
          <Link to="/wishlist" className="btn-ghost w-full" onClick={() => setMenuOpen(false)}>
            <Heart className="h-4 w-4" />
            Wishlist
          </Link>
        </div>
      </MobileMenu>
    </>
  )
}

