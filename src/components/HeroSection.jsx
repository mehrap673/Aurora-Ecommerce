import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { products } from '../data/products.js'
import { useCart } from '../context/CartContext.jsx'

export default function HeroSection() {
  const hero = products[0]
  const { addToCart } = useCart()

  return (
    <section className="container-pad">
      <div className="card overflow-hidden">
        <div className="relative p-5 sm:p-8">
          <div className="absolute inset-0 opacity-70">
            <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
            <div className="absolute -right-16 -top-8 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl" />
            <div className="absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          </div>

          <div className="relative grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="chip w-fit"
              >
                <Sparkles className="h-4 w-4 text-white/70" />
                New season • precision-crafted
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: 'easeOut', delay: 0.05 }}
                className="mt-5 text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl"
              >
                The future feels <span className="gradient-text">quietly premium</span>.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
                className="mt-4 max-w-xl text-pretty text-base text-white/65 sm:text-lg"
              >
                Discover studio-grade devices with minimal design, fluid motion, and a product-first
                experience—crafted mobile-first and built to scale.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
                className="mt-6 grid grid-cols-1 gap-2 sm:flex sm:flex-wrap"
              >
                <Link to="/products" className="btn-primary">
                  Explore collection <ArrowRight className="h-4 w-4" />
                </Link>
                <button className="btn-ghost" onClick={() => addToCart(hero, 1)} type="button">
                  Add {hero.name} to cart
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.25 }}
                className="mt-6 flex flex-wrap gap-2"
              >
                {['Free delivery', '30-day returns', 'Secure payments', 'Fast support'].map((x) => (
                  <span key={x} className="chip">
                    {x}
                  </span>
                ))}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
              className="relative"
            >
              <div className="absolute inset-0 -z-10 rounded-3xl bg-[linear-gradient(135deg,rgba(59,130,246,0.25),rgba(168,85,247,0.2),rgba(255,255,255,0.08))] blur-2xl" />
              <div className="overflow-hidden rounded-3xl border border-white/10">
                <img src={hero.image} alt={hero.name} className="h-[340px] w-full object-cover sm:h-[420px]" />
              </div>
              <div className="mt-3 flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold">{hero.name}</div>
                  <div className="text-xs text-white/60">{hero.short}</div>
                </div>
                <Link to={`/products/${hero.id}`} className="btn-ghost px-4 py-2">
                  View
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

