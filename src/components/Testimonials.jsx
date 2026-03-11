import { motion } from 'framer-motion'

const quotes = [
  {
    name: 'Mina K.',
    role: 'Product Designer',
    text: 'The motion, spacing, and typography feel like a flagship launch page—minimal, confident, and fast.',
  },
  {
    name: 'Arjun S.',
    role: 'Creative Director',
    text: 'Every card feels like a premium object. The glass surfaces and gradients are subtle—but intentional.',
  },
  {
    name: 'Sofia L.',
    role: 'Mobile Engineer',
    text: 'Mobile-first done right: touch-friendly, thumb-reachable CTAs, and a drawer that feels native.',
  },
]

export default function Testimonials() {
  return (
    <section className="container-pad mt-10 sm:mt-14">
      <div>
        <div className="text-xs tracking-[0.2em] text-white/55">TESTIMONIALS</div>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
          Designed to feel expensive.
        </h2>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {quotes.map((q, idx) => (
          <motion.div
            key={q.name}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.55, delay: idx * 0.05 }}
            className="card p-5"
          >
            <div className="text-sm text-white/75">“{q.text}”</div>
            <div className="mt-4 flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold">{q.name}</div>
                <div className="text-xs text-white/55">{q.role}</div>
              </div>
              <div className="h-10 w-10 rounded-2xl bg-[linear-gradient(135deg,rgba(59,130,246,0.45),rgba(168,85,247,0.35))] border border-white/10" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

