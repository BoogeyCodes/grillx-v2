import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import { gsap, prefersReducedMotion } from '../lib/gsapSetup.js'
import { scrollToTarget } from '../lib/smooth.js'
import { categories, extras, extrasImg, orderItem, photoOf, priceLabel, showImg, totalDishes } from '../data/menu.js'
import Sizes from '../components/Sizes.jsx'
import { useItemModal } from '../context/ModalContext.jsx'

const BASE = import.meta.env.BASE_URL
const pad = (n) => String(n).padStart(2, '0')
// Every section, with the card's Extras as a plain list at the end.
const sections = [...categories, extras]

export default function FullMenu() {
  const root = useRef(null)
  const chips = useRef(null)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(categories[0].id)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return sections
    return sections
      .map((c) => ({ ...c, items: c.items.filter((i) => i.name.toLowerCase().includes(q) || c.name.toLowerCase().includes(q)) }))
      .filter((c) => c.items.length)
  }, [query])
  const hits = filtered.reduce((n, c) => n + c.items.length, 0)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.from('[data-title] > *', { yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.08 })
      gsap.from('[data-intro]', { opacity: 0, y: 20, duration: 0.8, delay: 0.3, ease: 'power3.out' })
    },
    { scope: root },
  )

  // Highlight the section currently in view.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id.replace('sec-', ''))),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    root.current.querySelectorAll('[data-sec]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [filtered])

  // Keep the active chip visible in the chip rail.
  useEffect(() => {
    const el = chips.current?.querySelector(`[data-chip="${active}"]`)
    if (!el) return
    const rail = chips.current
    const left = el.getBoundingClientRect().left - rail.getBoundingClientRect().left + rail.scrollLeft - 24
    rail.scrollTo({ left: Math.max(0, left), behavior: 'smooth' })
  }, [active])

  return (
    <div ref={root}>
      {/* Header */}
      <section className="relative overflow-hidden pb-10 pt-14 md:pb-16 md:pt-20">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(255,90,31,.22),transparent_65%)]" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-[max(18px,env(safe-area-inset-left))] md:grid-cols-[1.2fr_1fr] md:items-end">
          <div>
            <nav className="gx-kicker mb-5">
              <Link to="/" className="transition-colors hover:text-gx-gold">Home</Link><span className="text-gx-red">/</span><span className="text-gx-gold-light">Menu</span>
            </nav>
            <h1 data-title className="overflow-hidden font-elegant text-[clamp(4rem,12vw,9.5rem)] leading-[0.88] text-gx-cream">
              <span className="block">The</span>
              <span className="block italic text-gx-gold-light">menu.</span>
            </h1>
          </div>
          <div data-intro>
            <p className="max-w-[40ch] text-gx-muted">
              {totalDishes} dishes across {categories.length} sections, all made to order. Search for a craving or jump straight to a section.
            </p>
            <label className="mt-6 flex items-center gap-3 border-b border-white/15 pb-3 transition-colors focus-within:border-gx-gold">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gx-gold" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search: zinger, pizza, wings…"
                className="w-full bg-transparent font-elegant text-2xl text-gx-cream outline-none placeholder:text-gx-muted/60"
                aria-label="Search the menu"
              />
              {query && (
                <button type="button" onClick={() => setQuery('')} className="font-mono text-[0.6rem] uppercase tracking-[0.25em] text-gx-muted hover:text-gx-gold">Clear</button>
              )}
            </label>
            {query && <p className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.25em] text-gx-muted">{hits} {hits === 1 ? 'match' : 'matches'}</p>}
          </div>
        </div>
      </section>

      {/* Sticky section rail */}
      <div className="sticky top-[60px] z-30 border-y border-white/5 bg-gx-bg/95">
        <div ref={chips} className="no-scrollbar mx-auto flex max-w-6xl gap-2 overflow-x-auto px-[max(18px,env(safe-area-inset-left))] py-3">
          {filtered.map((c) => (
            <button
              key={c.id}
              data-chip={c.id}
              type="button"
              onClick={() => scrollToTarget(document.getElementById(`sec-${c.id}`), { offset: -130 })}
              className={`shrink-0 rounded-full px-4 py-2 font-mono text-[0.62rem] uppercase tracking-[0.2em] transition-colors ${
                active === c.id ? 'bg-gx-gold text-gx-bg' : 'text-gx-muted hover:text-gx-cream'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* Sections */}
      <div className="mx-auto max-w-6xl px-[max(18px,env(safe-area-inset-left))] pb-24">
        {filtered.length === 0 && (
          <div className="py-24 text-center">
            <p className="font-elegant text-4xl text-gx-cream">Nothing called “{query}” on the grill.</p>
            <button type="button" onClick={() => setQuery('')} className="gx-pill mt-6">Show everything</button>
          </div>
        )}
        {filtered.map((c) => (
          <MenuSection key={c.id} cat={c} n={sections.findIndex((x) => x.id === c.id) + 1} />
        ))}
      </div>
    </div>
  )
}

function MenuSection({ cat, n }) {
  const { open } = useItemModal()
  // Extras has no page of its own: no link, and one shared picture.
  const plain = cat.id === 'extras'
  const pic = plain ? extrasImg : showImg(cat.id)
  return (
    <section id={`sec-${cat.id}`} data-sec className="scroll-mt-32 border-b border-white/5 py-14 md:py-20">
      <div className="mb-8 flex items-end justify-between gap-6">
        <div>
          <div className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-gx-muted">{pad(n)} · {cat.items.length} {plain ? 'items' : 'dishes'}</div>
          <h2 className="mt-2 font-elegant text-[clamp(2.6rem,6vw,4.6rem)] leading-none text-gx-cream">{cat.name}</h2>
          {plain ? (
            <p className="mt-3 max-w-[36ch] text-sm text-gx-muted">Add one to any order. Most can also be ticked as an extra when you add a dish.</p>
          ) : (
            <Link to={`/category/${cat.id}`} className="gx-pill mt-5">Open section →</Link>
          )}
        </div>
        <img src={BASE + pic} alt={cat.name} loading="lazy" decoding="async" className="hidden h-36 w-48 object-contain sm:block" style={{ filter: 'drop-shadow(0 20px 20px rgba(0,0,0,.6))' }} />
      </div>

      <ul className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
        {cat.items.map((it) => {
          const photo = photoOf(it.name, cat.id)
          return (
            <li key={it.name}>
              <button
                type="button"
                onClick={() => open(orderItem(cat.id, it))}
                className="group flex w-full items-center gap-4 border-b border-white/5 py-4 text-left"
                aria-label={`Add ${it.name}, ${priceLabel(it)}`}
              >
                {!plain && (
                  <span className="h-14 w-14 flex-none overflow-hidden rounded-2xl bg-gx-panel ring-1 ring-white/10">
                    <img src={BASE + (photo || pic)} alt={photo ? it.name : ''} loading="lazy" decoding="async" className={`h-full w-full transition-transform duration-500 group-hover:scale-110 ${photo ? 'object-cover' : 'object-contain p-1.5'}`} />
                  </span>
                )}
                <span className="min-w-0 flex-1">
                  <span className="block font-elegant text-[1.35rem] leading-tight text-gx-cream transition-colors group-hover:text-gx-gold-light">{it.name}</span>
                  {it.desc && <span className="mt-1 block text-[0.72rem] leading-snug text-gx-muted">{it.desc}</span>}
                  <Sizes item={it} className="mt-0.5" />
                  {it.note && <span className="mt-0.5 block font-mono text-[0.6rem] uppercase tracking-[0.16em] text-gx-muted">{it.note}</span>}
                </span>
                <span className="hidden h-px w-10 flex-none border-b border-dotted border-white/15 lg:block" />
                <span className="flex-none whitespace-nowrap font-elegant text-xl text-gx-cream">{priceLabel(it)}</span>
                <span className="grid h-8 w-8 flex-none place-items-center rounded-full border border-gx-gold/40 text-gx-gold transition-colors group-hover:bg-gx-gold group-hover:text-gx-bg" aria-hidden="true">+</span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
