import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import { gsap, prefersReducedMotion } from '../lib/gsapSetup.js'
import RevealText from './RevealText.jsx'

const BASE = import.meta.env.BASE_URL

export default function Hero() {
  const heroRef = useRef(null)
  const imgRef = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion() || !imgRef.current) return
      // Parallax drift on the hero dish (UI/UX Pro Max "Parallax Scroll")
      gsap.to(imgRef.current, {
        yPercent: -14,
        ease: 'none',
        scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: 0.5 },
      })
    },
    { scope: heroRef },
  )

  return (
    <section id="top" ref={heroRef} className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-[max(18px,env(safe-area-inset-left))] pb-10 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:pb-16 lg:pt-14">
        {/* Copy */}
        <div className="relative z-10 animate-fade-up">
          <span className="inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.3em] text-gx-gold">
            <span className="h-2 w-2 animate-glow rounded-full bg-gx-red shadow-[0_0_12px_#ff5a1f]" />
            Flame-Grilled · Est. Park View City
          </span>
          <p className="mt-5 font-serif text-xl italic text-gx-gold-light sm:text-2xl">The art of flame-grilling,</p>
          <RevealText as="h1" className="font-display text-[clamp(4.5rem,16vw,9.5rem)] uppercase leading-[0.8] tracking-wide text-gx-cream">
            Grill
            <span className="bg-gradient-to-br from-gx-gold-light via-gx-red to-gx-red-deep bg-clip-text text-transparent">&nbsp;X</span>
          </RevealText>
          <p className="mt-5 max-w-[46ch] font-body text-lg leading-relaxed text-gx-muted">
            Where great food meets great moments. Hand-crafted burgers, sizzling steaks and
            stone-baked pizzas — grilled over flame and served hot in the heart of Park View City.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link to="/menu" className="gx-btn"><span className="gx-sheen" />Explore the Menu →</Link>
            <a href="#bestsellers" className="gx-btn-ghost">🔥 Best Sellers</a>
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 font-serif text-sm italic text-gx-muted">
            {['Burgers', 'Steaks', 'Pizza', 'Wraps', 'Wings', 'Pasta'].map((t, i) => (
              <span key={t} className="flex items-center gap-5">
                {i > 0 && <span className="text-gx-red not-italic">✦</span>}
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Burger emerging from smoke */}
        <div className="relative min-h-[360px]">
          <div className="absolute left-1/2 top-1/2 aspect-square w-[88%] -translate-x-1/2 -translate-y-1/2 animate-glow rounded-full bg-[radial-gradient(circle,rgba(255,90,31,.42),transparent_62%)] blur-[46px]" />
          <div ref={imgRef} className="relative animate-floaty">
            <img
              src={BASE + 'images/food/hero.webp'}
              alt="Grill X flame-grilled burger"
              className="mx-auto w-[min(440px,92%)] object-contain drop-shadow-[0_40px_60px_rgba(0,0,0,.7)]"
              style={{
                WebkitMaskImage: 'radial-gradient(72% 72% at 50% 42%, #000 56%, transparent 100%)',
                maskImage: 'radial-gradient(72% 72% at 50% 42%, #000 56%, transparent 100%)',
              }}
            />
          </div>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-gx-gold/30 bg-gx-bg/70 px-4 py-1.5 font-display text-sm uppercase tracking-[0.15em] text-gx-gold backdrop-blur">
            🔥 Flame Grilled Daily
          </div>
        </div>
      </div>

      {/* sizzle divider */}
      <div className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-gx-red to-transparent opacity-70" />
    </section>
  )
}
