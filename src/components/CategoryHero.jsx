import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, prefersReducedMotion } from '../lib/gsapSetup.js'
import { introDone, scrollToTarget } from '../lib/smooth.js'
import { categories, catShow, fmtPrice, showImg } from '../data/menu.js'
import { particleSlots } from './Ingredients.jsx'
import { Dish, Particles, Seal, makeParallax } from './Plate.jsx'

const pad = (n) => String(n).padStart(2, '0')

/**
 * Entrance choreographies. Each category gets its own so the pages don't feel
 * copy-pasted. Every function receives the pieces and the stage width and adds
 * tweens to the timeline `tl`.
 */
// Start values that pack every ingredient into the centre of the stage.
const burstFrom = (w, extra = {}) => ({
  x: (k) => ((50 - particleSlots[k][0]) / 100) * w,
  y: (k) => ((50 - particleSlots[k][1]) / 100) * w + (extra.dy || 0),
  scale: 0,
  opacity: 0,
  ...Object.fromEntries(Object.entries(extra).filter(([key]) => key !== 'dy')),
})
const toRest = { x: 0, y: 0, scale: 1, opacity: 1, rotate: 0, rotationY: 0, rotationX: 0 }

const entrances = {
  // Burgers: falls from above and lands with a bounce; toppings rain down.
  drop: (tl, { dish, parts, chars }) => {
    tl.from(dish, { yPercent: -140, rotate: -10, duration: 1.3, ease: 'bounce.out' })
      .from(parts, { y: -400, opacity: 0, duration: 1, ease: 'power2.in', stagger: { each: 0.05, from: 'random' } }, 0.2)
      .from(chars, { yPercent: -120, duration: 0.9, ease: 'bounce.out', stagger: 0.05 }, 0.5)
  },
  // Pizza: whirls in like dough being spun.
  spin: (tl, { dish, parts, chars }, w) => {
    tl.from(dish, { rotate: -540, scale: 0, duration: 1.6, ease: 'expo.out' })
      .fromTo(parts, burstFrom(w, { rotate: 360 }), { ...toRest, duration: 1.2, ease: 'expo.out', stagger: 0.04 }, 0.3)
      .from(chars, { scale: 0, duration: 0.8, ease: 'back.out(2)', stagger: { each: 0.05, from: 'center' } }, 0.5)
  },
  // Steaks: slams in from close up.
  zoom: (tl, { dish, parts, chars }) => {
    tl.from(dish, { scale: 2.6, opacity: 0, duration: 1.1, ease: 'power4.out' })
      .from(parts, { scale: 3, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.05 }, 0.25)
      .from(chars, { yPercent: 120, duration: 0.8, ease: 'expo.out', stagger: { each: 0.05, from: 'end' } }, 0.4)
  },
  // Stuffed chicken: pops in and keeps sizzling for a beat.
  sizzle: (tl, { dish, parts, chars }, w) => {
    tl.from(dish, { scale: 0.3, opacity: 0, duration: 1.2, ease: 'elastic.out(1, 0.45)' })
      .to(dish, { keyframes: { x: [-6, 6, -4, 4, -2, 0] }, duration: 0.5, ease: 'none' }, 0.9)
      .fromTo(parts, burstFrom(w), { ...toRest, duration: 0.7, ease: 'back.out(2.2)', stagger: { each: 0.06, from: 'random' } }, 0.3)
      .from(chars, { rotationX: -90, opacity: 0, transformOrigin: '50% 100%', duration: 0.8, ease: 'back.out(1.6)', stagger: 0.05 }, 0.45)
  },
  // Broast: bounces up from below.
  bounce: (tl, { dish, parts, chars }) => {
    tl.from(dish, { yPercent: 90, opacity: 0, duration: 1.4, ease: 'elastic.out(1.05, 0.45)' })
      .from(parts, { y: 300, opacity: 0, duration: 0.9, ease: 'back.out(1.8)', stagger: 0.05 }, 0.25)
      .from(chars, { yPercent: 120, duration: 0.8, ease: 'back.out(3)', stagger: 0.06 }, 0.4)
  },
  // Wraps: rolls in from the right.
  slide: (tl, { dish, parts, chars }) => {
    tl.from(dish, { xPercent: 160, rotate: 35, duration: 1.2, ease: 'power4.out' })
      .from(parts, { x: 500, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.05 }, 0.15)
      .from(chars, { xPercent: 80, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.05 }, 0.35)
  },
  // Sandwiches: flips over like a card.
  flip: (tl, { dish, parts, chars }, w) => {
    tl.from(dish, { rotationY: 180, scale: 0.6, opacity: 0, transformPerspective: 900, duration: 1.3, ease: 'power3.out' })
      .fromTo(parts, burstFrom(w, { rotationY: 180 }), { ...toRest, duration: 1, ease: 'expo.out', stagger: 0.04 }, 0.3)
      .from(chars, { rotationY: -90, opacity: 0, transformPerspective: 600, duration: 0.7, ease: 'power3.out', stagger: 0.05 }, 0.45)
  },
  // Wings: swings in from the left.
  swing: (tl, { dish, parts, chars }) => {
    tl.from(dish, { xPercent: -160, rotate: -45, duration: 1.2, ease: 'back.out(1.3)' })
      .from(parts, { x: -500, rotate: -180, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.05 }, 0.15)
      .from(chars, { rotate: -20, yPercent: 120, duration: 0.8, ease: 'back.out(1.8)', stagger: { each: 0.05, from: 'random' } }, 0.35)
  },
  // Pasta: twirls in like a fork through noodles.
  swirl: (tl, { dish, parts, chars }, w) => {
    tl.from(dish, { rotate: 360, scale: 0.2, opacity: 0, duration: 1.4, ease: 'power3.out' })
      .fromTo(parts, burstFrom(w, { rotate: -360 }), { ...toRest, duration: 1.3, ease: 'power3.out', stagger: 0.05 }, 0.2)
      .from(chars, { yPercent: 120, duration: 0.8, ease: 'expo.out', stagger: { each: 0.05, from: 'edges' } }, 0.45)
  },
  // Chowmein: tossed up out of the wok and caught again.
  toss: (tl, { dish, parts, chars }, w) => {
    tl.from(dish, { yPercent: 60, opacity: 0, duration: 0.5, ease: 'power2.out' })
      .to(dish, { keyframes: [{ yPercent: -14, rotate: -6, duration: 0.35, ease: 'power2.out' }, { yPercent: 0, rotate: 0, duration: 0.45, ease: 'bounce.out' }] })
      .fromTo(parts, burstFrom(w, { dy: w * 0.5 }), { ...toRest, duration: 1, ease: 'back.out(1.6)', stagger: { each: 0.04, from: 'random' } }, 0.45)
      .from(chars, { yPercent: -120, duration: 0.7, ease: 'back.out(2)', stagger: { each: 0.04, from: 'random' } }, 0.55)
  },
  // Fries: everything explodes out of the box.
  burst: (tl, { dish, parts, chars }, w) => {
    tl.from(dish, { scale: 0, duration: 0.9, ease: 'back.out(2.6)' })
      .fromTo(parts, burstFrom(w, { rotate: 200 }), { ...toRest, duration: 0.9, ease: 'expo.out', stagger: 0.02 }, 0.15)
      .from(chars, { scale: 2.6, opacity: 0, duration: 0.7, ease: 'expo.out', stagger: { each: 0.05, from: 'center' } }, 0.3)
  },
  // Soup: rises slowly, like steam.
  rise: (tl, { dish, parts, chars }) => {
    tl.from(dish, { yPercent: 40, opacity: 0, duration: 1.8, ease: 'power2.out' })
      .from(parts, { y: 160, opacity: 0, duration: 1.8, ease: 'power2.out', stagger: 0.12 }, 0.3)
      .from(chars, { y: 50, opacity: 0, duration: 1.2, ease: 'power2.out', stagger: 0.08 }, 0.5)
  },
}

