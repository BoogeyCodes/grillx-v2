import { useEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsapSetup.js'
import { finishIntro, lockScroll } from '../lib/smooth.js'
import { platterDishes } from '../data/menu.js'

const BASE = import.meta.env.BASE_URL

// Decided once per page load: show only on the first home-page landing of a visit.
const SHOW = (() => {
  try {
    const onHome = !window.location.hash || window.location.hash === '#/' || window.location.hash === '#'
    const seen = sessionStorage.getItem('gx-intro')
    sessionStorage.setItem('gx-intro', '1')
    return onHome && !seen && !prefersReducedMotion()
  } catch {
    return false
  }
})()

/** Counter 0→100 while the hero cutouts load, a flame-gold line sweeps,
 *  then the curtain lifts. Runs once per page load. */
export default function Preloader() {
  const root = useRef(null)
  const num = useRef(null)
  const line = useRef(null)
  const [gone, setGone] = useState(!SHOW)

  useEffect(() => {
    if (!SHOW) {
      setGone(true)
      finishIntro()
      return
    }
    // Hold exactly one scroll lock and release it exactly once.
    let held = true
    const release = () => { if (held) { held = false; lockScroll(false) } }
    lockScroll(true)
    // Preload the first few cutouts so the hero is ready when the curtain lifts.
    const loads = platterDishes.slice(0, 3).map(
      (d) => new Promise((res) => { const i = new Image(); i.onload = i.onerror = res; i.src = BASE + d.img }),
    )
    const counter = { v: 0 }
    const tl = gsap.timeline({ paused: true })
    tl.to(counter, {
      v: 100, duration: 0.9, ease: 'power2.inOut',
      onUpdate: () => { if (num.current) num.current.textContent = String(Math.round(counter.v)).padStart(2, '0') },
    })
      .to(line.current, { scaleX: 1, duration: 0.4, ease: 'expo.inOut' }, '-=0.15')
      .to(root.current.querySelector('[data-inner]'), { opacity: 0, y: -20, duration: 0.35 })
      .to(root.current, { yPercent: -100, duration: 0.7, ease: 'expo.inOut' })
      .add(() => { release(); finishIntro() }, '-=0.45')
      .add(() => setGone(true))

    let started = false
    const go = () => { if (!started) { started = true; tl.play() } }
    Promise.all(loads).then(go)
    const safety = setTimeout(go, 1200) // never hold the page hostage on slow images
    return () => { clearTimeout(safety); tl.kill(); release() }
  }, [])

  if (gone) return null
  return (
    <div ref={root} className="fixed inset-0 z-[100] grid place-items-center bg-[#0a0807]">
      <div data-inner className="flex flex-col items-center">
        <img src={import.meta.env.BASE_URL + 'images/brand/grillx-logo-dark-960.webp'} alt="GRILLX by AW" className="mb-6 h-14 w-auto animate-glow sm:h-16" />
        <div className="font-chunk text-7xl font-black leading-none text-gx-cream tabular-nums sm:text-8xl">
          <span ref={num}>00</span><span className="align-top text-2xl text-gx-gold">%</span>
        </div>
        <div className="mt-5 font-mono text-[0.62rem] uppercase tracking-[0.45em] text-gx-muted">Firing up the grill</div>
      </div>
      <div ref={line} className="absolute left-0 top-1/2 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-transparent via-gx-gold to-transparent" />
    </div>
  )
}
