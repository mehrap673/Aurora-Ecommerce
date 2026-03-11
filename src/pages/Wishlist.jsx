import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import { useCart } from '../context/CartContext.jsx'

const page = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 10 },
}

export default function Wishlist() {
  const { wishlist } = useCart()

  return (
    <motion.section
      className="container-pad"
      variants={page}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.35 }}
    >
      <div>
        <div className="text-xs tracking-[0.2em] text-white/55">WISHLIST</div>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Saved for later.</h1>
        <p className="mt-3 text-sm text-white/60 sm:text-base">
          A curated list of what caught your eye.
        </p>
      </div>

      {wishlist.length === 0 ? (
        <div className="card mt-6 p-6">
          <div className="text-lg font-semibold">No saved products yet.</div>
          <div className="mt-2 text-sm text-white/60">
            Tap the heart on a product to keep it here.
          </div>
          <Link to="/products" className="btn-primary mt-4 w-fit">
            <Heart className="h-4 w-4" />
            Browse products
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {wishlist.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}

      <div className="h-10 sm:h-14" />
    </motion.section>
  )
}

