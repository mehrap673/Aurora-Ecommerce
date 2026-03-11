import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

export default function RouteLoader() {
  const location = useLocation()
  const [show, setShow] = useState(false)

  useEffect(() => {
    let t1 = window.setTimeout(() => setShow(true), 40)
    let t2 = window.setTimeout(() => setShow(false), 520)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [location.pathname])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="pointer-events-none fixed left-0 right-0 top-0 z-[60]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="h-0.5 bg-white/10">
            <motion.div
              className="h-0.5 w-1/3 bg-[linear-gradient(90deg,rgba(59,130,246,0.0),rgba(59,130,246,0.9),rgba(168,85,247,0.9),rgba(168,85,247,0.0))]"
              initial={{ x: '-40%' }}
              animate={{ x: '240%' }}
              transition={{ duration: 0.55, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

