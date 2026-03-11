import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useMemo, useRef } from 'react'
import { products } from '../data/products.js'
import ProductCard from './ProductCard.jsx'

export default function FeaturedProducts() {
  const scrollerRef = useRef(null)
  const featured = useMemo(() => products.slice(0, 5), [])

  function scrollBy(delta) {
    const el = scrollerRef.current
    if (!el) return
    el.scrollBy({ left: delta, behavior: 'smooth' })
  }

  return (
    <section className="container-pad mt-10 sm:mt-14">
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="text-xs tracking-[0.2em] text-white/55">FEATURED</div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            Built to be noticed.
          </h2>
        </div>

        <div className="hidden items-center gap-2 sm:flex">
          <button
            onClick={() => scrollBy(-520)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 hover:bg-white/10"
            aria-label="Scroll left"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => scrollBy(520)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 hover:bg-white/10"
            aria-label="Scroll right"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.6 }}
        ref={scrollerRef}
        className="mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {featured.map((p) => (
          <div
            key={p.id}
            className="w-[86%] flex-none snap-start sm:w-[380px]"
          >
            <ProductCard product={p} />
          </div>
        ))}
      </motion.div>
    </section>
  )
}

