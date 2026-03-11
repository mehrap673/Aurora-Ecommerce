import { motion } from 'framer-motion'
import { Clock, Globe, PackageCheck, Shield } from 'lucide-react'

const items = [
  { icon: PackageCheck, title: 'Premium packaging', text: 'Arrives like a flagship unboxing—minimal and secure.' },
  { icon: Clock, title: 'Same-day dispatch', text: 'Orders placed early ship fast. Delivery updates stay clear.' },
  { icon: Shield, title: 'Protected checkout', text: 'Secure flows designed to feel calm and confident.' },
  { icon: Globe, title: 'Worldwide support', text: 'Service that travels with you—wherever you are.' },
]

export default function DeliveryHighlights() {
  return (
    <section className="container-pad mt-10 sm:mt-14">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.6 }}
        className="card overflow-hidden"
      >
        <div className="p-6 sm:p-8">
          <div className="text-xs tracking-[0.2em] text-white/55">SERVICE</div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            Delivery & support, refined.
          </h2>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((it) => {
              const Icon = it.icon
              return (
                <div key={it.title} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-black/30">
                    <Icon className="h-5 w-5 text-white/80" />
                  </div>
                  <div className="mt-4 text-sm font-semibold">{it.title}</div>
                  <div className="mt-2 text-sm text-white/60">{it.text}</div>
                </div>
              )
            })}
          </div>
        </div>
      </motion.div>
    </section>
  )
}

