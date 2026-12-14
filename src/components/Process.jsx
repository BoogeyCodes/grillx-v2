import { useRef } from 'react'

const BASE = import.meta.env.BASE_URL

const steps = [
  { n: '01', t: 'Fired up', d: 'The grill is lit and screaming hot before the first order lands.', img: 'images/food/steak.webp' },
  { n: '02', t: 'Seared', d: 'Patties, fillets and steaks hit the flame for that charred, smoky edge.', img: 'images/food/grilledchicken.webp' },
  { n: '03', t: 'Stacked', d: 'Buns toasted, sauces on, everything layered high and tight.', img: 'images/food/burger.webp' },
  { n: '04', t: 'Baked', d: 'Pizzas loaded edge to edge and pulled out bubbling.', img: 'images/food/pizza.webp' },
  { n: '05', t: 'Served hot', d: 'Straight from the pass to your table, or packed for the road.', img: 'images/food/fries.webp' },
]

/** A native swipeable row of steps. It never pins the page: scrolling down
 *  always moves the page, and the row scrolls sideways on its own. */
export default function Process() {
  const root = useRef(null)
  const track = useRef(null)

  return (
    <section ref={root} className="relative overflow-hidden py-16 md:py-24">
      <div ref={track} className="no-scrollbar flex snap-x snap-mandatory items-stretch gap-6 overflow-x-auto px-[max(18px,4vw)] md:gap-10">
        <div className="flex w-[78vw] shrink-0 flex-col justify-center pr-6 snap-start md:w-[34vw]">
          <div className="mb-5 flex items-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.35em] text-gx-muted">
            <span className="h-px w-10 bg-gx-gold/60" /> From flame to table
          </div>
          <h2 className="font-elegant text-[clamp(2.6rem,5.2vw,5rem)] leading-[0.95] text-gx-cream">
            Five steps.
            <br />
            <em className="text-gx-gold-light">Zero</em> shortcuts.
          </h2>
          <p className="mt-5 max-w-[36ch] text-gx-muted">Every plate on the line goes through the same fire. Swipe along and follow one from the grill to you →</p>
        </div>

        {steps.map((s) => (
          <article key={s.n} className="group relative w-[78vw] shrink-0 overflow-hidden rounded-[28px] border border-white/10 snap-start md:w-[26vw]">
            <div className="aspect-[3/4] overflow-hidden">
              <img data-card-img src={BASE + s.img} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <div className="flex items-baseline gap-3">
                <span className="font-elegant text-4xl italic text-gx-gold">{s.n}</span>
                <h3 className="font-chunk text-3xl font-black text-gx-cream">{s.t}</h3>
              </div>
              <p className="mt-2 max-w-[30ch] text-sm text-gx-cream/75">{s.d}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
