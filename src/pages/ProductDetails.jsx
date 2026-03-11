import { AnimatePresence, motion } from 'framer-motion'
import { Check, Heart, Minus, Plus, ShieldCheck, Sparkles, Star, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import { DetailsSkeleton } from '../components/Skeletons.jsx'
import { useCart } from '../context/CartContext.jsx'
import { productById, products } from '../data/products.js'

const page = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 10 },
}

function formatMoney(n) {
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(n)
}

export default function ProductDetails() {
  const { id } = useParams()
  const product = productById[id]
  const { addToCart, toggleWishlist, wishlistById } = useCart()

  const [active, setActive] = useState(0)
  const [qty, setQty] = useState(1)
  const [zoomOpen, setZoomOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [addedToast, setAddedToast] = useState(false)

  useEffect(() => {
    setLoading(true)
    setActive(0)
    setQty(1)
    const t = window.setTimeout(() => setLoading(false), 360)
    return () => window.clearTimeout(t)
  }, [id])

  const wished = Boolean(product && wishlistById?.[product.id])
  const related = useMemo(() => {
    if (!product) return []
    return products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)
  }, [product])

  const specs = useMemo(() => {
    if (!product) return []
    const base = [
      { k: 'Category', v: product.category },
      { k: 'Finish', v: product.badge ?? 'Premium' },
      { k: 'Colors', v: (product.colors ?? []).slice(0, 3).join(' • ') || 'Curated' },
      { k: 'Highlights', v: (product.highlights ?? []).slice(0, 2).join(' • ') || '—' },
    ]
    return base
  }, [product])

  const customerReviews = useMemo(() => {
    if (!product) return []
    return [
      { name: 'Elena', rating: 5, text: 'Finish and responsiveness feel flagship. The details are exceptional.' },
      { name: 'Marcus', rating: 5, text: 'Fast, clean, and premium. The gallery and motion are perfectly restrained.' },
      { name: 'Priya', rating: 4, text: 'Beautiful on mobile. Checkout flow is smooth and the UI feels expensive.' },
    ]
  }, [product])

  if (!product) {
    return (
      <motion.section
        className="container-pad"
        variants={page}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ duration: 0.35 }}
      >
        <div className="card p-6">
          <div className="text-lg font-semibold">Product not found.</div>
          <div className="mt-2 text-sm text-white/60">Try browsing the full collection.</div>
          <Link to="/products" className="btn-primary mt-4 w-fit">
            Back to products
          </Link>
        </div>
      </motion.section>
    )
  }

  const gallery = product.gallery?.length ? product.gallery : [product.image]
  const hero = gallery[Math.min(active, gallery.length - 1)]

  return (
    <motion.div variants={page} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.35 }}>
      <section className="container-pad">
        {loading ? (
          <DetailsSkeleton />
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <div className="card overflow-hidden">
              <button
                className="relative block w-full"
                onClick={() => setZoomOpen(true)}
                type="button"
                aria-label="Open image zoom"
              >
                <motion.img
                  key={hero}
                  src={hero}
                  alt={product.name}
                  className="h-[340px] w-full object-cover sm:h-[480px]"
                  initial={{ opacity: 0.6, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(600px_circle_at_30%_20%,rgba(255,255,255,0.10),transparent_55%)]" />
                <div className="absolute bottom-3 left-3 chip">Tap to zoom</div>
              </button>

              <div className="flex gap-2 overflow-x-auto border-t border-white/10 p-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {gallery.map((src, i) => (
                  <button
                    key={src}
                    onClick={() => setActive(i)}
                    className={[
                      'relative h-16 w-24 flex-none overflow-hidden rounded-2xl border transition',
                      i === active ? 'border-white/30' : 'border-white/10 hover:border-white/20',
                    ].join(' ')}
                    type="button"
                    aria-label={`View image ${i + 1}`}
                  >
                    <img src={src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {product.features?.slice(0, 3)?.map((f) => (
                <div key={f.title} className="card p-4">
                  <div className="text-sm font-semibold">{f.title}</div>
                  <div className="mt-2 text-xs text-white/60">{f.text}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:sticky lg:top-24">
            <div className="text-xs tracking-[0.2em] text-white/55">{product.category}</div>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{product.name}</h1>
            <p className="mt-3 text-sm text-white/65 sm:text-base">{product.description}</p>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="chip">
                <Star className="h-4 w-4 text-white/70" />
                {product.rating.toFixed(1)} • {product.reviews.toLocaleString()} reviews
              </span>
              <span className="chip">
                <ShieldCheck className="h-4 w-4 text-white/70" />
                30‑day returns
              </span>
              <span className="chip">
                <Sparkles className="h-4 w-4 text-white/70" />
                Premium finish
              </span>
            </div>

            <div className="mt-6 card p-5">
              <div className="flex items-center justify-between">
                <div className="text-xs tracking-[0.2em] text-white/55">PRICE</div>
                <div className="text-lg font-semibold">{formatMoney(product.price)}</div>
              </div>

              <div className="mt-4">
                <div className="text-xs tracking-[0.2em] text-white/55">QUANTITY</div>
                <div className="mt-2 flex items-center gap-2">
                  <button
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 hover:bg-white/10"
                    onClick={() => setQty((v) => Math.max(1, v - 1))}
                    aria-label="Decrease quantity"
                    type="button"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <div className="w-12 text-center text-sm text-white/85">{qty}</div>
                  <button
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 hover:bg-white/10"
                    onClick={() => setQty((v) => Math.min(99, v + 1))}
                    aria-label="Increase quantity"
                    type="button"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <button
                  className="btn-primary w-full"
                  type="button"
                  onClick={() => {
                    addToCart(product, qty)
                    setAddedToast(true)
                    window.setTimeout(() => setAddedToast(false), 1400)
                  }}
                >
                  Add to cart
                </button>
                <button
                  className={['btn-ghost w-full', wished ? 'border-white/25' : ''].join(' ')}
                  type="button"
                  onClick={() => toggleWishlist(product)}
                >
                  <Heart className={['h-4 w-4', wished ? 'fill-white' : ''].join(' ')} />
                  {wished ? 'Saved' : 'Save'}
                </button>
              </div>

              <div className="mt-3 text-xs text-white/50">
                Includes: charging cable, premium packaging, and onboarding guide.
              </div>
            </div>

            <div className="mt-4">
              <div className="text-xs tracking-[0.2em] text-white/55">HIGHLIGHTS</div>
              <div className="mt-2 grid gap-2">
                {product.highlights?.map((h) => (
                  <div key={h} className="card px-4 py-3 text-sm text-white/80">
                    {h}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <div className="text-xs tracking-[0.2em] text-white/55">SPECS</div>
              <div className="mt-2 card p-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  {specs.map((s) => (
                    <div key={s.k} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                      <div className="text-[11px] tracking-[0.18em] text-white/55">{s.k}</div>
                      <div className="mt-1 text-sm text-white/85">{s.v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {!loading && related.length > 0 && (
          <div className="mt-10 sm:mt-14">
            <div className="flex items-end justify-between gap-4">
              <div>
                <div className="text-xs tracking-[0.2em] text-white/55">RELATED</div>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                  Complements your choice.
                </h2>
              </div>
              <Link to="/products" className="btn-ghost hidden px-4 py-2 sm:inline-flex">
                Shop all
              </Link>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

        <div className="h-10 sm:h-14" />
      </section>

      {!loading && (
        <section className="container-pad mt-10 sm:mt-14">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="text-xs tracking-[0.2em] text-white/55">REVIEWS</div>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                Customer impressions.
              </h2>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {customerReviews.map((r) => (
              <motion.div
                key={r.name}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="card p-5"
              >
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold">{r.name}</div>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={[
                          'h-4 w-4',
                          i < r.rating ? 'text-white/80 fill-white/60' : 'text-white/25',
                        ].join(' ')}
                      />
                    ))}
                  </div>
                </div>
                <div className="mt-3 text-sm text-white/70">“{r.text}”</div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      <AnimatePresence>
        {zoomOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-black/80"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setZoomOpen(false)}
            />
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.22 }}
            >
              <div className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-black/80 backdrop-blur-xl">
                <button
                  className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/90 hover:bg-white/10"
                  onClick={() => setZoomOpen(false)}
                  aria-label="Close zoom"
                  type="button"
                >
                  <X className="h-5 w-5" />
                </button>

                <motion.img
                  src={hero}
                  alt={product.name}
                  className="max-h-[78vh] w-full object-contain"
                  initial={{ scale: 1.06 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  draggable={false}
                />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {addedToast && (
          <motion.div
            className="fixed bottom-24 left-0 right-0 z-[90] flex justify-center px-4 lg:bottom-6"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/75 px-4 py-3 text-sm text-white/85 backdrop-blur-xl">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-black">
                <Check className="h-4 w-4" />
              </span>
              Added to cart
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

