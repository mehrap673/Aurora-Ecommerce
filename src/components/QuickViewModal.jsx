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
          {/* ── Backdrop ─────────────────────────────── */}
          <motion.div
            className="fixed inset-0 z-[70] bg-black/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeQuickView}
          />

          {/* ── Positioner — centres on desktop, sheet on mobile ── */}
          <motion.div
            className="
              fixed inset-x-0 bottom-0 z-[80]
              flex items-end justify-center
              p-3 sm:inset-0 sm:items-center sm:p-4
            "
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            role="dialog"
            aria-modal="true"
            aria-label="Quick view"
          >
            {/*
              Panel shell:
              - max-h-[90dvh]  → never taller than 90% of real viewport height
              - flex flex-col  → lets header stay fixed, body scroll
              - overflow-hidden on shell clips rounded corners
            */}
            <div className="
              flex w-full max-w-3xl flex-col
              max-h-[90dvh]
              overflow-hidden
              rounded-t-[2rem] sm:rounded-[2rem]
              border border-white/10
              bg-black/80 backdrop-blur-xl
            ">

              {/* ── Header — never scrolls away ─────── */}
              <div className="
                flex flex-shrink-0 items-center justify-between
                border-b border-white/10
                px-4 py-3 sm:px-5 sm:py-4
              ">
                <span className="text-xs tracking-[0.2em] text-white/55 select-none">
                  QUICK VIEW
                </span>
                <button
                  type="button"
                  onClick={closeQuickView}
                  aria-label="Close quick view"
                  className="
                    inline-flex h-10 w-10 items-center justify-center
                    rounded-full border border-white/10 bg-white/5
                    text-white/90 hover:bg-white/10
                    transition-colors active:scale-95
                  "
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* ── Scrollable body ─────────────────── */}
              <div className="overflow-y-auto overscroll-contain">
                <div className="
                  grid gap-4 p-4
                  sm:gap-5 sm:p-6
                  lg:grid-cols-[1.05fr_0.95fr]
                ">

                  {/* LEFT — Product image */}
                  <div className="overflow-hidden rounded-2xl border border-white/10">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="aspect-[4/3] w-full object-cover"
                      loading="lazy"
                    />
                  </div>

                  {/* RIGHT — Product details */}
                  <div className="flex flex-col gap-4">

                    {/* Category + Name + Short desc */}
                    <div>
                      <p className="text-xs tracking-[0.2em] text-white/55 uppercase">
                        {product.category}
                      </p>
                      <h2 className="mt-1.5 text-xl sm:text-2xl font-semibold tracking-tight text-white">
                        {product.name}
                      </h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-white/65">
                        {product.short}
                      </p>
                    </div>

                    {/* Chips — rating, price, badge */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="chip">
                        <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
                        {Number(product.rating).toFixed(1)}
                      </span>
                      <span className="chip">{formatMoney(product.price)}</span>
                      {product.badge && (
                        <span className="chip">{product.badge}</span>
                      )}
                    </div>

                    {/* Primary CTA buttons */}
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        className="btn-primary h-11 w-full"
                        onClick={() => addToCart(product, 1)}
                      >
                        <ShoppingBag className="h-4 w-4 shrink-0" />
                        Add to cart
                      </button>
                      <button
                        type="button"
                        className="btn-ghost h-11 w-full"
                        onClick={() => toggleWishlist(product)}
                      >
                        <Heart
                          className={[
                            'h-4 w-4 shrink-0',
                            wishlistById?.[product.id] ? 'fill-white' : '',
                          ].join(' ')}
                        />
                        {wishlistById?.[product.id] ? 'Saved' : 'Save'}
                      </button>
                    </div>

                    {/* Highlights */}
                    {product.highlights?.length > 0 && (
                      <div className="grid gap-2">
                        {product.highlights.slice(0, 4).map((h) => (
                          <div
                            key={h}
                            className="
                              rounded-2xl border border-white/10 bg-white/5
                              px-4 py-3 text-sm text-white/80
                            "
                          >
                            {h}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Secondary nav buttons */}
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                      <Link
                        to={`/products/${product.id}`}
                        className="btn-ghost h-11 w-full sm:w-auto text-center"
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

                    {/* Hint */}
                    <p className="text-xs text-white/35 sm:hidden">
                      Tap outside to close.
                    </p>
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