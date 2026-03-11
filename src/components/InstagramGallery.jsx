import { motion } from 'framer-motion'
import { products } from '../data/products.js'

const tiles = [
  { id: 't1', title: 'Aurora X1', src: products[0].image },
  { id: 't2', title: 'Buds Pro', src: products[1].image },
  { id: 't3', title: 'Watch S', src: products[2].image },
  { id: 't4', title: 'AuroraBook Air', src: products[3].image },
  { id: 't5', title: 'Home Speaker', src: products[4].image },
  { id: 't6', title: 'Buds Mini', src: products[5].image },
]

export default function InstagramGallery() {
  return (
    <section className="container-pad mt-10 sm:mt-14">
      <div>
        <div className="text-xs tracking-[0.2em] text-white/55">GALLERY</div>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
          Lifestyle, reimagined.
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-white/60 sm:text-base">
          A premium grid inspired by editorial product photography—subtle overlays, smooth hover, and
          clean spacing.
        </p>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tiles.map((t, idx) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.55, delay: idx * 0.04 }}
            className="group relative overflow-hidden rounded-3xl border border-white/10"
          >
            <motion.img
              src={t.src}
              alt={t.title}
              className="h-56 w-full object-cover sm:h-64"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              loading="lazy"
            />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(0,0,0,0.70))] opacity-90" />
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-white">{t.title}</div>
                <div className="text-xs text-white/65">In the wild</div>
              </div>
              <div className="chip border-white/15 bg-white/5">View</div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

