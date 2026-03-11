import { motion } from 'framer-motion'
import { Search, SlidersHorizontal } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import { ProductCardSkeleton } from '../components/Skeletons.jsx'
import { categories, products } from '../data/products.js'

const page = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 10 },
}

function clamp(n, a, b) {
  const x = Number(n)
  if (Number.isNaN(x)) return a
  return Math.max(a, Math.min(b, x))
}

export default function Products() {
  const [params, setParams] = useSearchParams()
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), 380)
    return () => window.clearTimeout(t)
  }, [params.toString()])

  const q = params.get('q') ?? ''
  const cat = params.get('cat') ?? 'all'
  const sort = params.get('sort') ?? 'featured'
  const min = clamp(params.get('min') ?? 0, 0, 5000)
  const max = clamp(params.get('max') ?? 2000, 0, 5000)

  const filtered = useMemo(() => {
    let list = [...products]

    if (cat !== 'all') list = list.filter((p) => p.category === cat)
    if (q.trim()) {
      const s = q.trim().toLowerCase()
      list = list.filter((p) => `${p.name} ${p.short} ${p.description}`.toLowerCase().includes(s))
    }
    list = list.filter((p) => p.price >= min && p.price <= max)

    switch (sort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        list.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        list.sort((a, b) => b.rating - a.rating)
        break
      default:
        list.sort((a, b) => (b.rating + (b.reviews ?? 0) / 10000) - (a.rating + (a.reviews ?? 0) / 10000))
        break
    }
    return list
  }, [cat, max, min, q, sort])

  function update(next) {
    const p = new URLSearchParams(params)
    Object.entries(next).forEach(([k, v]) => {
      if (v === undefined || v === null || v === '' || v === 'all') p.delete(k)
      else p.set(k, String(v))
    })
    setParams(p, { replace: true })
  }

  return (
    <motion.div variants={page} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.35 }}>
      <section className="container-pad">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="text-xs tracking-[0.2em] text-white/55">PRODUCTS</div>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Premium essentials.
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-white/60 sm:text-base">
              Search, filter, and sort—then open a product for studio-grade presentation.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-3 lg:grid-cols-[1fr_auto_auto] lg:items-center">
          <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-xl">
            <Search className="h-4 w-4 text-white/60" />
            <input
              value={q}
              onChange={(e) => update({ q: e.target.value })}
              placeholder="Search products"
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-white/40"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 lg:flex">
            <button
              className="btn-ghost w-full px-4 py-3 lg:w-auto"
              onClick={() => setFiltersOpen((v) => !v)}
              type="button"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </button>
            <select
              value={sort}
              onChange={(e) => update({ sort: e.target.value })}
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80 outline-none transition hover:bg-white/7 lg:w-[220px]"
            >
              <option value="featured">Featured</option>
              <option value="rating">Top rated</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
          </div>
        </div>

        {filtersOpen && (
          <div className="card mt-3 p-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <div className="text-xs tracking-[0.2em] text-white/55">CATEGORY</div>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-1">
                  <button
                    onClick={() => update({ cat: 'all' })}
                    className={[
                      'rounded-2xl border px-3 py-2 text-left text-sm transition',
                      cat === 'all'
                        ? 'border-white/20 bg-white/10 text-white'
                        : 'border-white/10 bg-white/5 text-white/70 hover:bg-white/7 hover:text-white',
                    ].join(' ')}
                    type="button"
                  >
                    All
                  </button>
                  {categories.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => update({ cat: c.id })}
                      className={[
                        'rounded-2xl border px-3 py-2 text-left text-sm transition',
                        cat === c.id
                          ? 'border-white/20 bg-white/10 text-white'
                          : 'border-white/10 bg-white/5 text-white/70 hover:bg-white/7 hover:text-white',
                      ].join(' ')}
                      type="button"
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="sm:col-span-2">
                <div className="text-xs tracking-[0.2em] text-white/55">PRICE RANGE</div>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                    <div className="text-[11px] text-white/50">Min</div>
                    <input
                      value={min}
                      onChange={(e) => update({ min: clamp(e.target.value, 0, 5000) })}
                      className="mt-1 w-full bg-transparent text-sm text-white/80 outline-none"
                      inputMode="numeric"
                    />
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                    <div className="text-[11px] text-white/50">Max</div>
                    <input
                      value={max}
                      onChange={(e) => update({ max: clamp(e.target.value, 0, 5000) })}
                      className="mt-1 w-full bg-transparent text-sm text-white/80 outline-none"
                      inputMode="numeric"
                    />
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button className="btn-ghost px-4 py-2" type="button" onClick={() => update({ q: '', cat: 'all', sort: 'featured', min: 0, max: 2000 })}>
                    Reset
                  </button>
                  <div className="text-xs text-white/50">
                    Showing <span className="text-white/80">{filtered.length}</span> items
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <ProductCardSkeleton key={i} />)
            : filtered.map((p, idx) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.3) }}
                >
                  <ProductCard product={p} />
                </motion.div>
              ))}
        </div>

        <div className="h-10 sm:h-14" />
      </section>
    </motion.div>
  )
}

