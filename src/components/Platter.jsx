import { forwardRef, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsapSetup.js'

const BASE = import.meta.env.BASE_URL
const mod = (n, m) => ((n % m) + m) % m
const TAU = Math.PI / 180
// Feather the bottom of cut-outs so they settle into the plate instead of ending on a hard crop.
const FADE = 'linear-gradient(to top, transparent 0%, #000 6%)'

/**
 * A marble lazy-susan seen at an angle. Dishes ride around the rim; the one
 * nearest the viewer is "served": it grows, lifts, and becomes the active
 * index. The table turns by itself (autoplay), follows a horizontal drag, and
 * spins to any plate you click. Clicking the front plate calls onFrontClick.
 *
 * Every frame only writes transforms on ~10 elements, so it stays cheap.
 *
 * dishes: [{ key, img, kind: 'cut' | 'photo', plate: 'white' | 'black' | 'copper', label, inset? }]
 *   kind 'photo' lies flat on the plate (pizzas); inset is its margin in % of the plate.
 *   size scales a cut-out (1 = default), seat sinks it onto the plate (fraction of its width).
 */
const Platter = forwardRef(function Platter({
  dishes,
  onIndexChange,
  onFrontClick,
  marble = 'light',
  autoplay = 0,
  tilt = 0.42,
  dishScale = 1, // >1 enlarges dishes, e.g. on narrow screens
  waitFor,
  front,
  label = 'Rotating table of dishes',
  className = '',
}, ref) {
  const n = dishes.length
  const step = 360 / n
  const K = tilt
  const box = useRef(null)
  const disc = useRef(null)
  const dishEls = useRef([])
  const plateEls = useRef([])
  const topEls = useRef([])
  const liftEls = useRef([])
  const bobEls = useRef([])
  const dropEls = useRef([])
  const [W, setW] = useState(0)
  const cb = useRef({})
  cb.current = { onIndexChange, onFrontClick }
  const st = useRef({ ready: false, rot: 0, idx: 0, tween: null, timer: null, dragging: false, visible: true, dragged: false, started: false })

  // Geometry (px) derived from the measured width.
  const R = W * 0.355 // ring radius on the table plane
  const P = W * (n <= 5 ? 0.24 : 0.205) * dishScale // plate diameter
  const F = P * 1.12 // cut-out food width
  const Oy = W * 0.38 // table centre from the top of the box
  const T = W * 0.032 // table-top thickness
  // Tweens and listeners outlive a render, so per-frame code reads geometry from here.
  const geo = useRef({})
  geo.current = { R, W }

  function layout() {
    const s = st.current
    const r = s.rot
    const { R, W } = geo.current
    if (!W) return
    for (let i = 0; i < n; i++) {
      const el = dishEls.current[i]
      if (!el) continue
      const a = (i * step + r) * TAU
      const c = Math.cos(a)
      const f = Math.pow(Math.max(0, c), 10) // 1 at the front, ~0 elsewhere
      const sc = (0.7 + 0.3 * (c + 1) / 2) * (1 + f * 0.12)
      el.style.transform = `translate3d(${(R * Math.sin(a)).toFixed(2)}px,${(R * K * c).toFixed(2)}px,0) scale(${sc.toFixed(4)})`
      el.style.zIndex = String(200 + Math.round(c * 100))
      if (liftEls.current[i]) liftEls.current[i].style.transform = `translateY(${(-f * W * 0.012).toFixed(2)}px)`
      if (plateEls.current[i]) plateEls.current[i].style.transform = `scaleY(${K}) rotate(${-r}deg)`
      if (topEls.current[i]) topEls.current[i].style.transform = `scaleY(${K}) rotate(${-r}deg)`
    }
    if (disc.current) disc.current.style.transform = `scaleY(${K}) rotate(${-r}deg)`
    const idx = mod(Math.round(-r / step), n)
    // While the intro spin runs, the first dish stays the announced one.
    if (idx !== s.idx && !s.intro) {
      bobEls.current[s.idx]?.classList.remove('pt-bob')
      s.idx = idx
      cb.current.onIndexChange?.(idx)
      serve(idx)
    }
  }

  // The dish reaching the front hops onto the spot, then keeps gently bobbing.
  function serve(i) {
    const s = st.current
    const bob = bobEls.current[i]
    bob?.classList.add('pt-bob')
    if (!s.ready || prefersReducedMotion()) return
    const el = dropEls.current[i]
    if (!el) return
    gsap.killTweensOf(el)
    gsap.fromTo(el, { y: 0, scale: 1 }, {
      keyframes: [
        { y: -geo.current.W * 0.05, scale: 1.06, duration: 0.28, ease: 'power2.out' },
        { y: 0, scale: 1, duration: 0.7, ease: 'bounce.out' },
      ],
      delay: 0.2,
    })
  }

  function schedule() {
    const s = st.current
    s.timer?.kill()
    if (!autoplay || prefersReducedMotion() || !s.started) return
    s.timer = gsap.delayedCall(autoplay / 1000, () => {
      if (s.dragging || !s.visible || document.hidden) return schedule()
      spinTo(Math.round(s.rot / step) * step - step)
    })
  }

  function spinTo(target, duration = 1.35) {
    const s = st.current
    s.tween?.kill()
    s.intro = false
    if (prefersReducedMotion()) {
      s.rot = target
      layout()
      return
    }
    s.tween = gsap.to(s, { rot: target, duration, ease: 'power3.inOut', onUpdate: layout, onComplete: schedule })
  }

  function goTo(i) {
    const s = st.current
    const base = -i * step
    const k = Math.round((s.rot - base) / 360)
    spinTo(base + 360 * k, 1.1 + Math.min(1, Math.abs(s.rot - base - 360 * k) / 360))
  }

  // Measure.
  useLayoutEffect(() => {
    const ro = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width)))
    ro.observe(box.current)
    return () => ro.disconnect()
  }, [])

  useLayoutEffect(() => {
    if (W) layout()
  }, [W])

  // Parents steer the table imperatively (arrows, lists). The index only ever
  // flows out through onIndexChange, so there is no prop echo to fight with.
  useImperativeHandle(ref, () => ({
    goTo: (i) => st.current.started && goTo(mod(i, n)),
    step: (d) => st.current.started && goTo(mod(st.current.idx + d, n)),
  }))

  // Entrance: wait for the preloader (if any) and for the table to be on screen,
  // then spin it up and drop every dish onto its plate.
  useEffect(() => {
    const s = st.current
    const reduced = prefersReducedMotion()
    if (!reduced) gsap.set(dropEls.current, { opacity: 0, y: -60 })
    let alive = true
    let io
    const begin = () => {
      if (!alive || s.started) return
      s.started = true
      bobEls.current[s.idx]?.classList.add('pt-bob')
      if (reduced) return
      // One full turn: the first dish is in front when it starts and when it stops.
      const target = s.rot
      s.rot = target + 360
      s.intro = true
      layout()
      s.tween = gsap.to(s, { rot: target, duration: 2.8, ease: 'expo.out', onUpdate: layout, onComplete: () => { s.intro = false; layout(); schedule() } })
      gsap.to(dropEls.current, { opacity: 1, y: 0, duration: 0.9, ease: 'bounce.out', stagger: 0.07, delay: 0.25, onComplete: () => (s.ready = true) })
    }
    Promise.resolve(waitFor).then(() => {
      if (!alive) return
      io = new IntersectionObserver(([e]) => {
        s.visible = e.isIntersecting
        if (e.isIntersecting) begin()
      }, { threshold: 0.25 })
      io.observe(box.current)
    })
    const onVis = () => { if (!document.hidden) schedule() }
    document.addEventListener('visibilitychange', onVis)
    return () => {
      alive = false
      io?.disconnect()
      s.tween?.kill()
      s.timer?.kill()
      gsap.killTweensOf(dropEls.current)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  // Drag to turn the table.
  function onPointerDown(e) {
    if (e.button !== 0 || !st.current.started) return
    const s = st.current
    const x0 = e.clientX
    const rot0 = s.rot
    let last = x0
    let lastT = performance.now()
    let v = 0
    let moved = false
    s.dragged = false
    const move = (ev) => {
      const dx = ev.clientX - x0
      if (!moved && Math.abs(dx) < 6) return
      if (!moved) {
        moved = true
        s.dragging = true
        s.intro = false
        s.tween?.kill()
        s.timer?.kill()
      }
      const now = performance.now()
      v = (ev.clientX - last) / Math.max(1, now - lastT)
      last = ev.clientX
      lastT = now
      s.rot = rot0 + (dx / Math.max(1, geo.current.W)) * 220
      layout()
    }
    const up = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
      s.dragging = false
      if (!moved) return
      s.dragged = true
      setTimeout(() => (s.dragged = false), 0)
      const fling = (v * 180 * 220) / Math.max(1, geo.current.W)
      spinTo(Math.round((s.rot + fling) / step) * step, 0.9)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
  }

  function onDishClick(i) {
    const s = st.current
    if (s.dragged || !s.started) return
    if (i === s.idx) cb.current.onFrontClick?.(i)
    else goTo(i)
  }

  function onKeyDown(e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(mod(st.current.idx + 1, n)) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(mod(st.current.idx - 1, n)) }
  }

  const dark = marble === 'dark'
  return (
    <div
      ref={box}
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      className={`relative cursor-grab touch-pan-y select-none outline-none active:cursor-grabbing ${className}`}
      style={{ height: W ? Oy + W * K * 0.5 + W * 0.42 : undefined, aspectRatio: W ? undefined : '1 / 1' }}
    >
      {W > 0 && (
        <>
          {/* floor shadow + pedestal */}
          <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-[50%]" style={{ top: Oy + W * 0.5, width: W * 0.85, height: W * 0.2, background: 'radial-gradient(closest-side, rgba(0,0,0,.6), transparent)' }} />
          <div className={`pt-column pointer-events-none absolute left-1/2 -translate-x-1/2 ${dark ? 'pt-column--dark' : ''}`} style={{ top: Oy, width: W * 0.15, height: W * 0.5 }} />
          <div className="pointer-events-none absolute left-1/2 -translate-x-1/2" style={{ top: Oy + W * 0.5 - W * 0.04, width: W * 0.3, height: W * 0.3 * K + W * 0.03 }}>
            <div className={`absolute inset-x-0 bottom-0 rounded-[50%] ${dark ? 'bg-[#0d0b0a]' : 'bg-[#a89a86]'}`} style={{ height: W * 0.3 * K }} />
            <div className="pt-gold absolute inset-x-0 rounded-[50%]" style={{ top: 0, height: W * 0.3 * K }} />
            <div className="absolute inset-x-[2%] rounded-[50%]" style={{ top: W * 0.004, height: W * 0.3 * K - W * 0.008, background: `url(${BASE}images/platter/marble-${marble}.webp) center/cover` }} />
          </div>

          {/* table edge (thickness), gold lip, then the marble top */}
          <div className={`pointer-events-none absolute left-0 rounded-[50%] ${dark ? 'pt-edge--dark' : 'pt-edge'}`} style={{ top: Oy - (W * K) / 2 + T, width: W, height: W * K }} />
          <div className="pt-gold pointer-events-none absolute left-0 rounded-[50%]" style={{ top: Oy - (W * K) / 2 + T * 0.32, width: W, height: W * K }} />
          <div
            ref={disc}
            className="pointer-events-none absolute left-0 rounded-full"
            style={{
              top: Oy - W / 2,
              width: W,
              height: W,
              background: `url(${BASE}images/platter/marble-${marble}.webp) center/cover`,
              boxShadow: `inset 0 0 0 ${W * 0.006}px rgba(214,176,106,.85), inset 0 0 ${W * 0.06}px rgba(0,0,0,${dark ? 0.6 : 0.18})`,
              willChange: 'transform',
            }}
          >
            {/* raised inner turntable with the house mark */}
            <div className="absolute rounded-full" style={{ inset: '31%', background: `url(${BASE}images/platter/marble-${marble}.webp) 30% 60%/260% auto`, boxShadow: `0 ${W * 0.012}px ${W * 0.02}px rgba(0,0,0,.35), inset 0 0 0 ${W * 0.004}px rgba(214,176,106,.9)` }}>
              <svg viewBox="0 0 100 100" className={`absolute inset-[12%] ${dark ? 'text-[#d6b06a]/70' : 'text-[#8a6a35]/55'}`} aria-hidden="true">
                <defs><path id={`pt-ring-${marble}`} d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
                <text className="fill-current font-mono text-[7.6px] uppercase tracking-[0.42em]"><textPath href={`#pt-ring-${marble}`}>GRILL X · by AW · flame grilled · Lahore ·</textPath></text>
                <image href={`${BASE}images/brand/grillx-emblem.webp`} x="29" y="29" width="42" height="42" />
              </svg>
            </div>
          </div>
          {/* fixed lighting over the spinning marble */}
          <div className="pointer-events-none absolute left-0 rounded-[50%]" style={{ top: Oy - (W * K) / 2, width: W, height: W * K, background: `radial-gradient(60% 70% at 35% 25%, rgba(255,255,255,${dark ? 0.1 : 0.32}), transparent 60%), radial-gradient(90% 90% at 50% 120%, rgba(0,0,0,.28), transparent 60%)` }} />

          {/* dishes */}
          <div className="absolute left-1/2" style={{ top: Oy, width: 0, height: 0 }}>
            {dishes.map((d, i) => (
              <button
                key={d.key}
                type="button"
                tabIndex={-1}
                aria-label={d.label}
                ref={(el) => (dishEls.current[i] = el)}
                onClick={() => onDishClick(i)}
                className="absolute block"
                style={{ left: -P / 2, top: -P / 2, width: P, height: P, willChange: 'transform' }}
              >
                <span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 rounded-[50%]" style={{ width: P * 1.08, height: P * K * 1.15, marginTop: -P * K * 0.42, background: 'radial-gradient(closest-side, rgba(0,0,0,.55), transparent)' }} />
                <span ref={(el) => (plateEls.current[i] = el)} className={`pt-plate pt-plate--${d.plate || 'white'} absolute inset-0 rounded-full`}>
                </span>
                {d.kind === 'photo' && (() => {
                  // A flat dish (pizza) sits a little above its board: a crust edge
                  // underneath, a soft shadow on the board, and the disc on top.
                  const sz = P * (1 - 2 * (d.inset ?? 13) / 100)
                  const lift = P * 0.05
                  return (
                    <span className="pointer-events-none absolute inset-0" style={{ top: -lift }}>
                      <span ref={(el) => (dropEls.current[i] = el)} className="absolute inset-0 block" style={{ filter: `drop-shadow(0 ${lift * 0.7}px ${lift * 0.6}px rgba(0,0,0,.55))` }}>
                        <span ref={(el) => (liftEls.current[i] = el)} className="absolute inset-0 block">
                          <span className="absolute rounded-[50%]" style={{ left: (P - sz) / 2, width: sz, top: P / 2 - (sz * K) / 2 + lift * 0.42, height: sz * K, background: 'linear-gradient(#a8692f, #5a3214)' }} />
                          <span ref={(el) => (topEls.current[i] = el)} className="absolute inset-0 block">
                            <img src={BASE + d.img} alt={d.label || ''} draggable="false" loading="lazy" decoding="async" className="absolute max-w-none rounded-full object-cover" style={{ left: (P - sz) / 2, top: (P - sz) / 2, width: sz, height: sz }} />
                          </span>
                        </span>
                      </span>
                    </span>
                  )
                })()}
                {d.kind !== 'photo' && (
                  <span className="pointer-events-none absolute" style={{ width: F * (d.size || 1), left: (P - F * (d.size || 1)) / 2, bottom: P / 2 - P * K * 0.32 - (d.seat || 0) * F }}>
                    <span ref={(el) => (dropEls.current[i] = el)} className="block">
                      <span ref={(el) => (liftEls.current[i] = el)} className="block">
                        <span ref={(el) => (bobEls.current[i] = el)} className="block origin-bottom">
                          <img src={BASE + d.img} alt={d.label || ''} draggable="false" loading={i < 3 ? 'eager' : 'lazy'} decoding="async" className="block w-full" style={{ WebkitMaskImage: d.mask || FADE, maskImage: d.mask || FADE }} />
                        </span>
                      </span>
                    </span>
                  </span>
                )}
              </button>
            ))}

            {/* layer anchored on the front plate (particles, steam) */}
            {front && (
              <div className="pointer-events-none absolute" style={{ left: 0, top: R * K, zIndex: 400 }}>
                {front({ P, F, W, K })}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
})

export default Platter
