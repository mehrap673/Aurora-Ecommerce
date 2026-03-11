import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { products } from '../data/products.js'

function formatMoney(n) {
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(n)
}

export default function ProductComparison() {
  const a = products[0]
  const b = products[3]

  const rows = [
    { k: 'Price', a: formatMoney(a.price), b: formatMoney(b.price) },
    { k: 'Finish', a: a.badge ?? 'Premium', b: b.badge ?? 'Premium' },
    { k: 'Highlights', a: (a.highlights ?? []).slice(0, 2).join(' • '), b: (b.highlights ?? []).slice(0, 2).join(' • ') },
    { k: 'Rating', a: `${a.rating.toFixed(1)} / 5`, b: `${b.rating.toFixed(1)} / 5` },
  ]

  return (
    <section className="container-pad mt-10 sm:mt-14">
      <div>
        <div className="text-xs tracking-[0.2em] text-white/55">COMPARISON</div>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
          Compare. Decide. Commit.
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-white/60 sm:text-base">
          A quick, mobile-friendly comparison designed for fast decision-making.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.6 }}
        className="mt-5 card overflow-hidden"
      >
        <div className="grid gap-0 border-b border-white/10 sm:grid-cols-2">
          {[a, b].map((p) => (
            <div key={p.id} className="p-5">
              <div className="flex items-center gap-3">
                <img src={p.image} alt={p.name} className="h-14 w-14 rounded-2xl border border-white/10 object-cover" loading="lazy" />
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold">{p.name}</div>
                  <div className="text-xs text-white/55">{p.short}</div>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <Link to={`/products/${p.id}`} className="btn-ghost h-11 w-full">
                  Details
                </Link>
                <Link to="/products" className="btn-primary h-11 w-full">
                  Buy
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="p-5">
          <div className="grid gap-2">
            {rows.map((r) => (
              <div key={r.k} className="grid grid-cols-[120px_1fr] gap-3 rounded-3xl border border-white/10 bg-white/5 p-4 sm:grid-cols-[160px_1fr_1fr]">
                <div className="text-xs tracking-[0.18em] text-white/55">{r.k}</div>
                <div className="text-sm text-white/80 sm:col-span-1">
                  <span className="inline-flex items-center gap-2">
                    <Check className="h-4 w-4 text-white/60" />
                    {r.a}
                  </span>
                </div>
                <div className="hidden text-sm text-white/80 sm:block">
                  <span className="inline-flex items-center gap-2">
                    <Check className="h-4 w-4 text-white/60" />
                    {r.b}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 text-xs text-white/45">
            Tip: on mobile, open full details for deeper specs.
          </div>
        </div>
      </motion.div>
    </section>
  )
}
