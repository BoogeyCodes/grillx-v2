import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsapSetup.js'
import { introDone, scrollToTarget } from '../lib/smooth.js'
import { showcase, fmtPrice } from '../data/menu.js'
import { useItemModal } from '../context/ModalContext.jsx'
import { particleSlots } from './Ingredients.jsx'
import { Dish, Particles, Seal, makeParallax } from './Plate.jsx'

const N = showcase.length
const pad = (n) => String(n).padStart(2, '0')
const SCREENS_PER_DISH = 0.75 // how much scrolling serves the next dish

/**
 * Scroll-driven hero: the section is pinned while each stretch of scroll
 * "serves" the next dish: the plate spins in, its ingredients burst out
 * around it and a giant word rises from below. Only the visible dish animates.
 */
export default function DishShow() {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const dishLayer = useRef(null)
  const partsLayer = useRef(null)
  const barRef = useRef(null)
  const [idx, setIdx] = useState(0)
  const prev = useRef(-1)
  const ready = useRef(false)
  const parallax = useRef(() => {})
  const { open } = useItemModal()

  const q = (sel) => sectionRef.current?.querySelectorAll(sel) ?? []
  const slide = (i) => ({
    dish: q(`[data-dish="${i}"]`)[0],
    partsWrap: q(`[data-parts="${i}"]`)[0],
    parts: q(`[data-parts="${i}"] [data-p]`),
    word: q(`[data-word="${i}"]`)[0],
    chars: q(`[data-word="${i}"] [data-c]`),
    text: q(`[data-text="${i}"]`)[0],
  })
  const all = (s) => [s.dish, s.partsWrap, s.word, ...s.parts, ...s.chars, s.text, ...s.text.children]

  // Hide every slide but the first before paint.
  useLayoutEffect(() => {
    for (let i = 0; i < N; i++) {
      const s = slide(i)
      gsap.set([s.dish, s.partsWrap, s.word, s.text], { autoAlpha: i === 0 ? 1 : 0 })
    }
    parallax.current = makeParallax(gsap, dishLayer.current, partsLayer.current)
    if (prefersReducedMotion()) return
    const s = slide(0)
    gsap.set(s.dish, { scale: 0.6, rotate: 30, opacity: 0 })
    gsap.set(s.parts, { scale: 0, opacity: 0 })
    gsap.set(s.chars, { yPercent: 110 })
    gsap.set(s.text.children, { opacity: 0, y: 30 })
  }, [])

  // Map scroll progress → active dish, and fill the progress bar.
  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        setIdx(Math.min(N - 1, Math.floor(self.progress * N)))
        if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`
      },
    })
    let alive = true
    introDone.then(() => {
      if (!alive) return
      ready.current = true
      const start = Math.min(N - 1, Math.floor(st.progress * N))
      if (start !== 0) { const s0 = slide(0); gsap.set([s0.dish, s0.partsWrap, s0.word, s0.text], { autoAlpha: 0 }) }
      animateIn(start, 1, true)
      prev.current = start
    })
    return () => { alive = false; st.kill() }
  }, [])

  useEffect(() => {
    if (!ready.current || idx === prev.current) return
    const dir = idx > prev.current ? 1 : -1
    if (prev.current >= 0) animateOut(prev.current, dir)
    animateIn(idx, dir)
    prev.current = idx
  }, [idx])

  function animateOut(i, dir) {
    const s = slide(i)
    gsap.killTweensOf(all(s))
    if (prefersReducedMotion()) return gsap.set([s.dish, s.partsWrap, s.word, s.text], { autoAlpha: 0 })
    gsap.to(s.dish, { scale: 0.7, rotate: -28 * dir, yPercent: -18 * dir, opacity: 0, duration: 0.5, ease: 'power3.in' })
    gsap.to(s.parts, { scale: 0, opacity: 0, duration: 0.35, ease: 'power2.in' })
    gsap.to(s.chars, { yPercent: -110 * dir, duration: 0.45, ease: 'power3.in', stagger: 0.02 })
    gsap.to(s.text, { autoAlpha: 0, y: -24 * dir, duration: 0.35, ease: 'power2.in' })
    gsap.set([s.dish, s.partsWrap, s.word], { autoAlpha: 0, delay: 0.55 })
  }

  function animateIn(i, dir, first = false) {
    const s = slide(i)
    gsap.killTweensOf(all(s))
    gsap.set([s.dish, s.partsWrap, s.word], { autoAlpha: 1 })
    gsap.set(s.text, { autoAlpha: 1, y: 0 })
    if (prefersReducedMotion()) return
    const d = first ? 0 : 0.22
    gsap.fromTo(s.dish,
      { scale: 1.25, rotate: 34 * dir, yPercent: 22 * dir, opacity: 0 },
      { scale: 1, rotate: 0, yPercent: 0, opacity: 1, duration: 1.05, ease: 'expo.out', delay: d })
    // Ingredients start packed at the centre and burst out to their slots.
    const w = stageRef.current?.offsetWidth || 500
    s.parts.forEach((p, k) => {
      const [l, t] = particleSlots[k]
      gsap.fromTo(p,
        { x: ((50 - l) / 100) * w, y: ((50 - t) / 100) * w, scale: 0, opacity: 0 },
        { x: 0, y: 0, scale: 1, opacity: 1, duration: 1, ease: 'expo.out', delay: d + 0.08 + k * 0.03 })
    })
    gsap.fromTo(s.chars, { yPercent: 110 * dir }, { yPercent: 0, duration: 0.85, ease: 'expo.out', stagger: 0.035, delay: d })
    gsap.fromTo(s.text.children, { opacity: 0, y: 26 * dir }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.06, delay: d + 0.1 })
  }

  const jumpTo = (i) => {
    const el = sectionRef.current
    const top = el.getBoundingClientRect().top + window.scrollY
    const span = el.offsetHeight - window.innerHeight
    scrollToTarget(top + ((i + 0.5) / N) * span, { offset: 0, duration: 1.2 })
  }

  const cur = showcase[idx]

  return (
    <section id="signature" ref={sectionRef} style={{ height: `calc(${N * SCREENS_PER_DISH * 100}svh + 100svh)` }} className="relative">
      <div onMouseMove={(e) => parallax.current(e)} className="sticky top-0 h-[100svh] overflow-hidden">
        {/* warm spotlight behind the dish */}
        <div className="pointer-events-none absolute left-1/2 top-[46%] aspect-square w-[min(900px,120vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,110,40,.30),rgba(255,90,31,.08)_45%,transparent_68%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-gx-bg via-gx-bg/60 to-transparent" />

        {/* Stage with the dish + ingredients */}
        <div ref={stageRef} className="absolute left-1/2 top-[52%] aspect-square w-[min(84vw,58svh)] -translate-x-1/2 -translate-y-1/2 md:top-[47%] md:w-[min(46vw,64svh)]">
          <div ref={dishLayer} className="absolute inset-0">
            {showcase.map((d, i) => (
              <Dish key={d.name} data-dish={i} src={d.img} alt={d.name} live={i === idx} eager={i < 2} />
            ))}
          </div>
          <div ref={partsLayer} className="absolute inset-0">
            {showcase.map((d, i) => (
              <Particles key={d.name} data-parts={i} set={d.particles} live={i === idx} />
            ))}
          </div>
          <Seal className="absolute -right-2 top-[2%] hidden md:block" />
        </div>

        {/* Giant word */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[112px] z-20 flex justify-center sm:bottom-[8svh] md:bottom-[6svh]">
          <div className="relative">
            {showcase.map((d, i) => (
              <div
                key={d.word + i}
                data-word={i}
                aria-hidden={i !== idx}
                className={`${i === 0 ? 'relative' : 'absolute left-1/2 top-0 -translate-x-1/2'} flex overflow-hidden whitespace-nowrap py-[0.06em] font-chunk text-[clamp(4.6rem,19vw,15rem)] font-black leading-[0.86] tracking-[-0.02em]`}
              >
                {d.word.split('').map((ch, k) => (
                  <span key={k} data-c className="gx-word inline-block">{ch}</span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Left: dish details */}
        <div className="absolute inset-x-0 top-[78px] z-30 px-[max(18px,env(safe-area-inset-left))] md:left-[max(28px,4vw)] md:right-auto md:top-[18svh] md:w-[min(340px,28vw)] md:px-0">
          <div className="relative">
            {showcase.map((d, i) => (
              <div key={d.name} data-text={i} className={`${i === 0 ? 'relative' : 'absolute inset-x-0 top-0'} ${i === idx ? '' : 'pointer-events-none'}`}>
                <div className="flex items-baseline gap-3">
                  <span className="font-elegant text-5xl italic leading-none text-gx-gold md:text-6xl">{pad(i + 1)}</span>
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-gx-muted">/ {pad(N)} · {d.cat === 'appetizer' ? 'Wings' : d.cat}</span>
                </div>
                <h2 className="mt-2 font-elegant text-[2rem] leading-[0.95] text-gx-cream md:mt-4 md:text-[2.6rem]">
                  {d.line1}
                  <br />
                  <em className="text-gx-gold-light">{d.line2}</em>
                </h2>
                <p className="mt-3 hidden max-w-[34ch] text-sm leading-relaxed text-gx-muted md:block">{d.desc}</p>
                <div className="mt-4 flex items-center gap-4 md:mt-6">
                  <span className="font-elegant text-2xl text-gx-cream md:text-3xl">{fmtPrice(d.price)}</span>
                  <button
                    type="button"
                    tabIndex={i === idx ? 0 : -1}
                    onClick={() => open({ id: `${d.cat}-${d.name}`, name: d.name, price: d.price })}
                    className="gx-pill"
                  >
                    Add to order <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: index */}
        <nav aria-label="Signature dishes" className="absolute right-[max(28px,4vw)] top-[20svh] z-30 hidden w-44 lg:block">
          <div className="mb-3 font-mono text-[0.58rem] uppercase tracking-[0.35em] text-gx-muted">The line-up</div>
          <ul className="space-y-1.5">
            {showcase.map((d, i) => (
              <li key={d.name}>
                <button
                  type="button"
                  onClick={() => jumpTo(i)}
                  className={`group flex w-full items-center gap-3 text-left font-mono text-[0.66rem] uppercase tracking-[0.18em] transition-colors ${i === idx ? 'text-gx-gold' : 'text-gx-muted/70 hover:text-gx-cream'}`}
                >
                  <span className={`h-px transition-all duration-500 ${i === idx ? 'w-6 bg-gx-gold' : 'w-2 bg-gx-muted/40 group-hover:w-4'}`} />
                  {d.name}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Bottom bar */}
        <div className="absolute inset-x-0 bottom-[84px] z-30 flex items-center gap-4 px-[max(18px,4vw)] sm:bottom-0 sm:pb-6 sm:pl-[88px] sm:pr-[170px]">
          <span className="whitespace-nowrap font-mono text-[0.58rem] uppercase tracking-[0.35em] text-gx-muted">
            <span className="hidden sm:inline">Scroll to serve the next dish</span><span className="sm:hidden">Scroll</span>
          </span>
          <span className="relative h-px flex-1 bg-white/10">
            <span ref={barRef} className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-gx-red to-gx-gold" />
          </span>
          <span className="font-mono text-[0.6rem] tracking-[0.2em] text-gx-cream tabular-nums">{pad(idx + 1)} / {pad(N)}</span>
        </div>
        <span className="sr-only" aria-live="polite">{cur.name}, {fmtPrice(cur.price)}</span>
      </div>
    </section>
  )
}
