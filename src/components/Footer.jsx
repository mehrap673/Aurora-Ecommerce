import {
  CreditCard,
  Github,
  Headset,
  Instagram,
  LifeBuoy,
  Mail,
  ShieldCheck,
  Sparkles,
  Twitter,
  Wallet,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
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
    <footer className="mt-12 border-t border-white/10">
      <div className="container-pad py-10">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-[linear-gradient(135deg,rgba(59,130,246,0.9),rgba(168,85,247,0.9))]" />
              <div>
                <div className="text-sm font-semibold tracking-[0.18em] text-white/90">AURORA</div>
                <div className="text-xs text-white/55">premium commerce frontend</div>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm text-white/60">
              A mobile-first e-commerce experience inspired by flagship product pages—clean layout,
              premium motion, and product-first storytelling.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="chip">
                <ShieldCheck className="h-4 w-4 text-white/70" /> Secure UI patterns
              </span>
              <span className="chip">
                <Sparkles className="h-4 w-4 text-white/70" /> Smooth micro‑interactions
              </span>
            </div>

            <div className="mt-6 card p-5">
              <div className="flex items-center gap-2 text-xs tracking-[0.2em] text-white/55">
                <Mail className="h-4 w-4 text-white/60" />
                NEWSLETTER
              </div>
              <div className="mt-2 text-sm text-white/70">
                Product drops and design notes. No spam.
              </div>
              <form
                onSubmit={submit}
                className="mt-4 flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2"
              >
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-white/40"
                  inputMode="email"
                />
                <button type="submit" className="btn-primary px-4 py-2">
                  Join
                </button>
              </form>
              <div className="mt-2 text-xs text-white/50">
                {done ? <span className="text-white/85">You’re subscribed.</span> : 'Unsubscribe anytime.'}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
            <div>
              <div className="text-xs tracking-[0.2em] text-white/55">SHOP</div>
              <div className="mt-3 grid gap-2 text-sm text-white/70">
                <Link to="/products" className="hover:text-white">
                  Products
                </Link>
                <Link to="/wishlist" className="hover:text-white">
                  Wishlist
                </Link>
                <Link to="/cart" className="hover:text-white">
                  Cart
                </Link>
              </div>
            </div>

            <div>
              <div className="text-xs tracking-[0.2em] text-white/55">COMPANY</div>
              <div className="mt-3 grid gap-2 text-sm text-white/70">
                <a className="hover:text-white" href="#design">
                  Design
                </a>
                <a className="hover:text-white" href="#motion">
                  Motion
                </a>
                <a className="hover:text-white" href="#support">
                  Support
                </a>
              </div>
            </div>

            <div>
              <div className="text-xs tracking-[0.2em] text-white/55">HELP</div>
              <div className="mt-3 grid gap-2 text-sm text-white/70">
                <a className="inline-flex items-center gap-2 hover:text-white" href="#help">
                  <LifeBuoy className="h-4 w-4 text-white/60" /> Help center
                </a>
                <a className="inline-flex items-center gap-2 hover:text-white" href="#support">
                  <Headset className="h-4 w-4 text-white/60" /> Contact support
                </a>
              </div>

              <div className="text-xs tracking-[0.2em] text-white/55 mt-6">SOCIAL</div>
              <div className="mt-3 flex gap-2">
                <a
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 hover:bg-white/10"
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 hover:bg-white/10"
                  href="https://twitter.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Twitter"
                >
                  <Twitter className="h-5 w-5" />
                </a>
                <a
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 hover:bg-white/10"
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6">
          <div className="flex flex-col gap-2 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
            <div>© {new Date().getFullYear()} Aurora. Frontend demo.</div>
            <div>Built with React, Tailwind, Framer Motion, Router, Context.</div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-white/50">
              <Wallet className="h-4 w-4 text-white/55" />
              Accepted payments
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {[
                { icon: CreditCard, label: 'Visa' },
                { icon: CreditCard, label: 'Mastercard' },
                { icon: Wallet, label: 'Apple Pay' },
                { icon: Wallet, label: 'GPay' },
              ].map((p) => {
                const Icon = p.icon
                return (
                  <span
                    key={p.label}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/70"
                  >
                    <Icon className="h-4 w-4 text-white/60" />
                    {p.label}
                  </span>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

