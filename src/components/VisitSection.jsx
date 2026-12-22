import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, prefersReducedMotion } from '../lib/gsapSetup.js'
import { brand, branches } from '../data/menu.js'

const b = branches[0]
const mapQuery = encodeURIComponent('Grill X, Rose Commercial, Park View City, Lahore')

/** Address, hours, call/WhatsApp and a lazy map. Used on the home page and /visit. */
export default function VisitSection({ heading = true }) {
  const root = useRef(null)
  const [map, setMap] = useState(false)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.from('[data-visit-line]', {
        yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.1,
        scrollTrigger: { trigger: root.current, start: 'top 75%' },
      })
      gsap.from('[data-visit-fade]', {
        opacity: 0, y: 30, duration: 0.8, ease: 'power3.out', stagger: 0.1,
        scrollTrigger: { trigger: root.current, start: 'top 70%' },
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="visit" className="relative overflow-hidden py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-[max(18px,env(safe-area-inset-left))] lg:grid-cols-[1fr_1.05fr] lg:items-center">
        <div>
          {heading && (
            <>
              <div className="gx-kicker mb-5"><span className="h-px w-10 bg-gx-gold/60" /> Find us</div>
              <h2 className="font-elegant text-[clamp(3rem,7vw,6rem)] leading-[0.92] text-gx-cream">
                <span className="-mb-[0.18em] block overflow-hidden pb-[0.18em] pr-[0.1em]"><span data-visit-line className="block">Come</span></span>
                <span className="-mb-[0.18em] block overflow-hidden pb-[0.18em] pr-[0.1em]"><span data-visit-line className="block italic text-gx-gold-light">hungry.</span></span>
              </h2>
            </>
          )}

          <dl className="mt-10 grid gap-8 sm:grid-cols-2">
            <div data-visit-fade>
              <dt className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-gx-muted">Address</dt>
              <dd className="mt-2 font-elegant text-2xl leading-snug text-gx-cream">{b.address}</dd>
            </div>
            <div data-visit-fade>
              <dt className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-gx-muted">Hours</dt>
              <dd className="mt-2 font-elegant text-2xl leading-snug text-gx-cream">{brand.timing}</dd>
            </div>
            <div data-visit-fade>
              <dt className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-gx-muted">Call</dt>
              <dd className="mt-2 font-elegant text-2xl text-gx-cream">
                <a href={`tel:${brand.phoneRaw}`} className="block transition-colors hover:text-gx-gold">{brand.phone}</a>
                <a href={`tel:${brand.phone2Raw}`} className="block transition-colors hover:text-gx-gold">{brand.phone2}</a>
              </dd>
            </div>
            <div data-visit-fade>
              <dt className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-gx-muted">WhatsApp</dt>
              <dd className="mt-2 font-elegant text-2xl text-gx-cream"><a href={`https://wa.me/${brand.whatsapp}`} target="_blank" rel="noreferrer" className="transition-colors hover:text-gx-gold">{brand.whatsappDisplay}</a></dd>
            </div>
          </dl>

          <div data-visit-fade className="mt-10 flex flex-wrap gap-3">
            <a href={`tel:${brand.phoneRaw}`} className="gx-btn"><span className="gx-sheen" />Call to order</a>
            <a href={`https://wa.me/${brand.whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/50 px-6 py-3 font-mono text-[0.66rem] uppercase tracking-[0.25em] text-[#25D366] transition-colors hover:bg-[#25D366] hover:text-white">
              WhatsApp us
            </a>
            <a href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noreferrer" className="gx-pill self-center">Directions ↗</a>
          </div>
        </div>

        <div data-visit-fade className="relative aspect-[4/3] overflow-hidden rounded-[28px] border border-white/10 bg-gx-panel">
          {map ? (
            <iframe
              title="Grill X on the map"
              src={`https://maps.google.com/maps?q=${mapQuery}&z=15&output=embed`}
              className="h-full w-full border-0"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          ) : (
            // Map facade: Google Maps is heavy, so it only loads when asked for.
            <button type="button" onClick={() => setMap(true)} className="group absolute inset-0 grid place-items-center bg-[linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)] bg-[size:36px_36px]">
              <span className="flex flex-col items-center gap-4">
                <span className="relative grid h-16 w-16 place-items-center rounded-full bg-gx-red text-white shadow-[0_0_0_10px_rgba(255,90,31,.15),0_0_0_22px_rgba(255,90,31,.07)] transition-transform duration-500 group-hover:scale-110">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" /></svg>
                </span>
                <span className="font-elegant text-2xl text-gx-cream">Rose Block, Park View City</span>
                <span className="gx-pill">Show the map</span>
              </span>
            </button>
          )}
          <div className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-inset ring-gx-gold/20" />
        </div>
      </div>
    </section>
  )
}
