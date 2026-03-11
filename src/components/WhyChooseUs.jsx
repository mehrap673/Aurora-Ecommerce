import { motion } from 'framer-motion'
import { BadgeCheck, ShieldCheck, Sparkles, Truck } from 'lucide-react'

const items = [
  { icon: Truck, title: 'Fast delivery', text: 'Quick dispatch, clean tracking, zero confusion.' },
  { icon: ShieldCheck, title: '30‑day returns', text: 'Try it in real life. Return it if it’s not right.' },
  { icon: BadgeCheck, title: 'Premium warranty', text: 'Built to last with confident support.' },
  { icon: Sparkles, title: 'Curated quality', text: 'Products selected for finish, feel, and performance.' },
]

export default function WhyChooseUs() {
  return (
    <section className="container-pad mt-10 sm:mt-14">
      <div>
        <div className="text-xs tracking-[0.2em] text-white/55">WHY AURORA</div>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
          The premium details, made practical.
        </h2>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it, idx) => {
          const Icon = it.icon
          return (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.55, delay: idx * 0.04 }}
              whileHover={{ y: -6 }}
              className="card p-5"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                <Icon className="h-5 w-5 text-white/80" />
              </div>
              <div className="mt-4 text-base font-semibold">{it.title}</div>
              <div className="mt-2 text-sm text-white/60">{it.text}</div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

