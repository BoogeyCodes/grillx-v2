import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import { gsap, prefersReducedMotion } from '../lib/gsapSetup.js'
import VisitSection from '../components/VisitSection.jsx'

const BASE = import.meta.env.BASE_URL

const steps = [
  { n: '01', t: 'Pick your dishes', d: 'Browse the menu and tap anything that looks good. Add extras or a note to each item.' },
  { n: '02', t: 'Check your cart', d: 'Adjust quantities, add a note for the whole order, then hit order.' },
  { n: '03', t: 'Send on WhatsApp', d: 'Enter your name and address and your order opens in WhatsApp, ready to send to us.' },
]

export default function Visit() {
  const root = useRef(null)
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.from('[data-title] > span > span', { yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.1 })
      gsap.from('[data-hero-img]', { scale: 1.2, opacity: 0, duration: 1.4, ease: 'expo.out' })
      gsap.from('[data-step]', {
        opacity: 0, y: 40, duration: 0.8, ease: 'power3.out', stagger: 0.12,
        scrollTrigger: { trigger: '[data-steps]', start: 'top 80%' },
      })
    },
    { scope: root },
  )

  return (
    <div ref={root}>
      <section className="relative overflow-hidden pb-6 pt-14 md:pt-20">
        <div className="mx-auto grid max-w-6xl items-end gap-10 px-[max(18px,env(safe-area-inset-left))] md:grid-cols-[1.1fr_1fr]">
          <div>
            <nav className="gx-kicker mb-5">
              <Link to="/" className="transition-colors hover:text-gx-gold">Home</Link><span className="text-gx-red">/</span><span className="text-gx-gold-light">Visit</span>
            </nav>
            <h1 data-title className="font-elegant text-[clamp(3.6rem,10vw,8.5rem)] leading-[0.88] text-gx-cream">
              <span className="-mb-[0.18em] block overflow-hidden pb-[0.18em] pr-[0.1em]"><span className="block">Pull up</span></span>
              <span className="-mb-[0.18em] block overflow-hidden pb-[0.18em] pr-[0.1em]"><span className="block">a <em className="text-gx-gold-light">chair.</em></span></span>
            </h1>
            <p className="mt-6 max-w-[42ch] text-gx-muted">Dine in at Rose Block, Park View City, or order from home. The kitchen stays open till 3 AM, every day.</p>
          </div>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[480px] overflow-hidden rounded-[28px] border border-white/10 md:mr-0">
            <img data-hero-img src={BASE + 'images/food/restaurant.webp'} alt="Inside GRILLX by AW: the lit sign over the yellow counter, with diners at the tables" className="h-full w-full object-cover" width="960" height="1200" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <span className="absolute bottom-5 left-5 font-mono text-[0.62rem] uppercase tracking-[0.3em] text-gx-cream">Open daily · till 3 AM</span>
          </div>
        </div>
      </section>

      <VisitSection />

      <section data-steps className="border-t border-white/5 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-[max(18px,env(safe-area-inset-left))]">
          <div className="gx-kicker mb-5"><span className="h-px w-10 bg-gx-gold/60" /> Ordering from home</div>
          <h2 className="font-elegant text-[clamp(2.6rem,6vw,5rem)] leading-[0.95] text-gx-cream">Three taps <em className="text-gx-gold-light">to dinner.</em></h2>
          <ol className="mt-12 grid gap-5 md:grid-cols-3">
            {steps.map((s) => (
              <li key={s.n} data-step className="rounded-[24px] border border-white/10 bg-[#120e0c] p-7">
                <span className="font-elegant text-5xl italic text-gx-gold">{s.n}</span>
                <h3 className="mt-4 font-elegant text-3xl text-gx-cream">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gx-muted">{s.d}</p>
              </li>
            ))}
          </ol>
          <Link to="/menu" className="gx-btn mt-12"><span className="gx-sheen" />Start an order →</Link>
        </div>
      </section>
    </div>
  )
}
