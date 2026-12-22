import { useRef } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsapSetup.js'
import CategoryHero from '../components/CategoryHero.jsx'
import CategoryTable from '../components/CategoryTable.jsx'
import { artOf, categories, catShow, EMBLEM, isWok, orderItem, photoOf, priceLabel, showImg } from '../data/menu.js'
import Sizes from '../components/Sizes.jsx'
import { useItemModal } from '../context/ModalContext.jsx'

const BASE = import.meta.env.BASE_URL
const pad = (n) => String(n).padStart(2, '0')

export default function CategoryPage() {
  const { id } = useParams()
  const idx = categories.findIndex((c) => c.id === id)
  if (idx === -1) return <Navigate to="/menu" replace />
  // key forces a clean remount (and a fresh entrance) when hopping between sections
  return <CategoryView key={id} cat={categories[idx]} index={idx} />
}

function CategoryView({ cat, index }) {
  const root = useRef(null)
  const next = categories[(index + 1) % categories.length]
  const prev = categories[(index - 1 + categories.length) % categories.length]

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.set('[data-card]', { opacity: 0, y: 40 })
      ScrollTrigger.batch('[data-card]', {
        start: 'top 90%',
        once: true,
        onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.07 }),
      })
      gsap.from('[data-next-word]', {
        yPercent: 60, opacity: 0, duration: 1, ease: 'expo.out',
        scrollTrigger: { trigger: '[data-next]', start: 'top 80%' },
      })
    },
    { scope: root },
  )

  return (
    <div ref={root}>
      <CategoryHero cat={cat} index={index} />
      <CategoryTable cat={cat} />

      {/* Dishes */}
      <section id="dishes" className="scroll-mt-20 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-[max(18px,env(safe-area-inset-left))]">
          <div className="mb-10 grid gap-4 md:mb-14 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <div className="gx-kicker mb-4"><span className="h-px w-10 bg-gx-gold/60" /> The line-up</div>
              <h2 className="font-elegant text-[clamp(2.6rem,6vw,5rem)] leading-[0.95] text-gx-cream">
                {cat.name},
                <br />
                <em className="text-gx-gold-light">{isWok(cat.id) ? 'straight from the wok.' : 'fresh off the grill.'}</em>
              </h2>
            </div>
            <p className="max-w-[34ch] text-gx-muted md:text-right">Tap any dish to add extras or special instructions before it goes in your order.</p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cat.items.map((it, i) => (
              <DishCard key={it.name} item={it} cat={cat} n={i + 1} />
            ))}
          </div>
        </div>
      </section>

      {/* Up next */}
      <section data-next className="relative overflow-hidden border-t border-white/5 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-[max(18px,env(safe-area-inset-left))]">
          <div className="flex items-center justify-between">
            <span className="gx-kicker"><span className="h-px w-10 bg-gx-gold/60" /> Up next</span>
            <Link to={`/category/${prev.id}`} className="font-mono text-[0.62rem] uppercase tracking-[0.3em] text-gx-muted transition-colors hover:text-gx-gold">
              ← {prev.name}
            </Link>
          </div>
          <Link to={`/category/${next.id}`} className="group relative mt-6 flex items-center justify-between gap-6">
            <span data-next-word className="gx-word font-chunk text-[clamp(3.6rem,13vw,11rem)] font-black leading-[0.9] tracking-[-0.02em] transition-transform duration-500 group-hover:translate-x-3">
              {catShow[next.id].word}
            </span>
            <img
              src={BASE + showImg(next.id)}
              alt=""
              loading="lazy"
              className="hidden w-[min(30vw,340px)] object-contain transition-transform duration-700 ease-out group-hover:-rotate-6 group-hover:scale-110 md:block"
              style={{ filter: 'drop-shadow(0 30px 30px rgba(0,0,0,.6))' }}
            />
          </Link>
          <p className="mt-4 font-mono text-[0.62rem] uppercase tracking-[0.3em] text-gx-muted">
            {pad(((index + 1) % categories.length) + 1)} / {pad(categories.length)} · {next.items.length} dishes · tap to open
          </p>
        </div>
      </section>
    </div>
  )
}

function DishCard({ item, cat, n }) {
  const { open } = useItemModal()
  const photo = photoOf(item.name)
  const art = artOf(item.name) || showImg(cat.id)
  const add = () => open(orderItem(cat.id, item))
  return (
    <article data-card className="group relative flex flex-col overflow-hidden rounded-[26px] border border-white/10 bg-[#120e0c] transition-colors duration-300 hover:border-gx-gold/40">
      <button type="button" onClick={add} className="relative block aspect-[4/3] overflow-hidden bg-[radial-gradient(circle_at_50%_60%,rgba(255,90,31,.25),transparent_70%)]" aria-label={`Add ${item.name}`}>
        {photo ? (
          <img src={BASE + photo} alt={item.name} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
        ) : (
          <img src={BASE + art} alt={art === EMBLEM ? '' : item.name} loading="lazy" decoding="async" className={`h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-110 ${art === EMBLEM ? 'p-16 opacity-60' : 'p-6'}`} />
        )}
        <span className="absolute left-4 top-4 rounded-full bg-black/60 px-2.5 py-1 font-mono text-[0.6rem] tracking-[0.2em] text-gx-cream">{pad(n)}</span>
      </button>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-elegant text-[1.6rem] leading-tight text-gx-cream">{item.name}</h3>
        {item.note && <div className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-gx-muted">{item.note}</div>}
        {item.desc && <p className="mt-1.5 text-sm leading-snug text-gx-muted">{item.desc}</p>}
        <Sizes item={item} className="mt-2" />
        <div className="mt-auto flex items-end justify-between gap-3 pt-3">
          <div className="font-elegant text-xl text-gx-gold-light">{priceLabel(item)}</div>
          <button type="button" onClick={add} className="gx-pill flex-none" aria-label={`Add ${item.name}, ${priceLabel(item)}`}>
            Add +
          </button>
        </div>
      </div>
    </article>
  )
}
