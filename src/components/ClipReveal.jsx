import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, prefersReducedMotion } from '../lib/gsapSetup.js'

const BASE = import.meta.env.BASE_URL

/** A small framed photo that opens up to fill the screen as it comes into
 *  view (played once, never pinning the page), with type surfacing over it. */
export default function ClipReveal() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: 'top 75%', toggleActions: 'play none none none' },
        defaults: { duration: 1.4 },
      })
      tl.fromTo('[data-frame]', { clipPath: 'inset(24% 30% 24% 30% round 32px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'power2.inOut' })
        .fromTo('[data-frame] img', { scale: 1.35 }, { scale: 1, ease: 'power2.inOut' }, 0)
        .fromTo('[data-line]', { yPercent: 120, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.12, ease: 'power3.out', duration: 0.8 }, 0.7)
    },
    { scope: root },
  )

  return (
    <section ref={root} className="relative h-[100svh] overflow-hidden">
      <div data-frame className="absolute inset-0" style={{ clipPath: 'inset(0 0 0 0)' }}>
        <img src={BASE + 'images/food/hero.webp'} alt="A stacked Grill X burger" className="h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/40" />
      </div>
      <div className="absolute inset-x-0 bottom-[12svh] px-[max(18px,6vw)] text-center">
        <div className="overflow-hidden">
          <p data-line className="font-elegant text-[clamp(2.4rem,6vw,5.6rem)] leading-none text-gx-cream">Fresh off the flame.</p>
        </div>
        <div className="overflow-hidden">
          <p data-line className="font-elegant text-[clamp(2.4rem,6vw,5.6rem)] italic leading-tight text-gx-gold-light">Straight to you.</p>
        </div>
      </div>
    </section>
  )
}
