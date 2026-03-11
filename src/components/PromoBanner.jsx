import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function PromoBanner() {
  return (
    <section className="container-pad mt-10 sm:mt-14">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(59,130,246,0.18),rgba(168,85,247,0.14),rgba(255,255,255,0.03))] p-6 sm:p-8"
      >
        <motion.div
          aria-hidden="true"
          className="absolute -right-16 -top-12 h-56 w-56 rounded-full bg-blue-500/22 blur-3xl"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          aria-hidden="true"
          className="absolute -left-20 -bottom-16 h-56 w-56 rounded-full bg-fuchsia-500/20 blur-3xl"
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="relative grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <div className="chip w-fit">
              <Sparkles className="h-4 w-4 text-white/70" />
              Limited-time offer
            </div>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Summer Sale — <span className="gradient-text">Up to 40% Off</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-white/65 sm:text-base">
              A curated drop of premium essentials with seasonal pricing. Smooth. Minimal. Built to
              last.
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row lg:flex-col lg:items-end">
            <Link to="/products" className="btn-primary w-full sm:w-auto">
              Shop the sale <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/products?sort=price-asc" className="btn-ghost w-full sm:w-auto">
              Explore deals
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

