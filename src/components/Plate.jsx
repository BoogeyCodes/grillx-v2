import { forwardRef } from 'react'
import Ingredient, { particleSets, particleSlots } from './Ingredients.jsx'

const BASE = import.meta.env.BASE_URL

/** The cut-out dish. `live` turns on the idle float (only the visible dish
 *  should animate, everything off-screen stays perfectly still). */
export function Dish({ src, alt, live, eager, className = '', ...rest }) {
  return (
    <div className={`absolute inset-[6%] ${className}`} {...rest}>
      <div className={`h-full w-full ${live ? 'animate-floaty' : ''}`}>
        <img
          src={BASE + src}
          alt={alt}
          className="h-full w-full object-contain"
          style={{ filter: 'drop-shadow(0 34px 34px rgba(0,0,0,.7))' }}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          draggable="false"
        />
      </div>
    </div>
  )
}

/** Ingredients scattered around the dish, gently bobbing while `live`. */
export const Particles = forwardRef(function Particles({ set, live, className = '', ...rest }, ref) {
  const list = (particleSets[set] || particleSets.burger).slice(0, 8)
  return (
    <div ref={ref} className={`pointer-events-none absolute inset-0 ${className}`} {...rest}>
      {list.map((type, k) => {
        const [l, t, size, rot, depth] = particleSlots[k]
        const px = Math.round(size * (0.75 + depth * 0.25))
        return (
          <span key={k} data-p className="absolute" style={{ left: `${l}%`, top: `${t}%`, marginLeft: -px / 2, marginTop: -px / 2 }}>
            <span
              className={`block ${live ? 'animate-bob' : ''}`}
              style={{ animationDelay: `${-k * 0.7}s`, animationDuration: `${5 + (k % 4)}s`, transform: `rotate(${rot}deg)` }}
            >
              <Ingredient type={type} size={px} />
            </span>
          </span>
        )
      })}
    </div>
  )
})

/** Rotating text seal used beside the dish. */
export function Seal({ text = 'Flame grilled · Open till 3 AM ·', className = '' }) {
  return (
    <div className={`h-24 w-24 ${className}`}>
      <svg viewBox="0 0 100 100" className="h-full w-full animate-spin-slow text-gx-gold/80" aria-hidden="true">
        <defs><path id="gx-seal" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
        <text className="fill-current font-mono text-[9.5px] uppercase tracking-[0.32em]"><textPath href="#gx-seal">{text}</textPath></text>
      </svg>
      <span className="absolute inset-0 grid place-items-center text-gx-red">
        <Flame size={22} />
      </span>
    </div>
  )
}

export function Flame({ size = 22, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2c1.8 3 1.2 5-.6 6.8C9.6 10.7 8.7 13.8 10.2 16.5 7.1 15.8 5.3 13.3 5.3 10.4c0-1.2.4-2.3 1.1-3.2C7.5 9.7 9.3 9.6 9.8 7.7 10.3 5.9 9.1 4.6 12 2Zm2.6 7.7c2.2 1.3 3.5 3.6 3.5 6.2a6.1 6.1 0 0 1-12 1.4c1.4 1.3 3.2 1.9 4.9 1.5 3-.6 4.5-3.9 3.6-9.1Z" />
    </svg>
  )
}

/** Cheap cursor parallax: two layers move a few px in opposite directions. */
export function makeParallax(gsap, dishLayer, partsLayer) {
  if (!dishLayer || !partsLayer) return () => {}
  const dx = gsap.quickTo(dishLayer, 'x', { duration: 0.8, ease: 'power3.out' })
  const dy = gsap.quickTo(dishLayer, 'y', { duration: 0.8, ease: 'power3.out' })
  const px = gsap.quickTo(partsLayer, 'x', { duration: 1.1, ease: 'power3.out' })
  const py = gsap.quickTo(partsLayer, 'y', { duration: 1.1, ease: 'power3.out' })
  return (e) => {
    const mx = (e.clientX / window.innerWidth) * 2 - 1
    const my = (e.clientY / window.innerHeight) * 2 - 1
    dx(mx * -10); dy(my * -10); px(mx * 26); py(my * 26)
  }
}
