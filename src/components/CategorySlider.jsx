import { motion } from 'framer-motion'
import { categories } from '../data/products.js'
import { Link } from 'react-router-dom'

export default function CategorySlider() {
  return (
    <section className="container-pad mt-10 sm:mt-14">
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="text-xs tracking-[0.2em] text-white/55">CATEGORY SLIDER</div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            Browse by mood.
          </h2>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.6 }}
        className="mt-5 flex snap-x snap-mandatory gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <Link to="/products" className="chip snap-start whitespace-nowrap px-4 py-2 text-sm hover:bg-white/10">
          All
        </Link>
        {categories.map((c, idx) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.03 }}
            className="snap-start"
          >
            <Link
              to={`/products?cat=${encodeURIComponent(c.id)}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75 transition hover:bg-white/10 hover:text-white"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[linear-gradient(135deg,rgba(59,130,246,0.9),rgba(168,85,247,0.9))]" />
              {c.name}
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

