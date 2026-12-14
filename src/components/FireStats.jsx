import { useEffect, useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, prefersReducedMotion } from '../lib/gsapSetup.js'
import { categories, totalDishes } from '../data/menu.js'

const stats = [
  { value: totalDishes, label: 'dishes on the menu' },
  { value: categories.length, label: 'sections, burgers to steaks' },
  { value: 3, suffix: ' AM', label: 'kitchen open till' },
]

/** Embers rising behind a big "Fire does the talking" statement and counters
 *  that roll up when they scroll into view. */
export default function FireStats() {
  const root = useRef(null)
  const canvas = useRef(null)

  useGSAP(
    () => {
      const nums = gsap.utils.toArray('[data-num]')
      if (prefersReducedMotion()) return
      nums.forEach((el) => {
        const end = Number(el.dataset.num)
        const o = { v: 0 }
        gsap.to(o, {
          v: end, duration: 1.8, ease: 'power3.out',
          onUpdate: () => (el.textContent = Math.round(o.v)),
          scrollTrigger: { trigger: el, start: 'top 85%' },
        })
      })
      gsap.from('[data-fire-line]', {
        yPercent: 110, stagger: 0.12, duration: 1, ease: 'expo.out',
        scrollTrigger: { trigger: root.current, start: 'top 70%' },
      })
    },
    { scope: root },
  )

  // Embers, only animated while the section is on screen.
  useEffect(() => {
    const c = canvas.current
    const ctx = c.getContext('2d')
    const DPR = Math.min(window.devicePixelRatio || 1, 2)
    let w, h, raf = 0, running = false
    let parts = []
    const spawn = (bottom) => ({
      x: Math.random() * w, y: bottom ? h + 10 : Math.random() * h,
      r: (0.6 + Math.random() * 2.2) * DPR, vy: (0.4 + Math.random() * 1.3) * DPR,
      vx: (Math.random() - 0.5) * 0.4 * DPR, a: 0.4 + Math.random() * 0.6, t: Math.random() * 6,
    })
    const size = () => {
      w = c.width = c.offsetWidth * DPR
      h = c.height = c.offsetHeight * DPR
      parts = Array.from({ length: Math.min(90, Math.round((w * h) / (14000 * DPR * DPR))) }, () => spawn(false))
    }
    // Pre-render one glowing ember; drawing a bitmap is far cheaper than shadowBlur.
    const sprite = document.createElement('canvas')
    sprite.width = sprite.height = 32
    const sc = sprite.getContext('2d')
    const g = sc.createRadialGradient(16, 16, 0, 16, 16, 16)
    g.addColorStop(0, 'rgba(255,220,150,1)')
    g.addColorStop(0.25, 'rgba(255,140,50,.9)')
    g.addColorStop(1, 'rgba(255,90,31,0)')
    sc.fillStyle = g
    sc.fillRect(0, 0, 32, 32)
    const frame = () => {
      ctx.clearRect(0, 0, w, h)
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i]
        p.y -= p.vy
        p.t += 0.03
        p.x += p.vx + Math.sin(p.t) * 0.3
        ctx.globalAlpha = Math.max(0, p.a * Math.min(1, p.y / (h * 0.7)))
        const d = p.r * 6
        ctx.drawImage(sprite, p.x - d / 2, p.y - d / 2, d, d)
        if (p.y < -10) parts[i] = spawn(true)
      }
      if (running) raf = requestAnimationFrame(frame)
    }
    size()
    if (prefersReducedMotion()) { frame(); return }
    const io = new IntersectionObserver(([e]) => {
      running = e.isIntersecting
      cancelAnimationFrame(raf)
      if (running) raf = requestAnimationFrame(frame)
    })
    io.observe(c)
    window.addEventListener('resize', size)
    return () => { io.disconnect(); cancelAnimationFrame(raf); window.removeEventListener('resize', size) }
  }, [])

  return (
    <section ref={root} className="relative overflow-hidden bg-[radial-gradient(120%_80%_at_50%_110%,rgba(255,90,31,.28),transparent_60%),#080605] py-24 md:py-36">
      <canvas ref={canvas} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-[max(18px,env(safe-area-inset-left))] md:grid-cols-[1.1fr_1fr] md:items-end">
        <div>
          <div className="mb-5 flex items-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.35em] text-gx-muted">
            <span className="h-px w-10 bg-gx-gold/60" /> Open flame
          </div>
          <h2 className="font-elegant text-[clamp(3rem,7.5vw,6.6rem)] leading-[0.92] text-gx-cream">
            <span className="-mb-[0.18em] block overflow-hidden pb-[0.18em] pr-[0.1em]"><span data-fire-line className="block">Fire does</span></span>
            <span className="-mb-[0.18em] block overflow-hidden pb-[0.18em] pr-[0.1em]"><span data-fire-line className="block">the <em className="text-gx-gold-light">talking.</em></span></span>
          </h2>
          <p className="mt-6 max-w-[40ch] text-gx-muted">Burgers, steaks and wings that meet a real flame. You can taste the difference in the first bite.</p>
        </div>
        <dl className="grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="gx-word whitespace-nowrap font-chunk text-[clamp(2.6rem,6vw,5rem)] font-black leading-none tabular-nums">
                <span data-num={s.value}>{s.value}</span>
                {s.suffix && <span className="text-[0.45em]">{s.suffix}</span>}
              </dd>
              <p className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.22em] text-gx-muted">{s.label}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
