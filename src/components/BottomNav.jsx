import { Heart, Home, LayoutGrid, Package, ShoppingBag, User } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

const itemClass = ({ isActive }) =>
  [
    'flex flex-1 flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2 transition',
    isActive ? 'bg-white/10 text-white' : 'text-white/65 hover:bg-white/5 hover:text-white',
  ].join(' ')

export default function BottomNav() {
  const { count, toggleCart } = useCart()

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-black/70 backdrop-blur-xl lg:hidden">
      <div className="container-pad py-2">
        <nav className="grid grid-cols-5 gap-2">
          <NavLink to="/" className={itemClass} end aria-label="Home">
            <Home className="h-5 w-5" />
            <span className="text-[11px]">Home</span>
          </NavLink>

          <NavLink to="/products" className={itemClass} aria-label="Products">
            <Package className="h-5 w-5" />
            <span className="text-[11px]">Products</span>
          </NavLink>

          <button
            type="button"
            onClick={toggleCart}
            className="relative flex flex-1 flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2 text-white/65 transition hover:bg-white/5 hover:text-white active:scale-[0.99]"
            aria-label="Cart"
          >
            <ShoppingBag className="h-5 w-5" />
            <span className="text-[11px]">Cart</span>
            {count > 0 && (
              <span className="absolute right-2 top-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-[11px] font-semibold text-black">
                {count > 99 ? '99+' : count}
              </span>
            )}
          </button>

          <NavLink to="/wishlist" className={itemClass} aria-label="Wishlist">
            <Heart className="h-5 w-5" />
            <span className="text-[11px]">Wishlist</span>
          </NavLink>

          <NavLink to="/profile" className={itemClass} aria-label="Profile">
            <User className="h-5 w-5" />
            <span className="text-[11px]">Profile</span>
          </NavLink>
        </nav>
      </div>
    </div>
  )
}

