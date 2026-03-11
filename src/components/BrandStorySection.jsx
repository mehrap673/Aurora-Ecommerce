import { motion } from 'framer-motion'

export default function BrandStorySection() {
  return (
    <section className="container-pad mt-10 sm:mt-14">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(59,130,246,0.10),rgba(168,85,247,0.08),rgba(255,255,255,0.02))] p-6 sm:p-8"
      >
        <div className="absolute inset-0 opacity-70">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
          <div className="absolute -right-20 -bottom-24 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl" />
        </div>

        <div className="relative grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <div className="text-xs tracking-[0.2em] text-white/55">PHILOSOPHY</div>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              Designed for the <span className="gradient-text">Future</span>.
            </h2>
            <p className="mt-4 max-w-xl text-sm text-white/65 sm:text-base">
              Aurora exists where precision meets calm. We strip away the noise, amplify what matters,
              and shape every pixel around the product—so the experience feels effortless, modern, and
              quietly luxurious.
            </p>
            <div className="mt-5 grid gap-2 text-sm text-white/70 sm:grid-cols-2">
              <div className="card p-4">
                <div className="text-sm font-semibold text-white/90">Minimal by intent</div>
                <div className="mt-1 text-xs text-white/60">Whitespace, hierarchy, and clarity.</div>
              </div>
              <div className="card p-4">
                <div className="text-sm font-semibold text-white/90">Motion with restraint</div>
                <div className="mt-1 text-xs text-white/60">Smooth transitions, never distracting.</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 -z-10 rounded-3xl bg-[radial-gradient(600px_circle_at_30%_20%,rgba(255,255,255,0.12),transparent_60%)]" />
            <div className="card overflow-hidden">
              <div className="relative">
                <div className="absolute inset-0 bg-[radial-gradient(800px_circle_at_30%_10%,rgba(59,130,246,0.22),transparent_55%),radial-gradient(800px_circle_at_80%_70%,rgba(168,85,247,0.18),transparent_60%)]" />
                <div className="relative p-6 sm:p-8">
                  <div className="text-xs tracking-[0.2em] text-white/55">AURORA STANDARD</div>
                  <div className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                    Product-first storytelling.
                  </div>
                  <div className="mt-3 text-sm text-white/65">
                    Studio-grade visuals, balanced layout, and touch-friendly controls — optimized for
                    mobile, elevated on desktop.
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-2">
                    {['Precision', 'Craft', 'Speed', 'Calm'].map((x) => (
                      <div
                        key={x}
                        className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white/80 backdrop-blur-xl"
                      >
                        {x}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

