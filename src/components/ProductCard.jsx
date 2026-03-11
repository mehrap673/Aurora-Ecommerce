import { motion } from 'framer-motion'
import { Heart, ShoppingBag, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useUI } from '../context/UIContext.jsx'

function formatMoney(n) {
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(n)
}

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, wishlistById } = useCart()
  const { openQuickView } = useUI()

  const wished  = Boolean(wishlistById?.[product.id])
  const rating  = Math.max(0, Math.min(5, Number(product.rating) || 0))
  const rounded = Math.round(rating)

  return (
    <motion.article
      whileHover={{ y: -6, boxShadow: '0 26px 80px -20px rgba(0,0,0,0.55)' }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className="card group flex h-full flex-col overflow-hidden"
    >

      {/* ══════════════════════════════════════════════
          TOP — Image area
          All overlays are INSIDE the image boundary
      ══════════════════════════════════════════════ */}
      <div className="relative overflow-hidden">

        {/* Product image */}
        <Link to={`/products/${product.id}`} tabIndex={-1} className="block">
          <motion.img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </Link>

        {/* ── Wishlist button — top-right corner ── */}
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
          className={[
            'absolute right-3 top-3',
            'inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center',
            'rounded-full border border-white/10 backdrop-blur-xl',
            'transition-all duration-200 active:scale-95',
            wished
              ? 'bg-white text-black shadow-lg'
              : 'bg-black/35 text-white hover:bg-white/15',
          ].join(' ')}
        >
          <Heart className={['h-4 w-4 sm:h-5 sm:w-5', wished ? 'fill-black' : ''].join(' ')} />
        </button>

        {/* ── Bottom frosted bar — badge LEFT · rating RIGHT ──
             Sits at the BOTTOM EDGE of the image, fully inside it.
             Uses a gradient scrim so text is always legible.        */}
        <div className="
          absolute bottom-0 left-0 right-0
          flex items-end justify-between
          gap-2 px-3 py-2.5
          bg-gradient-to-t from-black/70 via-black/30 to-transparent
        ">
          {/* LEFT: "New" badge + "Premium Series" sub-label */}
          <div className="flex min-w-0 flex-col gap-0.5">
            {product.badge && (
              <span className="
                self-start
                rounded-full bg-white/15 border border-white/20
                px-2 py-0.5
                text-[5px] sm:text-xs text-md uppercase  text-white
                backdrop-blur-md leading-none
              ">
                {product.badge}
              </span>
            )}
            {product.series && (
              <span className="truncate text-[11px] sm:text-xs text-white/70 font-medium leading-none">
                {product.series}
              </span>
            )}
          </div>

          {/* RIGHT: Stars + numeric rating */}
          <div className="flex shrink-0 items-center gap-1">
            <div
              className="flex items-center gap-0.5"
              aria-label={`Rated ${rating.toFixed(1)} out of 5`}
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={[
                    'h-3 w-3 sm:h-3.5 sm:w-3.5',
                    i + 1 <= rounded
                      ? 'fill-amber-400 text-amber-400'
                      : 'fill-none text-white/25',
                  ].join(' ')}
                />
              ))}
            </div>
            <span className="tabular-nums text-[11px] sm:text-xs text-white/75 font-medium leading-none">
              {rating.toFixed(1)}
            </span>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════
          BOTTOM — All content (zero image overlap)
      ══════════════════════════════════════════════ */}
      <div className="flex flex-1 flex-col gap-3 p-3 sm:p-4">

        {/* Title + Price row */}
        <div className="flex items-start justify-between gap-3 min-w-0">
          <Link
            to={`/products/${product.id}`}
            className="min-w-0 flex-1 group/title"
          >
            <h3 className="
              truncate text-sm sm:text-base font-semibold leading-snug
              transition-colors group-hover/title:text-white/75
            ">
              {product.name}
            </h3>
          </Link>

          <span className="shrink-0 text-sm sm:text-base font-bold leading-snug">
            {formatMoney(product.price)}
          </span>
        </div>

        {/* Short description */}
        {product.short && (
          <p className="line-clamp-2 text-xs sm:text-sm leading-relaxed text-white/55">
            {product.short}
          </p>
        )}

        {/* CTA buttons — pinned to bottom */}
        <div className="mt-auto flex items-center gap-2 pt-1 sm:gap-1">
          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            className="btn-primary flex h-10 sm:h-8 sm:text-xs sm:px-2 w-full items-center justify-center gap-1 rounded-xl text-sm font-medium transition-all active:scale-[0.97]"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" />
            Add
          </button>
          <button
            type="button"
            onClick={() => openQuickView(product.id)}
            className="btn-ghost h-10 sm:h-8 shrink-0 text-center rounded-xl px-3 sm:px-3 text-sm sm:text-xs font-small transition-all active:scale-[0.97]"
          >
            Quick view
          </button>
        </div>
      </div>
    </motion.article>
  )
}