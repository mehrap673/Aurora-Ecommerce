import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  function submit(e) {
    e.preventDefault()
    if (!email.trim()) return
    setDone(true)
    setTimeout(() => setDone(false), 2500)
    setEmail('')
  }

  return (
    <section className="container-pad mt-10 sm:mt-14">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.6 }}
        className="card overflow-hidden"
      >
        <div className="relative p-6 sm:p-8">
          <div className="absolute inset-0 opacity-60">
            <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
            <div className="absolute -right-16 -bottom-24 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl" />
          </div>

          <div className="relative grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <div className="text-xs tracking-[0.2em] text-white/55">NEWSLETTER</div>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                New drops. Minimal noise.
              </h3>
              <p className="mt-3 text-sm text-white/65 sm:text-base">
                Monthly releases, design notes, and early access invites. No spam.
              </p>
            </div>

            <form onSubmit={submit} className="grid gap-2">
              <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-black/40 px-4 py-3 backdrop-blur-xl">
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-white/40"
                  inputMode="email"
                />
                <button type="submit" className="btn-primary px-4 py-2">
                  Join <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <div className="text-xs text-white/50">
                {done ? (
                  <span className="text-white/85">You’re in. Welcome to Aurora.</span>
                ) : (
                  'By subscribing you agree to receive product updates.'
                )}
              </div>
            </form>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

