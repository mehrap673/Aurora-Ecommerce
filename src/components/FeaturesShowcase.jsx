import { motion } from 'framer-motion'
import { Brain, Cpu, Gem, Layers, Sparkles, Zap } from 'lucide-react'

const features = [
  {
    icon: Gem,
    title: 'Premium materials',
    text: 'Refined finishes, soft edges, and durable surfaces built to last.',
  },
  {
    icon: Zap,
    title: 'Lightning fast performance',
    text: 'Instant interactions across browsing, checkout, and product views.',
  },
  {
    icon: Layers,
    title: 'Long battery life',
    text: 'Optimized experiences that feel smooth without feeling heavy.',
  },
  {
    icon: Brain,
    title: 'AI powered features',
    text: 'Smart discovery and recommendations that respect your time.',
  },
  {
    icon: Cpu,
    title: 'Cinematic rendering',
    text: 'High-end visuals designed to make products the hero.',
  },
  {
    icon: Sparkles,
    title: 'Smart ecosystem',
    text: 'A cohesive experience across devices, from cart to delivery.',
  },
]

export default function FeaturesShowcase() {
  return (
    <section className="container-pad mt-10 sm:mt-14">
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="text-xs tracking-[0.2em] text-white/55">FEATURES</div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            Crafted for clarity.
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-white/60 sm:text-base">
            Premium details that elevate the experience—subtle by design, powerful in practice.
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, idx) => {
          const Icon = f.icon
          return (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.55, delay: idx * 0.04 }}
              whileHover={{ y: -6 }}
              className="card p-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                  <Icon className="h-5 w-5 text-white/80" />
                </div>
                <div className="h-10 w-10 rounded-2xl bg-[linear-gradient(135deg,rgba(59,130,246,0.32),rgba(168,85,247,0.22))] border border-white/10" />
              </div>
              <div className="mt-4 text-base font-semibold">{f.title}</div>
              <div className="mt-2 text-sm text-white/60">{f.text}</div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