/** Full-screen opener for a category page, with its own entrance animation. */
export default function CategoryHero({ cat, index }) {
  const show = catShow[cat.id]
  const root = useRef(null)
  const stage = useRef(null)
  const dishLayer = useRef(null)
  const partsLayer = useRef(null)
  const parallax = useRef(() => {})
  const from = Math.min(...cat.items.map((i) => i.price))

  useLayoutEffect(() => {
    const header = document.querySelector('header')
    if (header) root.current.style.marginTop = `-${header.offsetHeight}px`
    parallax.current = makeParallax(gsap, dishLayer.current, partsLayer.current)
    if (prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      const pieces = {
        dish: root.current.querySelector('[data-dish]'),
        parts: root.current.querySelectorAll('[data-p]'),
        chars: root.current.querySelectorAll('[data-c]'),
      }
      const tl = gsap.timeline({ paused: true })
      ;(entrances[show.enter] || entrances.spin)(tl, pieces, stage.current.offsetWidth)
      tl.from('[data-copy] > *', { opacity: 0, y: 24, duration: 0.6, ease: 'power3.out', stagger: 0.07 }, 0.15)
      introDone.then(() => tl.play())

      // Scrolling away: dish drifts up and shrinks, the word slides off.
      gsap.to(dishLayer.current, {
        yPercent: -18, scale: 0.85, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('[data-bigword]', {
        yPercent: 40, opacity: 0.2, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, root)
    return () => ctx.revert()
  }, [cat.id])

  return (
    <section ref={root} onMouseMove={(e) => parallax.current(e)} className="relative flex flex-col overflow-hidden pb-10 md:block md:h-[100svh] md:min-h-[620px] md:pb-0">
      <div className="pointer-events-none absolute left-1/2 top-[46%] aspect-square w-[min(900px,120vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,110,40,.30),rgba(255,90,31,.08)_45%,transparent_68%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-gx-bg via-gx-bg/60 to-transparent" />

      {/* Phones: the dish sits under the copy (order-2) so the two never overlap. Desktop: centred stage. */}
      <div ref={stage} className="relative order-2 mx-auto mt-6 aspect-square w-[min(82vw,44svh)] md:absolute md:left-1/2 md:top-[47%] md:mt-0 md:w-[min(46vw,64svh)] md:-translate-x-1/2 md:-translate-y-1/2">
        <div ref={dishLayer} className="absolute inset-0">
          <Dish data-dish src={showImg(cat.id)} alt={cat.name} live eager />
        </div>
        <div ref={partsLayer} className="absolute inset-0">
          <Particles set={show.parts} live />
        </div>
        <Seal className="absolute -right-2 top-[2%] hidden md:block" />
      </div>

      {/* Giant word */}
      <div data-bigword aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-[6svh] z-20 hidden justify-center md:flex">
        <div className="flex overflow-hidden whitespace-nowrap py-[0.06em] font-chunk text-[clamp(4rem,18vw,14rem)] font-black leading-[0.86] tracking-[-0.02em]">
          {show.word.split('').map((ch, k) => (
            <span key={k} data-c aria-hidden="true" className="gx-word inline-block">{ch}</span>
          ))}
        </div>
      </div>

      {/* Left copy */}
      <div data-copy className="relative order-1 z-30 px-[max(18px,env(safe-area-inset-left))] pt-[92px] md:absolute md:left-[max(28px,4vw)] md:right-auto md:top-[18svh] md:w-[min(360px,30vw)] md:px-0 md:pt-0">
        <nav className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-gx-muted">
          <Link to="/" className="transition-colors hover:text-gx-gold">Home</Link>
          <span className="mx-2 text-gx-red">/</span>
          <Link to="/menu" className="transition-colors hover:text-gx-gold">Menu</Link>
        </nav>
        <div className="mt-3 flex items-baseline gap-3 md:mt-5">
          <span className="font-elegant text-5xl italic leading-none text-gx-gold md:text-6xl">{pad(index + 1)}</span>
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-gx-muted">/ {pad(categories.length)} sections</span>
        </div>
        <h1 className="mt-2 font-elegant text-[clamp(2.2rem,10vw,2.8rem)] leading-[0.95] text-gx-cream md:mt-4 md:text-[2.8rem]">
          {cat.name}
        </h1>
        <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-gx-muted">{show.tagline}</p>
        <p className="mt-3 font-mono text-[0.62rem] uppercase tracking-[0.25em] text-gx-gold-light md:mt-5">
          {cat.items.length} {cat.items.length === 1 ? 'dish' : 'dishes'} · from {fmtPrice(from)}
        </p>
        <div className="mt-4 flex flex-wrap gap-3 md:mt-6">
          <button type="button" onClick={() => scrollToTarget(document.getElementById('dishes'))} className="gx-pill">
            See the dishes <span aria-hidden="true">↓</span>
          </button>
        </div>
      </div>

      {/* Right: every section */}
      <nav aria-label="Menu sections" className="absolute right-[max(28px,4vw)] top-[18svh] z-30 hidden w-52 lg:block">
        <div className="mb-3 font-mono text-[0.58rem] uppercase tracking-[0.35em] text-gx-muted">Sections</div>
        <ul className="space-y-1.5">
          {categories.map((c) => (
            <li key={c.id}>
              <Link
                to={`/category/${c.id}`}
                className={`group flex items-center gap-3 whitespace-nowrap font-mono text-[0.66rem] uppercase tracking-[0.18em] transition-colors ${c.id === cat.id ? 'text-gx-gold' : 'text-gx-muted/70 hover:text-gx-cream'}`}
              >
                <span className={`h-px transition-all duration-500 ${c.id === cat.id ? 'w-6 bg-gx-gold' : 'w-2 bg-gx-muted/40 group-hover:w-4'}`} />
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="absolute inset-x-0 bottom-0 z-30 hidden items-center gap-4 px-[max(18px,4vw)] pb-6 sm:flex sm:pl-[88px] sm:pr-[170px]">
        <span className="whitespace-nowrap font-mono text-[0.58rem] uppercase tracking-[0.35em] text-gx-muted">Scroll for the full line-up</span>
        <span className="h-px flex-1 bg-gradient-to-r from-gx-red/60 to-transparent" />
      </div>
    </section>
  )
}
