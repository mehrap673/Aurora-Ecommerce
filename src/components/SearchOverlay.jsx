import { AnimatePresence, motion } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUI } from '../context/UIContext.jsx'
import { products } from '../data/products.js'

export default function SearchOverlay() {
  const { searchOpen, closeSearch } = useUI()
  const [q, setQ] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    if (searchOpen) setQ('')
  }, [searchOpen])

  const suggestions = useMemo(() => {
    const s = q.trim().toLowerCase()
    if (!s) return products.slice(0, 5)
    return products
      .filter((p) => `${p.name} ${p.short}`.toLowerCase().includes(s))
      .slice(0, 6)
  }, [q])

  function submit(e) {
    e.preventDefault()
    navigate(`/products?q=${encodeURIComponent(q.trim())}`)
    closeSearch()
  }

  return (
    <AnimatePresence>
      {searchOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[70] bg-black/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSearch}
          />

          <motion.div
            className="fixed inset-0 z-[80] p-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            role="dialog"
            aria-modal="true"
            aria-label="Search"
          >
            <div className="mx-auto w-full max-w-2xl overflow-hidden rounded-[2rem] border border-white/10 bg-black/75 backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/10 p-4">
                <div className="text-xs tracking-[0.2em] text-white/55">SEARCH</div>
                <button
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/90 hover:bg-white/10"
                  onClick={closeSearch}
                  aria-label="Close search"
                  type="button"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={submit} className="p-4">
                <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <Search className="h-4 w-4 text-white/60" />
                  <input
                    autoFocus
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Search products"
                    className="flex-1 bg-transparent text-sm outline-none placeholder:text-white/40"
                  />
                  <button type="submit" className="btn-primary px-4 py-2">
                    Go
                  </button>
                </div>

                <div className="mt-4 grid gap-2">
                  {suggestions.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        navigate(`/products/${p.id}`)
                        closeSearch()
                      }}
                      className="flex items-center gap-3 rounded-3xl border border-white/10 bg-white/5 p-3 text-left transition hover:bg-white/7"
                    >
                      <img
                        src={p.image}
                        alt=""
                        className="h-12 w-12 rounded-2xl border border-white/10 object-cover"
                        loading="lazy"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-semibold text-white/90">{p.name}</div>
                        <div className="truncate text-xs text-white/55">{p.short}</div>
                      </div>
                      <div className="chip">View</div>
                    </button>
                  ))}
                </div>

                <div className="mt-3 text-xs text-white/45">
                  Tip: press <span className="text-white/70">Go</span> to search all products.
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

