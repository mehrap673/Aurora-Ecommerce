import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, Trash2, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

function formatMoney(n) {
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(n)
}

export default function CartDrawer() {
  const { isOpen, closeCart, items, subtotal, removeFromCart, setQty } = useCart()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />

          <motion.aside
            className="fixed inset-y-0 right-0 z-50 w-[92%] max-w-md border-l border-white/10 bg-black/80 backdrop-blur-xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            role="dialog"
            aria-modal="true"
            aria-label="Cart drawer"
          >
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between border-b border-white/10 p-4">
                <div>
                  <div className="text-sm font-semibold tracking-[0.16em] text-white/90">CART</div>
                  <div className="text-xs text-white/60">{items.length} items</div>
                </div>
                <button
                  onClick={closeCart}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/90 hover:bg-white/10"
                  aria-label="Close cart"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-auto p-4">
                {items.length === 0 ? (
                  <div className="card p-6">
                    <div className="text-lg font-semibold">Your cart is empty.</div>
                    <div className="mt-2 text-sm text-white/60">
                      Add something extraordinary — we’ll keep it here.
                    </div>
                    <Link to="/products" onClick={closeCart} className="btn-primary mt-4 w-full">
                      Browse products
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {items.map(({ product, qty }) => (
                      <div key={product.id} className="card p-3">
                        <div className="flex gap-3">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-20 w-20 rounded-2xl border border-white/10 object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <div className="truncate text-sm font-semibold">{product.name}</div>
                                <div className="mt-1 text-xs text-white/60">{product.short}</div>
                              </div>
                              <button
                                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 hover:bg-white/10"
                                onClick={() => removeFromCart(product.id)}
                                aria-label={`Remove ${product.name}`}
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>

                            <div className="mt-3 flex items-center justify-between">
                              <div className="text-sm font-semibold text-white/90">
                                {formatMoney(product.price)}
                              </div>
                              <div className="flex items-center gap-2">
                                <button
                                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 hover:bg-white/10"
                                  onClick={() => setQty(product.id, qty - 1)}
                                  aria-label="Decrease quantity"
                                >
                                  <Minus className="h-4 w-4" />
                                </button>
                                <div className="w-10 text-center text-sm text-white/80">{qty}</div>
                                <button
                                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 hover:bg-white/10"
                                  onClick={() => setQty(product.id, qty + 1)}
                                  aria-label="Increase quantity"
                                >
                                  <Plus className="h-4 w-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="border-t border-white/10 p-4">
                <div className="flex items-center justify-between text-sm">
                  <div className="text-white/70">Subtotal</div>
                  <div className="font-semibold">{formatMoney(subtotal)}</div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <Link to="/cart" onClick={closeCart} className="btn-ghost w-full">
                    View cart
                  </Link>
                  <button className="btn-primary w-full" type="button">
                    Checkout
                  </button>
                </div>
                <div className="mt-2 text-xs text-white/45">
                  Frontend demo — checkout is not connected.
                </div>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

