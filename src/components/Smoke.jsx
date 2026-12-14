import { useEffect, useRef } from 'react'

/**
 * Charcoal-grill smoke: soft warm smoke puffs drift and rise and dissipate,
 * with a few glowing embers near the base. Fixed behind all content (z -1).
 * Honors prefers-reduced-motion (renders a single calm frame).
 */
export default function Smoke() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const DPR = Math.min(window.devicePixelRatio || 1, 2)

    let w = 0
    let h = 0
    let puffs = []
    let embers = []
    let raf = 0

    const makePuff = (atBottom) => {
      const r = (120 + Math.random() * 220) * DPR
      return {
        x: Math.random() * w,
        y: atBottom ? h + r * 0.4 : Math.random() * h,
        r,
        vy: (0.12 + Math.random() * 0.3) * DPR,
        vx: (Math.random() - 0.5) * 0.25 * DPR,
        life: 0,
        max: 520 + Math.random() * 480,
        hue: Math.random() < 0.3 ? [120, 92, 70] : [92, 84, 76], // warm greys
      }
    }
    const makeEmber = () => ({
      x: Math.random() * w,
      y: h + Math.random() * 20,
      r: (0.6 + Math.random() * 1.6) * DPR,
      vy: (0.5 + Math.random() * 1.1) * DPR,
      vx: (Math.random() - 0.5) * 0.4 * DPR,
      life: 0,
      max: 120 + Math.random() * 160,
    })

    const build = () => {
      const n = Math.min(26, Math.floor((w * h) / (90000 * DPR * DPR)))
      puffs = Array.from({ length: n }, () => makePuff(false))
      embers = Array.from({ length: Math.min(40, n * 2) }, makeEmber)
    }
    const resize = () => {
      w = canvas.width = Math.floor(window.innerWidth * DPR)
      h = canvas.height = Math.floor(window.innerHeight * DPR)
      canvas.style.width = window.innerWidth + 'px'
      canvas.style.height = window.innerHeight + 'px'
      build()
    }

    const drawPuff = (p) => {
      const t = p.life / p.max
      const alpha = Math.sin(Math.min(1, t) * Math.PI) * 0.16
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r)
      const [r1, g1, b1] = p.hue
      g.addColorStop(0, `rgba(${r1},${g1},${b1},${alpha})`)
      g.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fill()
    }

    const frame = () => {
      ctx.clearRect(0, 0, w, h)
      for (let i = 0; i < puffs.length; i++) {
        const p = puffs[i]
        drawPuff(p)
        if (!reduced) {
          p.y -= p.vy
          p.x += p.vx
          p.r += 0.12 * DPR
          p.life++
          if (p.life > p.max || p.y < -p.r) puffs[i] = makePuff(true)
        }
      }
      for (let i = 0; i < embers.length; i++) {
        const e = embers[i]
        const a = (1 - e.life / e.max) * 0.8
        ctx.beginPath()
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,${120 + Math.random() * 60 | 0},40,${Math.max(0, a).toFixed(3)})`
        ctx.fill()
        if (!reduced) {
          e.y -= e.vy
          e.x += e.vx
          e.vx += (Math.random() - 0.5) * 0.05 * DPR
          e.life++
          if (e.life > e.max) embers[i] = makeEmber()
        }
      }
      if (!reduced) raf = requestAnimationFrame(frame)
    }

    resize()
    frame()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0" style={{ zIndex: -1 }} />
  )
}
