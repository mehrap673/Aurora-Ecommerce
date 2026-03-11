import { motion } from 'framer-motion'
import { User } from 'lucide-react'

const page = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 10 },
}

export default function Profile() {
  return (
    <motion.section
      className="container-pad"
      variants={page}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.35 }}
    >
      <div className="card p-6">
        <div className="flex items-center gap-3">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
            <User className="h-6 w-6 text-white/80" />
          </div>
          <div>
            <div className="text-xs tracking-[0.2em] text-white/55">PROFILE</div>
            <div className="mt-1 text-lg font-semibold">Premium account area</div>
          </div>
        </div>
        <div className="mt-3 text-sm text-white/60">
          Placeholder page for a future auth/profile experience.
        </div>
      </div>
      <div className="h-24 lg:h-14" />
    </motion.section>
  )
}

