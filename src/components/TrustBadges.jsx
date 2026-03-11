import { motion } from 'framer-motion'
import { BadgeCheck, Lock, RefreshCcw, Truck } from 'lucide-react'

const items = [
  { icon: Truck, title: 'Fast delivery', text: 'Quick dispatch with clean tracking.' },
  { icon: RefreshCcw, title: 'Easy returns', text: '30-day returns, no friction.' },
  { icon: Lock, title: 'Secure checkout', text: 'Modern patterns and clarity.' },
  { icon: BadgeCheck, title: 'Premium support', text: 'Help that feels human.' },
]

export default function TrustBadges() {
  return (
    <section className="container-pad mt-10 sm:mt-14">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.6 }}
        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
        {items.map((it, idx) => {
          const Icon = it.icon
          return (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.04 }}
              className="card p-5"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                <Icon className="h-5 w-5 text-white/80" />
              </div>
              <div className="mt-4 text-sm font-semibold">{it.title}</div>
              <div className="mt-2 text-sm text-white/60">{it.text}</div>
            </motion.div>
          )
        })}
      </motion.div>
    </section>
  )
}

