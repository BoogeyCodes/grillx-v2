import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsapSetup.js'
import { categories, catShow, catTheme, fmtPrice, sectionsWord, showImg } from '../data/menu.js'

const BASE = import.meta.env.BASE_URL
const pad = (n) => String(n).padStart(2, '0')

/** Every menu section as a tile: the cut-out dish lifts and turns on hover. */
export default function KitchenGrid() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.set('[data-tile]', { opacity: 0, y: 50 })
      ScrollTrigger.batch('[data-tile]', {
        start: 'top 92%',
        once: true,
        onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.06 }),
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="kitchen" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-[max(18px,env(safe-area-inset-left))]">
        <div className="mb-12 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <div className="gx-kicker mb-5"><span className="h-px w-10 bg-gx-gold/60" /> Explore the kitchen</div>
            <h2 className="font-elegant text-[clamp(2.8rem,6.5vw,5.8rem)] leading-[0.92] text-gx-cream">
              <span className="capitalize">{sectionsWord}</span> sections.
              <br />
              <em className="text-gx-gold-light">One</em> fire.
            </h2>
          </div>
          <Link to="/menu" className="gx-pill self-start md:self-end">Full menu →</Link>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
          {categories.map((c, i) => {
            const from = Math.min(...c.items.map((it) => it.price))
            return (
              <Link
                key={c.id}
                data-tile
                to={`/category/${c.id}`}
                className="group relative flex aspect-[4/5] flex-col overflow-hidden rounded-[24px] border border-white/10 bg-[#120e0c] p-4 transition-colors duration-300 hover:border-gx-gold/40 md:p-5"
              >
                {/* the section's own colour, brighter on hover */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 opacity-60 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: `radial-gradient(120% 80% at 50% 100%, rgba(${catTheme[c.id].glow},.38), transparent 62%), ${catTheme[c.id].bg}` }}
                />
                <div className="relative flex items-start justify-between">
                  <span className="font-mono text-[0.6rem] tracking-[0.2em] text-gx-muted">{pad(i + 1)}</span>
                  <span className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-gx-muted">{c.items.length} dishes</span>
                </div>
                {/* the dish gets its own band between the header and the title, so it never covers the text */}
                <div className="relative my-2 min-h-0 flex-1">
                  <img
                    src={BASE + (catShow[c.id].tile || showImg(c.id))}
                    alt={c.name}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 m-auto h-full w-[92%] object-contain transition-transform duration-700 ease-out group-hover:-translate-y-[6%] group-hover:rotate-[-6deg] group-hover:scale-110"
                    style={{ filter: 'drop-shadow(0 18px 18px rgba(0,0,0,.6))' }}
                  />
                </div>
                <div className="relative">
                  <h3 className="font-elegant text-[1.45rem] leading-[0.95] text-gx-cream sm:text-[1.7rem] md:text-[2rem]">{c.name}</h3>
                  <div className="mt-1.5 flex items-center justify-between font-mono text-[0.58rem] uppercase tracking-[0.2em] text-gx-gold-light">
                    <span>from {fmtPrice(from)}</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
