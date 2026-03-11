import { motion } from 'framer-motion'

function Shimmer({ className = '' }) {
  return (
    <div className={['relative overflow-hidden rounded-3xl bg-white/5', className].join(' ')}>
      <motion.div
        className="absolute inset-0 -translate-x-full bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.10),transparent)]"
        animate={{ x: ['-100%', '140%'] }}
        transition={{ duration: 1.25, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}

export function ProductCardSkeleton() {
  return (
    <div className="card overflow-hidden">
      <Shimmer className="h-52 w-full sm:h-56" />
      <div className="p-4 space-y-3">
        <Shimmer className="h-4 w-2/3 rounded-2xl" />
        <Shimmer className="h-4 w-full rounded-2xl" />
        <div className="grid grid-cols-3 gap-2 pt-1">
          <Shimmer className="h-10 rounded-full" />
          <Shimmer className="h-10 rounded-full" />
          <Shimmer className="h-10 rounded-full" />
        </div>
      </div>
    </div>
  )
}

export function DetailsSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="card overflow-hidden">
        <Shimmer className="h-[340px] w-full sm:h-[480px] rounded-none" />
        <div className="flex gap-2 border-t border-white/10 p-3">
          <Shimmer className="h-16 w-24 rounded-2xl" />
          <Shimmer className="h-16 w-24 rounded-2xl" />
          <Shimmer className="h-16 w-24 rounded-2xl" />
        </div>
      </div>
      <div className="space-y-3">
        <Shimmer className="h-4 w-20 rounded-2xl" />
        <Shimmer className="h-10 w-2/3 rounded-2xl" />
        <Shimmer className="h-4 w-full rounded-2xl" />
        <Shimmer className="h-4 w-5/6 rounded-2xl" />
        <div className="card p-5 space-y-3">
          <Shimmer className="h-5 w-32 rounded-2xl" />
          <Shimmer className="h-11 w-full rounded-full" />
          <Shimmer className="h-11 w-full rounded-full" />
        </div>
      </div>
    </div>
  )
}

