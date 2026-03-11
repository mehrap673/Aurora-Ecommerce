import { motion } from 'framer-motion'
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

const page = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 10 },
}

function formatMoney(n) {
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(n)
}

export default function Cart() {
  const { items, subtotal, removeFromCart, setQty, clearCart } = useCart()
  const shipping = items.length ? 0 : 0
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  return (
    <motion.section
      className="container-pad"
      variants={page}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.35 }}
    >
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="text-xs tracking-[0.2em] text-white/55">CART</div>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Your selection.</h1>
          <p className="mt-3 text-sm text-white/60 sm:text-base">
            Adjust quantities, remove items, and preview your order summary.
          </p>
        </div>
        {items.length > 0 && (
          <button onClick={clearCart} className="btn-ghost hidden px-4 py-2 sm:inline-flex" type="button">
            Clear
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="card mt-6 p-6">
          <div className="text-lg font-semibold">Your cart is empty.</div>
          <div className="mt-2 text-sm text-white/60">Browse the collection and add what you love.</div>
          <Link to="/products" className="btn-primary mt-4 w-fit">
            <ShoppingBag className="h-4 w-4" />
            Shop products
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <div className="space-y-3">
            {items.map(({ product, qty }) => (
              <div key={product.id} className="card p-4">
                <div className="flex gap-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-24 w-24 rounded-3xl border border-white/10 object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <Link to={`/products/${product.id}`} className="block">
                          <div className="truncate text-base font-semibold">{product.name}</div>
                          <div className="mt-1 text-sm text-white/60">{product.short}</div>
                        </Link>
                      </div>
                      <button
                        onClick={() => removeFromCart(product.id)}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 hover:bg-white/10"
                        aria-label={`Remove ${product.name}`}
                        type="button"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="text-sm font-semibold">{formatMoney(product.price)}</div>
                      <div className="flex items-center gap-2">
                        <button
                          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 hover:bg-white/10"
                          onClick={() => setQty(product.id, qty - 1)}
                          aria-label="Decrease quantity"
                          type="button"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <div className="w-12 text-center text-sm text-white/85">{qty}</div>
                        <button
                          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 hover:bg-white/10"
                          onClick={() => setQty(product.id, qty + 1)}
                          aria-label="Increase quantity"
                          type="button"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="text-sm text-white/70">
                        Line: <span className="font-semibold text-white/90">{formatMoney(product.price * qty)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:sticky lg:top-24">
            <div className="card p-5">
              <div className="text-xs tracking-[0.2em] text-white/55">ORDER SUMMARY</div>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <div className="text-white/70">Subtotal</div>
                  <div className="font-semibold">{formatMoney(subtotal)}</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-white/70">Shipping</div>
                  <div className="font-semibold">{shipping === 0 ? 'Free' : formatMoney(shipping)}</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-white/70">Estimated tax</div>
                  <div className="font-semibold">{formatMoney(tax)}</div>
                </div>
                <div className="mt-2 border-t border-white/10 pt-3 flex items-center justify-between">
                  <div className="text-white/70">Total</div>
                  <div className="text-lg font-semibold">{formatMoney(total)}</div>
                </div>
              </div>

              <button className="btn-primary mt-4 w-full" type="button">
                Checkout
              </button>
              <Link to="/products" className="btn-ghost mt-2 w-full">
                Continue shopping
              </Link>
              <div className="mt-3 text-xs text-white/45">Frontend demo — payments are not connected.</div>
            </div>
          </div>
        </div>
      )}

      <div className="h-10 sm:h-14" />
    </motion.section>
  )
}

