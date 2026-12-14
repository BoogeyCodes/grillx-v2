import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { brand, categories } from '../data/menu.js'
import { useScrollLock } from '../lib/smooth.js'

const BASE = import.meta.env.BASE_URL

/** The official GRILLX by AW logo (dark-theme version: "By AW" in cream).
 *  Upscaled and re-cut from the owner's file; the browser picks the size it needs. */
const LOGO = (w) => `${BASE}images/brand/grillx-logo-dark-${w}.webp`
export function Wordmark({ className = 'h-10 md:h-12', sizes = '(min-width: 768px) 178px, 148px' }) {
  return (
    <img
      src={LOGO(960)}
      srcSet={`${LOGO(480)} 480w, ${LOGO(960)} 960w, ${LOGO(1600)} 1600w`}
      sizes={sizes}
      alt="GRILLX by AW"
      width="1600"
      height="432"
      className={`block w-auto ${className}`}
      decoding="async"
    />
  )
}

const linkCls = ({ isActive }) =>
  `relative py-2 font-mono text-[0.66rem] uppercase tracking-[0.25em] transition-colors ${isActive ? 'text-gx-gold' : 'text-gx-cream/80 hover:text-gx-cream'}`

export default function Navbar() {
  const [open, setOpen] = useState(false) // mobile overlay
  const [cats, setCats] = useState(false) // desktop sections dropdown
  const { pathname } = useLocation()
  const dropRef = useRef(null)
  const [atTop, setAtTop] = useState(true)
  useEffect(() => {
    const on = () => setAtTop(window.scrollY < 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const clear = pathname === '/' && atTop && !open

  useEffect(() => { setOpen(false); setCats(false) }, [pathname])
  useScrollLock(open)
  useEffect(() => {
    const onClick = (e) => { if (dropRef.current && !dropRef.current.contains(e.target)) setCats(false) }
    const onKey = (e) => { if (e.key === 'Escape') { setCats(false); setOpen(false) } }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('mousedown', onClick); document.removeEventListener('keydown', onKey) }
  }, [])

  return (
    <header className={`sticky top-0 z-40 h-[60px] border-b transition-colors duration-500 ${clear ? 'border-transparent bg-transparent' : 'border-white/5 bg-gx-bg/90'}`}>
      <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between gap-4 px-[max(18px,4vw)]">
        <Link to="/" aria-label="Grill X home"><Wordmark /></Link>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Main">
          <NavLink to="/" end className={linkCls}>Home</NavLink>
          <NavLink to="/menu" className={linkCls}>Menu</NavLink>
          <div className="relative" ref={dropRef}>
            <button type="button" onClick={() => setCats((v) => !v)} aria-expanded={cats} className={linkCls({ isActive: pathname.startsWith('/category') })}>
              Sections <span aria-hidden="true" className={`inline-block transition-transform ${cats ? 'rotate-180' : ''}`}>▾</span>
            </button>
            {cats && (
              <div className="absolute left-1/2 top-full mt-4 w-[420px] -translate-x-1/2 animate-fade-in rounded-[22px] border border-white/10 bg-[#100c0a] p-3 shadow-2xl shadow-black/70">
                <div className="grid grid-cols-2 gap-1">
                  {categories.map((c, i) => (
                    <Link key={c.id} to={`/category/${c.id}`} className="group flex items-baseline gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-white/5">
                      <span className="font-mono text-[0.58rem] text-gx-muted">{String(i + 1).padStart(2, '0')}</span>
                      <span className="font-elegant text-xl text-gx-cream transition-colors group-hover:text-gx-gold-light">{c.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          <NavLink to="/visit" className={linkCls}>Visit</NavLink>
        </nav>

        <div className="flex items-center gap-2">
          <a href={`tel:${brand.phoneRaw}`} className="hidden items-center gap-2 rounded-full bg-gx-red px-4 py-2 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-white transition-colors hover:bg-gx-red-deep sm:inline-flex">
            Order · {brand.phone}
          </a>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-gx-cream md:hidden"
          >
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 h-px w-4 bg-current transition-transform duration-300 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 top-1.5 h-px w-4 bg-current transition-opacity ${open ? 'opacity-0' : ''}`} />
              <span className={`absolute left-0 h-px w-4 bg-current transition-transform duration-300 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile overlay */}
      {open && (
        <div data-lenis-prevent className="fixed inset-x-0 bottom-0 top-[60px] z-40 animate-fade-in overflow-y-auto overscroll-contain bg-[#0a0807] px-6 pb-10 pt-6 md:hidden">
          <nav className="flex flex-col" aria-label="Mobile">
            {[['/', 'Home'], ['/menu', 'Full menu'], ['/visit', 'Visit us']].map(([to, label]) => (
              <Link key={to} to={to} className="border-b border-white/5 py-3 font-elegant text-5xl text-gx-cream">{label}</Link>
            ))}
          </nav>
          <div className="mt-8 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-gx-muted">Sections</div>
          <div className="mt-3 grid grid-cols-2 gap-x-4">
            {categories.map((c) => (
              <Link key={c.id} to={`/category/${c.id}`} className="border-b border-white/5 py-2.5 font-elegant text-2xl text-gx-cream/90">{c.name}</Link>
            ))}
          </div>
          <a href={`tel:${brand.phoneRaw}`} className="gx-btn mt-8 w-full">Call · {brand.phone}</a>
        </div>
      )}
    </header>
  )
}
