import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProductCard from './ProductCard.jsx'

export default function SectionProductRail({ label, title, subtitle, products, href = '/products' }) {
  return (
    <section className="container-pad mt-10 sm:mt-14">
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="text-xs tracking-[0.2em] text-white/55">{label}</div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
          {subtitle && <p className="mt-3 max-w-2xl text-sm text-white/60 sm:text-base">{subtitle}</p>}
        </div>
        <Link to={href} className="btn-ghost hidden px-4 py-2 sm:inline-flex">
          View all <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.6 }}
        className="mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-4"
      >
        {products.map((p) => (
          <div key={p.id} className="w-[86%] flex-none snap-start lg:w-auto">
            <ProductCard product={p} />
          </div>
        ))}
      </motion.div>
    </section>
  )
}

