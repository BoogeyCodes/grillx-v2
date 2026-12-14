import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, prefersReducedMotion } from '../lib/gsapSetup.js'

const rowA = ['Flame-Grilled', 'Smoked Cheddar', 'Toasted Brioche', 'Jalapeño', 'Garlic Mayo', 'Peri Peri']
const rowB = ['Crispy Zinger', 'Sesame Honey', 'Stone-Baked', 'Malai Boti', 'Sweet Chilli', 'Loaded']

const story =
  'Every order starts on an open flame. Burgers stacked high, chicken grilled till it crackles, pizzas pulled bubbling from the oven — made fresh when you order, served hot till 3 AM, right here in Park View City.'

function Row({ words, reverse, rowRef }) {
  const seq = [...words, ...words, ...words]
  return (
    <div className="overflow-hidden py-1">
      <div ref={rowRef} className={`flex w-max items-center gap-8 whitespace-nowrap ${reverse ? '-translate-x-1/3' : ''}`}>
        {seq.map((w, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className={i % 2 ? 'font-elegant text-[clamp(2.4rem,6vw,5rem)] italic text-gx-gold' : 'font-chunk text-[clamp(2.2rem,5.6vw,4.6rem)] font-black text-gx-cream'}>{w}</span>
            <span className="text-2xl text-gx-red">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/** Ingredient ribbons that slide with scroll, then a paragraph that "lights up"
 *  word by word as it passes through the viewport. */
export default function Story() {
  const root = useRef(null)
  const a = useRef(null)
  const b = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const t = { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 0.6 }
      gsap.fromTo(a.current, { xPercent: 0 }, { xPercent: -22, ease: 'none', scrollTrigger: t })
      gsap.fromTo(b.current, { xPercent: -33 }, { xPercent: -11, ease: 'none', scrollTrigger: t })
      gsap.fromTo('[data-w]', { opacity: 0.12 }, {
        opacity: 1, ease: 'none', stagger: 0.1,
        scrollTrigger: { trigger: '[data-story]', start: 'top 80%', end: 'bottom 45%', scrub: true },
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="relative overflow-hidden border-y border-white/5 bg-[#0a0807] py-16 md:py-24">
      <Row words={rowA} rowRef={a} />
      <Row words={rowB} reverse rowRef={b} />

      <div className="mx-auto mt-16 max-w-5xl px-[max(18px,env(safe-area-inset-left))] md:mt-24">
        <div className="mb-6 flex items-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.35em] text-gx-muted">
          <span className="h-px w-10 bg-gx-gold/60" /> The Grill X way
        </div>
        <p data-story className="font-elegant text-[clamp(1.9rem,4.4vw,3.6rem)] leading-[1.12] text-gx-cream">
          {story.split(' ').map((w, i) => (
            <span key={i} data-w className="inline-block pr-[0.25em]">{w}</span>
          ))}
        </p>
      </div>
    </section>
  )
}
