import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const reviews = [
  {
    name: 'Nora P.',
    rating: 5,
    text: 'Feels like a flagship launch page. Everything is calm, polished, and fast.',
  },
  {
    name: 'David R.',
    rating: 5,
    text: 'The cart drawer and micro-interactions are excellent on mobile—thumb-perfect.',
  },
  {
    name: 'Aisha M.',
    rating: 4,
    text: 'Minimal, premium, and product-first. The layout scales beautifully to desktop.',
  },
  {
    name: 'Kenji S.',
    rating: 5,
    text: 'The typography and spacing are on point. Subtle gradients, no clutter.',
  },
  {
    name: 'Lena V.',
    rating: 5,
    text: 'Smooth transitions everywhere. It feels expensive without being loud.',
  },
]

function Avatar({ name }) {
  const initial = name?.trim()?.[0]?.toUpperCase() ?? 'A'
  return (
    <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-[linear-gradient(135deg,rgba(59,130,246,0.35),rgba(168,85,247,0.22))] text-sm font-semibold">
      {initial}
    </div>
  )
}

export default function SocialProofSection() {
  return (
    <section className="container-pad mt-10 sm:mt-14">
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="text-xs tracking-[0.2em] text-white/55">SOCIAL PROOF</div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            Rated by people who notice details.
          </h2>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.6 }}
        className="mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-3"
      >
        {reviews.map((r) => (
          <motion.div
            key={r.name}
            whileHover={{ y: -6 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="card w-[86%] flex-none snap-start p-5 lg:w-auto"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar name={r.name} />
                <div>
                  <div className="text-sm font-semibold">{r.name}</div>
                  <div className="mt-1 flex items-center gap-1 text-xs text-white/60">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={[
                          'h-3.5 w-3.5',
                          i < r.rating ? 'text-white/85 fill-white/70' : 'text-white/20',
                        ].join(' ')}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <div className="chip">{r.rating}.0</div>
            </div>

            <div className="mt-4 text-sm text-white/75">“{r.text}”</div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

