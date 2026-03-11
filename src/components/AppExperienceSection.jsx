import { motion } from 'framer-motion'
import { Lock, Sparkles, Zap } from 'lucide-react'

const bullets = [
  { icon: Zap, title: 'Fast checkout', text: 'Minimal steps. Maximum confidence.' },
  { icon: Sparkles, title: 'Personalized recommendations', text: 'Discover what fits your style.' },
  { icon: Lock, title: 'Secure payments', text: 'Modern patterns with clear UX.' },
  { icon: Zap, title: 'Lightning fast browsing', text: 'Smooth filters, instant details.' },
]

export default function AppExperienceSection() {
  return (
    <section className="container-pad mt-10 sm:mt-14">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="card overflow-hidden"
      >
        <div className="relative p-6 sm:p-8">
          <div className="absolute inset-0 opacity-70">
            <div className="absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-blue-500/18 blur-3xl" />
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-fuchsia-500/16 blur-3xl" />
          </div>

          <div className="relative grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="order-2 lg:order-1">
              <div className="text-xs tracking-[0.2em] text-white/55">APP EXPERIENCE</div>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
                A shopping flow that feels like a product.
              </h2>
              <p className="mt-3 max-w-xl text-sm text-white/65 sm:text-base">
                Built mobile-first with thumb-reachable controls, smooth drawers, and premium motion
                that stays out of your way.
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {bullets.map((b) => {
                  const Icon = b.icon
                  return (
                    <div key={b.title} className="rounded-3xl border border-white/10 bg-black/30 p-4 backdrop-blur-xl">
                      <div className="flex items-center gap-3">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                          <Icon className="h-5 w-5 text-white/80" />
                        </div>
                        <div className="text-sm font-semibold">{b.title}</div>
                      </div>
                      <div className="mt-2 text-xs text-white/60">{b.text}</div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10% 0px' }}
                transition={{ duration: 0.7, ease: 'easeOut', delay: 0.05 }}
                className="mx-auto w-full max-w-sm"
              >
                <div className="relative rounded-[2.2rem] border border-white/15 bg-black/60 p-3 shadow-[0_30px_80px_-60px_rgba(168,85,247,0.75)] backdrop-blur-xl">
                  <div className="absolute -inset-10 -z-10 rounded-[2.8rem] bg-[radial-gradient(500px_circle_at_30%_20%,rgba(59,130,246,0.28),transparent_60%),radial-gradient(500px_circle_at_80%_70%,rgba(168,85,247,0.22),transparent_60%)] blur-2xl" />

                  <div className="rounded-[1.8rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))] p-4">
                    <div className="flex items-center justify-between">
                      <div className="text-xs tracking-[0.18em] text-white/60">AURORA</div>
                      <div className="h-2 w-14 rounded-full bg-white/10" />
                    </div>

                    <div className="mt-4 space-y-3">
                      <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                        <div className="text-sm font-semibold">Recommended</div>
                        <div className="mt-2 grid grid-cols-2 gap-2">
                          <div className="h-20 rounded-2xl bg-[linear-gradient(135deg,rgba(59,130,246,0.35),rgba(168,85,247,0.20))] border border-white/10" />
                          <div className="h-20 rounded-2xl bg-[linear-gradient(135deg,rgba(168,85,247,0.28),rgba(59,130,246,0.18))] border border-white/10" />
                        </div>
                      </div>

                      <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                        <div className="flex items-center justify-between">
                          <div className="text-sm font-semibold">Cart</div>
                          <div className="chip">2 items</div>
                        </div>
                        <div className="mt-3 space-y-2">
                          <div className="h-11 rounded-2xl bg-black/30 border border-white/10" />
                          <div className="h-11 rounded-2xl bg-black/30 border border-white/10" />
                        </div>
                        <div className="mt-3 h-11 rounded-full bg-white text-black flex items-center justify-center text-sm font-semibold">
                          Checkout
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

