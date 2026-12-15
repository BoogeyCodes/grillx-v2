import { useEffect, useRef, useState } from 'react'

const BASE = import.meta.env.BASE_URL
const STEP_MS = 4200

const steps = [
  { n: '01', t: 'Fired up', d: 'The grill is lit and screaming hot before the first order lands.', img: 'images/food/steak.webp' },
  { n: '02', t: 'Seared', d: 'Patties, fillets and steaks hit the flame for that charred, smoky edge.', img: 'images/food/grilledchicken.webp' },
  { n: '03', t: 'Stacked', d: 'Buns toasted, sauces on, everything layered high and tight.', img: 'images/food/burger.webp' },
  { n: '04', t: 'Baked', d: 'Pizzas loaded edge to edge and pulled out bubbling.', img: 'images/food/pizza.webp' },
  { n: '05', t: 'Served hot', d: 'Straight from the pass to your table, or packed for the road.', img: 'images/food/fries.webp' },
]

/**
 * "From flame to table": five panels side by side, all on screen at once.
 * The active one opens wide with its photo and story; the rest are slim
 * ember strips. It walks through the steps by itself while in view; hovering
 * or tapping a strip opens it at once. Nothing slides, nothing pins the page.
 * On phones the same idea stacks vertically.
 */
export default function Process() {
  const root = useRef(null)
  const [active, setActive] = useState(0)
  const [visible, setVisible] = useState(false)
  const [held, setHeld] = useState(false) // a person is pointing at / chose a step

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 })
    io.observe(root.current)
    return () => io.disconnect()
  }, [])

  // Walk through the steps while the section is on screen and nobody is choosing.
  useEffect(() => {
    if (!visible || held) return
    const t = setTimeout(() => setActive((a) => (a + 1) % steps.length), STEP_MS)
    return () => clearTimeout(t)
  }, [active, visible, held])

  const pick = (i) => { setActive(i); setHeld(true) }

  return (
    <section ref={root} className="relative py-20 md:py-28" aria-label="From flame to table, in five steps">
      <div className="mx-auto max-w-6xl px-[max(18px,env(safe-area-inset-left))]">
        <div className="mb-10 grid gap-6 md:mb-14 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <div className="gx-kicker mb-5"><span className="h-px w-10 bg-gx-gold/60" /> From flame to table</div>
            <h2 className="font-elegant text-[clamp(2.6rem,5.6vw,5rem)] leading-[0.95] text-gx-cream">
              Five steps.
              <br />
              <em className="text-gx-gold-light">Zero</em> shortcuts.
            </h2>
          </div>
          <p className="max-w-[34ch] text-gx-muted md:text-right">Every plate on the line goes through the same fire. Pick a step, or let it walk you from the grill to your table.</p>
        </div>

        <div
          className="flex h-[620px] flex-col gap-2.5 md:h-[520px] md:flex-row md:gap-3"
          onMouseLeave={() => setHeld(false)}
          role="tablist"
          aria-orientation="horizontal"
        >
          {steps.map((s, i) => {
            const on = i === active
            return (
              <button
                key={s.n}
                type="button"
                role="tab"
                aria-selected={on}
                aria-label={`Step ${s.n}: ${s.t}. ${s.d}`}
                onClick={() => pick(i)}
                onMouseEnter={() => pick(i)}
                onFocus={() => pick(i)}
                className={`group relative min-h-0 min-w-0 overflow-hidden rounded-[22px] border text-left transition-[flex-grow,border-color] duration-700 ease-[cubic-bezier(.16,1,.3,1)] md:rounded-[26px] ${
                  on ? 'flex-[6] border-gx-gold/40' : 'flex-[1] border-white/10 hover:border-white/25'
                }`}
              >
                <img
                  src={BASE + s.img}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 h-full w-full object-cover transition duration-[900ms] ease-out ${on ? 'scale-100 opacity-100' : 'scale-110 opacity-35 grayscale-[60%]'}`}
                />
                <span className={`absolute inset-0 transition-colors duration-700 ${on ? 'bg-gradient-to-t from-black/90 via-black/25 to-black/10' : 'bg-[#0c0a09]/70'}`} />

                {/* collapsed strip: number + title (vertical on desktop) */}
                <span className={`absolute inset-0 flex items-center gap-4 px-5 transition-opacity duration-300 md:flex-col md:justify-between md:px-0 md:py-6 ${on ? 'pointer-events-none opacity-0' : 'opacity-100 delay-200'}`}>
                  <span className="font-elegant text-3xl italic text-gx-gold md:text-4xl">{s.n}</span>
                  <span className="font-chunk text-xl font-black uppercase tracking-wide text-gx-cream/90 md:[writing-mode:vertical-rl] md:rotate-180 md:text-2xl">{s.t}</span>
                </span>

                {/* open panel: the story */}
                <span className={`absolute inset-x-0 bottom-0 p-6 transition-all duration-500 md:p-8 ${on ? 'translate-y-0 opacity-100 delay-300' : 'pointer-events-none translate-y-6 opacity-0'}`}>
                  <span className="flex items-baseline gap-3">
                    <span className="font-elegant text-5xl italic leading-none text-gx-gold md:text-6xl">{s.n}</span>
                    <span className="font-chunk text-3xl font-black text-gx-cream md:text-5xl">{s.t}</span>
                  </span>
                  <span className="mt-3 block max-w-[38ch] text-sm leading-relaxed text-gx-cream/80 md:text-base">{s.d}</span>
                  {/* ember timer for the auto-walk */}
                  <span className="mt-5 block h-[2px] w-full max-w-[260px] overflow-hidden rounded-full bg-white/15">
                    {on && visible && !held && (
                      <span key={active} className="block h-full origin-left bg-gradient-to-r from-gx-red to-gx-gold" style={{ animation: `ph-timer ${STEP_MS}ms linear both` }} />
                    )}
                  </span>
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
