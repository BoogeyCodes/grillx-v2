import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import { gsap, prefersReducedMotion } from '../lib/gsapSetup.js'
import { tableMenu, totalDishes, sectionsWord, orderItem, priceLabel } from '../data/menu.js'
import { useItemModal } from '../context/ModalContext.jsx'

const BASE = import.meta.env.BASE_URL

/** Editorial menu rows; on desktop the dish photo trails the cursor while you
 *  hover a dish name. On touch screens each row shows a small thumbnail instead. */
export default function TableMenu() {
  const root = useRef(null)
  const float = useRef(null)
  const [hover, setHover] = useState(-1)
  const { open } = useItemModal()
  const pos = useRef({ x: null, y: null })

  const { contextSafe } = useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.from('[data-row]', {
        opacity: 0, y: 30, stagger: 0.06, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: '[data-rows]', start: 'top 80%' },
      })
    },
    { scope: root },
  )

  const onMove = contextSafe((e) => {
    const el = float.current
    if (!el) return
    const r = root.current.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    if (pos.current.x === null) gsap.set(el, { x, y })
    pos.current = { x, y }
    gsap.to(el, { x, y, duration: 0.6, ease: 'power3.out' })
  })

  return (
    <section ref={root} onMouseMove={onMove} onMouseLeave={() => setHover(-1)} className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-[max(18px,env(safe-area-inset-left))]">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.35em] text-gx-muted">
              <span className="h-px w-10 bg-gx-gold/60" /> On the menu
            </div>
            <h2 className="font-elegant text-[clamp(2.8rem,6.5vw,5.8rem)] leading-[0.92] text-gx-cream">
              Made for the
              <br />
              <em className="text-gx-gold-light">whole</em> table.
            </h2>
          </div>
          <p className="max-w-[34ch] text-gx-muted md:text-right">
            A few crowd favourites to start with. The full line-up runs to {totalDishes} dishes across {sectionsWord} sections.
          </p>
        </div>

        <ul data-rows className="mt-12 border-t border-white/10" onMouseLeave={() => setHover(-1)}>
          {tableMenu.map((d, i) => (
            <li
              key={d.name}
              data-row
              className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-white/10 py-5 transition-colors md:grid-cols-[3rem_1.2fr_1fr_auto_auto] md:gap-6 md:py-6"
            >
              <span className="hidden font-mono text-xs text-gx-muted md:block">{String(i + 1).padStart(2, '0')}</span>
              <img src={BASE + d.img} alt={d.name} loading="lazy" className="h-14 w-14 rounded-xl object-cover md:hidden" />
              <div className="min-w-0">
                <h3
                  onMouseEnter={() => setHover(i)}
                  onMouseLeave={() => setHover(-1)}
                  className={`inline-block cursor-default font-elegant text-2xl leading-tight transition-colors duration-300 md:text-[2.1rem] ${hover === i ? 'italic text-gx-gold-light' : 'text-gx-cream'}`}>{d.name}</h3>
                <p className="mt-0.5 truncate text-sm text-gx-muted md:hidden">{d.note}</p>
              </div>
              <p className="hidden text-sm text-gx-muted md:block">{d.note}</p>
              <span className="hidden whitespace-nowrap font-elegant text-2xl text-gx-cream md:block">{priceLabel(d.item)}</span>
              <button
                type="button"
                onClick={() => open(orderItem(d.cat, d.item))}
                className="flex items-center gap-2 rounded-full border border-gx-gold/40 px-3.5 py-2 font-mono text-[0.6rem] uppercase tracking-[0.22em] text-gx-cream transition hover:border-gx-gold hover:bg-gx-gold hover:text-gx-bg"
                aria-label={`Add ${d.name}, ${priceLabel(d.item)}`}
              >
                <span className="whitespace-nowrap normal-case tracking-[0.12em] md:hidden">{priceLabel(d.item)}</span>
                <span className="hidden md:inline">Add</span> +
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link to="/menu" className="gx-btn"><span className="gx-sheen" />See the full menu →</Link>
        </div>
      </div>

      {/* cursor-trailing photo (desktop). Hidden photos are made invisible, not just
          transparent, so no ring, shadow or half-loaded edge can trail the cursor. */}
      <div
        ref={float}
        className={`pointer-events-none absolute left-0 top-0 z-20 hidden transition-opacity duration-300 md:block ${hover === -1 ? 'opacity-0' : 'opacity-100'}`}
        aria-hidden="true"
      >
        {tableMenu.map((d, i) => (
          <img
            key={d.name}
            src={BASE + d.img}
            alt=""
            decoding="async"
            className={`absolute left-0 top-0 h-56 w-56 max-w-none -translate-x-1/2 -translate-y-1/2 rounded-[22px] bg-gx-bg object-cover shadow-[0_30px_60px_-10px_rgba(0,0,0,.8)] transition-[transform,opacity,visibility] duration-500 ease-out ${
              hover === i ? 'visible rotate-[-4deg] scale-100 opacity-100' : 'invisible rotate-[6deg] scale-75 opacity-0'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
