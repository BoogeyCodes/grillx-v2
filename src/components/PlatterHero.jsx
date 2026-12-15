import { useEffect, useRef, useState } from 'react'
import { useMedia } from '../lib/useMedia.js'
import { Link, useNavigate } from 'react-router-dom'
import { gsap, prefersReducedMotion } from '../lib/gsapSetup.js'
import { introDone } from '../lib/smooth.js'
import { platterDishes, catTheme, categories, fmtPrice, brand } from '../data/menu.js'
import { useItemModal } from '../context/ModalContext.jsx'
import Ingredient, { particleSets, particleSlots } from './Ingredients.jsx'
import Platter from './Platter.jsx'

const N = platterDishes.length
const pad = (n) => String(n).padStart(2, '0')
const AUTOPLAY = 4200
const catName = (id) => categories.find((c) => c.id === id)?.name
const catCount = (id) => categories.find((c) => c.id === id)?.items.length

const dishes = platterDishes.map((d) => ({ key: d.name, img: d.img, mask: d.mask, seat: d.seat, kind: 'cut', plate: d.plate, label: `${d.name}, ${fmtPrice(d.price)}` }))

/**
 * Landing hero: a marble lazy-susan turns through the signature dishes. The
 * dish at the front is served (ingredients burst out, steam rises) and the
 * whole screen takes on its colour, with its name huge behind the table.
 */
