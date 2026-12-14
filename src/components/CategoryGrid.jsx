import { Link } from 'react-router-dom'
import SectionHead from './SectionHead.jsx'
import Reveal from './Reveal.jsx'
import Tilt from './Tilt.jsx'
import FoodIcon from './FoodIcon.jsx'
import { categories, fmtPrice } from '../data/menu.js'

const BASE = import.meta.env.BASE_URL

export default function CategoryGrid() {
  return (
    <section id="menu" className="py-14">
      <div className="mx-auto max-w-6xl px-[max(18px,env(safe-area-inset-left))]">
        <Reveal>
          <SectionHead
            kicker="Explore"
            title="Our"
            highlight="Kitchen"
            sub="Twelve flame-grilled sections — tap any one for its own page, where the dish spins hot off the grill."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => {
            const from = Math.min(...c.items.map((it) => it.price))
            return (
              <Reveal key={c.id} delay={(i % 3) * 70}>
                <Tilt max={10} scale={1.03} className="relative h-full rounded-[22px]">
                  <Link
                    to={`/category/${c.id}`}
                    className="gx-bezel group relative flex h-full min-h-[230px] flex-col overflow-hidden rounded-[22px] border border-gx-red/20 transition duration-300 hover:border-gx-gold/60 hover:shadow-[0_26px_64px_-20px_rgba(255,90,31,.5)]"
                  >
                    <img
                      src={BASE + c.banner}
                      alt={c.name}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="relative z-10 flex h-full flex-col justify-end gap-1 bg-gradient-to-b from-gx-bg/10 via-gx-bg/45 to-gx-bg/95 p-5">
                      <span className="mb-auto flex items-center gap-1.5 self-start rounded-full bg-gx-bg/70 px-3 py-1 text-xs font-bold uppercase tracking-wide text-gx-gold backdrop-blur">
                        <FoodIcon id={c.id} size={15} strokeWidth={1.8} /> {c.items.length} dishes
                      </span>
                      <h3 className="font-display text-3xl uppercase leading-none text-gx-cream drop-shadow">{c.name}</h3>
                      <div className="mt-1 flex items-center justify-between">
                        <span className="font-serif text-sm italic text-gx-gold-light">from {fmtPrice(from)}</span>
                        <span className="inline-flex items-center gap-1 font-display text-sm uppercase tracking-wide text-gx-cream transition group-hover:text-gx-gold">
                          View <span className="transition-transform group-hover:translate-x-1">→</span>
                        </span>
                      </div>
                    </div>
                  </Link>
                </Tilt>
              </Reveal>
            )
          })}
        </div>

        <div className="mt-10 text-center">
          <Link to="/menu" className="gx-btn-ghost">📋 See the full menu on one screen</Link>
        </div>
      </div>
    </section>
  )
}
