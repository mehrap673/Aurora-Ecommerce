import { AnimatePresence, motion } from 'framer-motion'
import { Heart, ShoppingBag, Star, X } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useUI } from '../context/UIContext.jsx'
import { productById } from '../data/products.js'

function formatMoney(n) {
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(n)
}

export default function QuickViewModal() {
  const { quickViewId, closeQuickView } = useUI()
  const product = quickViewId ? productById[quickViewId] : null
  const { addToCart, toggleWishlist, wishlistById } = useCart()
  const navigate = useNavigate()

  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.div
            className="fixed inset-0 z-[70] bg-black/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeQuickView}
          />

          <motion.div
            className="fixed inset-0 z-[80] flex items-end justify-center p-4 sm:items-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            role="dialog"
            aria-modal="true"
            aria-label="Quick view"
          >
            <div className="w-full max-w-3xl overflow-hidden rounded-[2rem] border border-white/10 bg-black/75 backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/10 p-4">
                <div className="text-xs tracking-[0.2em] text-white/55">QUICK VIEW</div>
                <button
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/90 hover:bg-white/10"
                  onClick={closeQuickView}
                  aria-label="Close quick view"
                  type="button"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="overflow-hidden rounded-3xl border border-white/10">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="aspect-[4/3] w-full object-cover"
                    loading="lazy"
                  />
                </div>

                <div className="flex flex-col">
                  <div className="text-xs tracking-[0.2em] text-white/55">{product.category}</div>
                  <div className="mt-2 text-2xl font-semibold tracking-tight">{product.name}</div>
                  <div className="mt-2 text-sm text-white/65">{product.short}</div>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="chip">
                      <Star className="h-4 w-4 text-white/70" />
                      {product.rating.toFixed(1)}
                    </span>
                    <span className="chip">{formatMoney(product.price)}</span>
                    {product.badge && <span className="chip">{product.badge}</span>}
                  </div>

                  <div className="mt-5 grid gap-2 sm:grid-cols-2">
                    <button
                      className="btn-primary h-11 w-full"
                      type="button"
                      onClick={() => addToCart(product, 1)}
                    >
                      <ShoppingBag className="h-4 w-4" />
                      Add to cart
                    </button>
                    <button
                      className="btn-ghost h-11 w-full"
                      type="button"
                      onClick={() => toggleWishlist(product)}
                    >
                      <Heart
                        className={[
                          'h-4 w-4',
                          wishlistById?.[product.id] ? 'fill-white' : '',
                        ].join(' ')}
                      />
                      {wishlistById?.[product.id] ? 'Saved' : 'Save'}
                    </button>
                  </div>

                  <div className="mt-4 grid gap-2">
                    {product.highlights?.slice(0, 4).map((h) => (
                      <div key={h} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80">
                        {h}
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center">
                    <Link
                      to={`/products/${product.id}`}
                      className="btn-ghost h-11 w-full sm:w-auto"
                      onClick={closeQuickView}
                    >
                      Full details
                    </Link>
                    <button
                      type="button"
                      className="btn-ghost h-11 w-full sm:w-auto"
                      onClick={() => {
                        closeQuickView()
                        navigate('/products')
                      }}
                    >
                      Browse more
                    </button>
                  </div>

                  <div className="mt-auto pt-4 text-xs text-white/45">
                    Tap outside to close.
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