export default function PlatterHero() {
  const [idx, setIdx] = useState(0)
  const [prevIdx, setPrevIdx] = useState(-1)
  const [ready, setReady] = useState(false)
  // Phones: dishes drawn a touch smaller so they keep some space between them.
  const narrow = useMedia('(max-width: 767px)')
  const last = useRef(0)
  const stage = useRef(null)
  const table = useRef(null)
  const wordRef = useRef(null)
  const navigate = useNavigate()
  const { open } = useItemModal()
  const cur = platterDishes[idx]

  useEffect(() => {
    let alive = true
    introDone.then(() => alive && setReady(true))
    return () => { alive = false }
  }, [])

  const change = (i) => {
    if (i === last.current) return
    setPrevIdx(last.current)
    last.current = i
    setIdx(i)
  }

  // Cursor parallax: table and word drift in opposite directions.
  const par = useRef(null)
  useEffect(() => {
    // Touch screens skip it: a tap fires a synthetic mousemove that would nudge the table.
    if (prefersReducedMotion() || !stage.current || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const sx = gsap.quickTo(stage.current, 'x', { duration: 1, ease: 'power3.out' })
    const sy = gsap.quickTo(stage.current, 'y', { duration: 1, ease: 'power3.out' })
    const wx = gsap.quickTo(wordRef.current, 'x', { duration: 1.2, ease: 'power3.out' })
    par.current = (e) => {
      const mx = (e.clientX / window.innerWidth) * 2 - 1
      const my = (e.clientY / window.innerHeight) * 2 - 1
      sx(mx * -14); sy(my * -8); wx(mx * 22)
    }
  }, [])

  return (
    <section
      id="top"
      onMouseMove={(e) => par.current?.(e)}
      className="relative -mt-[60px] h-[100svh] min-h-[640px] overflow-hidden"
      aria-label="Signature dishes on the table"
    >
      {/* colour moods, one per dish; only opacity changes */}
      {platterDishes.map((d, i) => {
        const t = catTheme[d.cat]
        return (
          <div
            key={d.name}
            aria-hidden="true"
            className="absolute inset-0 transition-opacity duration-[1200ms] ease-out"
            style={{
              opacity: i === idx ? 1 : 0,
              background: `radial-gradient(70% 55% at 50% 66%, rgba(${t.glow},.42), transparent 70%), radial-gradient(50% 40% at 12% 8%, rgba(${t.glow},.22), transparent 70%), radial-gradient(40% 40% at 92% 30%, rgba(${t.glow},.14), transparent 70%), ${t.bg}`,
            }}
          >
            {t.pattern === 'gingham' && (
              <div
                className="absolute inset-0 opacity-60"
                style={{
                  background: 'repeating-linear-gradient(0deg, rgba(255,235,220,.07) 0 44px, transparent 44px 88px), repeating-linear-gradient(90deg, rgba(255,235,220,.07) 0 44px, transparent 44px 88px)',
                  WebkitMaskImage: 'radial-gradient(70% 60% at 50% 40%, #000, transparent 80%)',
                  maskImage: 'radial-gradient(70% 60% at 50% 40%, #000, transparent 80%)',
                }}
              />
            )}
          </div>
        )
      })}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="ph-smoke absolute -left-[20%] top-[5%] h-[70%] w-[80%] rounded-full bg-[radial-gradient(closest-side,rgba(255,240,225,.07),transparent)]" />
        <div className="ph-smoke absolute -right-[25%] top-[25%] h-[80%] w-[85%] rounded-full bg-[radial-gradient(closest-side,rgba(255,235,215,.06),transparent)]" style={{ animationDelay: '-9s', animationDuration: '22s' }} />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_45%,transparent_45%,rgba(0,0,0,.6))]" />

      {/* giant word behind the table */}
      <div ref={wordRef} aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[17svh] flex justify-center md:top-[11svh]">
        <div className="relative">
          {platterDishes.map((d, i) => (
            <div
              key={d.name}
              style={{ '--len': d.word.length }} // long words shrink to stay on screen
              className={`${i === 0 ? 'relative' : 'absolute left-1/2 top-0 -translate-x-1/2'} flex overflow-hidden whitespace-nowrap pb-[0.04em] font-chunk text-[min(clamp(3.6rem,21vw,19rem),calc(124vw/var(--len)))] font-black uppercase leading-[0.86] tracking-[-0.03em] md:text-[min(clamp(6rem,17vw,19rem),calc(118vw/var(--len)))] ${ready && i === idx ? 'is-on' : ''} ${ready && i === prevIdx ? 'is-off' : ''}`}
            >
              {d.word.split('').map((ch, k) => (
                <span
                  key={k}
                  className="ph-l"
                  style={{
                    '--i': k,
                    background: `linear-gradient(180deg, #fff8ee 10%, ${catTheme[d.cat].ink} 70%, rgba(${catTheme[d.cat].glow},.55) 100%)`,
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    color: 'transparent',
                  }}
                >
                  {ch}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* the table */}
      {/* Centring lives on the outer box; the parallax moves only the inner one, so the two transforms never overwrite each other. */}
      <div className="ph-stage absolute left-1/2 -translate-x-1/2">
        <div ref={stage}>
        <Platter
          ref={table}
          dishes={dishes}
          onIndexChange={change}
          onFrontClick={(i) => navigate(`/category/${platterDishes[i].cat}`)}
          autoplay={AUTOPLAY}
          dishScale={narrow ? 0.92 : 1}
          waitFor={introDone}
          label="Signature dishes. Drag or use the arrow keys to turn the table."
          front={(g) => <Served key={idx} dish={cur} {...g} />}
        />
        </div>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[16svh] bg-gradient-to-t from-gx-bg to-transparent" />

      {/* top line */}
      <div className="absolute inset-x-0 top-[76px] z-10 flex items-center justify-between px-[max(18px,4vw)] font-mono text-[0.58rem] uppercase tracking-[0.35em] text-gx-cream/70">
        <span>GRILLX by AW · Park View City</span>
        <span className="hidden sm:inline">{brand.timing}</span>
      </div>

      {/* served-dish card */}
      <div className="absolute left-[max(14px,4vw)] right-[84px] bottom-[max(18px,3svh)] z-20 md:right-auto md:inset-x-auto md:bottom-[7svh] md:left-[max(24px,3.5vw)] md:w-[300px]">
        <div key={idx} className="animate-fade-up rounded-[22px] border border-white/10 bg-[#0c0a09]/80 p-4 shadow-2xl shadow-black/50 md:p-6">
          <div className="flex items-center justify-between font-mono text-[0.58rem] uppercase tracking-[0.3em] text-gx-muted">
            <span><span className="text-gx-gold">{pad(idx + 1)}</span> / {pad(N)} · {catName(cur.cat)}</span>
          </div>
          <h1 className="mt-2 font-elegant text-[1.9rem] leading-[0.95] text-gx-cream md:mt-3 md:text-[2.5rem]">{cur.name}</h1>
          <p className="mt-2 hidden text-sm leading-relaxed text-gx-muted md:block">{cur.desc}</p>
          <div className="mt-3 flex flex-wrap items-center gap-3 md:mt-5">
            <span className="font-elegant text-2xl text-gx-gold-light md:text-3xl">{fmtPrice(cur.price)}</span>
            <button
              type="button"
              onClick={() => open({ id: `${cur.cat}-${cur.name}`, name: cur.name, price: cur.price })}
              className="ml-auto inline-flex items-center gap-2 rounded-full bg-gx-gold px-4 py-2 font-mono text-[0.62rem] uppercase tracking-[0.22em] text-gx-bg transition-colors hover:bg-gx-gold-light"
            >
              Add <span aria-hidden="true">+</span>
            </button>
          </div>
          <Link to={`/category/${cur.cat}`} className="group mt-3 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[0.6rem] uppercase tracking-[0.25em] text-gx-cream/80 transition-colors hover:text-gx-gold md:mt-4 md:pt-4">
            All {catCount(cur.cat)} {catName(cur.cat)}
            <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      {/* controls */}
      <div className="absolute right-[max(24px,4vw)] bottom-[7svh] z-20 hidden items-center gap-4 md:flex">
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-gx-cream/60">Drag the table</span>
        <div className="relative h-px w-24 overflow-hidden bg-white/15">
          <span key={idx} className="absolute inset-0 origin-left bg-gx-gold" style={{ animation: `ph-timer ${AUTOPLAY + 1350}ms linear both` }} />
        </div>
        {[
          ['Previous dish', -1, '←'],
          ['Next dish', 1, '→'],
        ].map(([lbl, d, ch]) => (
          <button
            key={lbl}
            type="button"
            aria-label={lbl}
            onClick={() => table.current?.step(d)}
            className="grid h-12 w-12 place-items-center rounded-full border border-white/20 text-gx-cream transition-colors hover:border-gx-gold hover:bg-gx-gold hover:text-gx-bg"
          >
            {ch}
          </button>
        ))}
      </div>

      {/* dish index */}
      <nav aria-label="Dishes on the table" className="absolute right-[max(24px,4vw)] top-[30svh] z-20 hidden w-40 lg:block">
        <ul className="space-y-1.5">
          {platterDishes.map((d, i) => (
            <li key={d.name}>
              <button
                type="button"
                onClick={() => table.current?.goTo(i)}
                aria-current={i === idx}
                className={`group flex w-full items-center gap-3 text-left font-mono text-[0.64rem] uppercase tracking-[0.2em] transition-colors ${i === idx ? 'text-gx-gold' : 'text-gx-cream/45 hover:text-gx-cream'}`}
              >
                <span className={`h-px transition-all duration-500 ${i === idx ? 'w-6 bg-gx-gold' : 'w-2 bg-white/30 group-hover:w-4'}`} />
                {d.word}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <span className="sr-only" aria-live="polite">Now serving {cur.name}, {fmtPrice(cur.price)}</span>
    </section>
  )
}

/** Ingredients burst out of the front dish, and steam curls up off it. */
function Served({ dish, F, W }) {
  const root = useRef(null)
  const list = (particleSets[dish.parts] || particleSets.burger).slice(0, 8)
  const bw = F * 2.3
  const bh = F * 1.7
  const unit = W / 900

  useEffect(() => {
    if (prefersReducedMotion()) return
    const parts = root.current.querySelectorAll('[data-p]')
    gsap.fromTo(
      parts,
      { x: (k) => -((particleSlots[k][0] - 50) / 100) * bw, y: (k) => -((particleSlots[k][1] - 50) / 100) * bh, scale: 0, opacity: 0 },
      { x: 0, y: 0, scale: 1, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: 0.035, delay: 0.75 },
    )
    return () => gsap.killTweensOf(parts)
  }, [])

  return (
    <div ref={root} className="absolute" style={{ left: -bw / 2, top: -F * 0.55 - bh / 2, width: bw, height: bh }}>
      {[0, 1, 2].map((k) => (
        <span
          key={k}
          className="ph-steam absolute rounded-full"
          style={{ left: `${38 + k * 10}%`, top: '18%', width: F * 0.32, height: F * 0.5, animationDelay: `${k * 1.05}s`, '--sx': `${(k - 1) * 18}px` }}
        />
      ))}
      {list.map((type, k) => {
        const [l, t, size, rot] = particleSlots[k]
        const px = Math.round(size * 1.15 * unit)
        return (
          <span key={k} data-p className="absolute" style={{ left: `${l}%`, top: `${t}%`, marginLeft: -px / 2, marginTop: -px / 2, opacity: prefersReducedMotion() ? 1 : 0 }}>
            <span className="block animate-bob" style={{ animationDelay: `${-k * 0.7}s`, animationDuration: `${5 + (k % 4)}s`, transform: `rotate(${rot}deg)` }}>
              <Ingredient type={type} size={px} />
            </span>
          </span>
        )
      })}
    </div>
  )
}
