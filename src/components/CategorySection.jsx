import { motion } from 'framer-motion'
import { Headphones, Laptop, Smartphone, Sparkle, Watch } from 'lucide-react'
import { Link } from 'react-router-dom'
import { categories } from '../data/products.js'

const iconById = {
  phones: Smartphone,
  audio: Headphones,
  wearables: Watch,
  laptops: Laptop,
  home: Sparkle,
}

export default function CategorySection() {
  return (
    <section className="container-pad mt-10 sm:mt-14">
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="text-xs tracking-[0.2em] text-white/55">CATEGORIES</div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            Browse the lineup.
          </h2>
        </div>
        <Link to="/products" className="btn-ghost hidden px-4 py-2 sm:inline-flex">
          View all
        </Link>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {categories.map((c, idx) => {
          const Icon = iconById[c.id] ?? Sparkle
          return (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.55, delay: idx * 0.04 }}
              className="card p-4"
            >
              <Link to={`/products?cat=${encodeURIComponent(c.id)}`} className="block">
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                    <Icon className="h-5 w-5 text-white/80" />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold">{c.name}</div>
                    <div className="text-xs text-white/55">Curated picks</div>
                  </div>
                </div>
              </Link>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

