import { motion } from 'framer-motion'
import { Bolt, Clock, ShoppingBag } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useCart } from '../context/CartContext.jsx'
import { products } from '../data/products.js'

function pad2(n) {
  return String(n).padStart(2, '0')
}

export default function FlashSaleSection() {
  const saleEndsAt = useMemo(() => Date.now() + 1000 * 60 * 60 * 5 + 1000 * 60 * 17, [])
  const [now, setNow] = useState(Date.now())
  const { addToCart } = useCart()

  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(t)
  }, [])

  const ms = Math.max(0, saleEndsAt - now)
  const hours = Math.floor(ms / (1000 * 60 * 60))
  const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((ms % (1000 * 60)) / 1000)

  const picks = products.slice(0, 4).map((p, i) => ({
    ...p,
    salePrice: Math.round(p.price * (i % 2 === 0 ? 0.82 : 0.88)),
  }))

  return (
    <section className="container-pad mt-10 sm:mt-14">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.06),rgba(59,130,246,0.12),rgba(168,85,247,0.10))] p-6 sm:p-8"
      >
        <div className="absolute inset-0 opacity-70">
          <div className="absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-fuchsia-500/18 blur-3xl" />
        </div>

        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="chip w-fit">
              <Bolt className="h-4 w-4 text-white/70" />
              Flash Sale
            </div>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Limited window. <span className="gradient-text">Premium pricing</span>.
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-white/65 sm:text-base">
              A short drop of curated essentials. When the timer ends, the moment ends.
            </p>
          </div>

          <div className="card p-4">
            <div className="flex items-center gap-2 text-xs tracking-[0.2em] text-white/55">
              <Clock className="h-4 w-4 text-white/60" />
              ENDS IN
            </div>
            <div className="mt-2 flex items-center gap-2 text-lg font-semibold tabular-nums">
              <span className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
                {pad2(hours)}
              </span>
              <span className="text-white/35">:</span>
              <span className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
                {pad2(minutes)}
              </span>
              <span className="text-white/35">:</span>
              <span className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
                {pad2(seconds)}
              </span>
            </div>
          </div>
        </div>

        <div className="relative mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-4">
          {picks.map((p) => (
            <motion.div
              key={p.id}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="card w-[86%] flex-none snap-start overflow-hidden lg:w-auto"
            >
              <div className="relative">
                <img src={p.image} alt={p.name} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                <div className="absolute left-3 top-3 chip">-{Math.round(100 - (p.salePrice / p.price) * 100)}%</div>
              </div>
              <div className="p-4">
                <div className="truncate text-sm font-semibold">{p.name}</div>
                <div className="mt-1 flex items-baseline gap-2">
                  <div className="text-sm font-semibold text-white/90">${p.salePrice}</div>
                  <div className="text-xs text-white/45 line-through">${p.price}</div>
                </div>
                <button
                  type="button"
                  className="btn-primary mt-3 h-11 w-full"
                  onClick={() => addToCart(p, 1)}
                >
                  <ShoppingBag className="h-4 w-4" />
                  Add
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

