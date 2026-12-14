import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, prefersReducedMotion } from '../lib/gsapSetup.js'

/**
 * Scroll-reveal wrapper (GSAP + ScrollTrigger).
 * Preset from UI/UX Pro Max "Scroll Reveal · Standard": y:24, stagger 0.08,
 * power2.out, start 'top 85%', scoped to the container, reduced-motion safe.
 * When the wrapper has multiple children they stagger in; a single child fades up.
 */
export default function Reveal({ children, className = '', delay = 0, stagger = true }) {
  const ref = useRef(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      if (prefersReducedMotion()) {
        gsap.set(el.children, { opacity: 1, y: 0 })
        return
      }
      const targets = stagger && el.children.length > 1 ? el.children : el
      gsap.from(targets, {
        opacity: 0,
        y: 24,
        duration: 0.55,
        delay: delay / 1000,
        stagger: stagger ? 0.08 : 0,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' },
      })
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
