import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { products } from '../data/products.js'

export default function ProductHighlightSection() {
  const product = products[0]
  const { addToCart } = useCart()

  return (
    <section className="container-pad mt-10 sm:mt-14">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="card overflow-hidden"
      >
        <div className="relative">
          <div className="absolute inset-0">
            <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-500/18 blur-3xl" />
            <div className="absolute -right-16 -bottom-24 h-72 w-72 rounded-full bg-fuchsia-500/16 blur-3xl" />
          </div>

          <div className="relative grid gap-6 p-5 sm:p-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="order-2 lg:order-1">
              <div className="text-xs tracking-[0.2em] text-white/55">CINEMATIC HIGHLIGHT</div>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                A flagship feel. <span className="gradient-text">Everyday speed</span>.
              </h2>
              <p className="mt-4 max-w-xl text-sm text-white/65 sm:text-base">
                Meet {product.name}: precision materials, quiet power, and a display designed to look
                infinite in your hand.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-2 sm:flex sm:flex-wrap">
                <button className="btn-primary" onClick={() => addToCart(product, 1)} type="button">
                  Buy now
                </button>
                <Link to={`/products/${product.id}`} className="btn-ghost">
                  Learn more <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <motion.div
              className="order-1 lg:order-2"
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <div className="relative overflow-hidden rounded-3xl border border-white/10">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[520px]"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(700px_circle_at_30%_25%,rgba(255,255,255,0.12),transparent_55%)]" />
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

