import { useRef, useState } from 'react'
import { catTheme, fmtPrice } from '../data/menu.js'
import { useItemModal } from '../context/ModalContext.jsx'
import Platter from './Platter.jsx'
import { useMedia } from '../lib/useMedia.js'

const pad = (n) => String(n).padStart(2, '0')
const PLATES = ['black', 'white', 'copper', 'white']
const M = 'images/menu-cut/'
const H = 'images/platter/cut-'
// Hand-picked line-up for each section's table, like the home page: food-only cut-outs,
// no stray boards or cropped edges, at most six so every dish has room on its plate.
// [dish name, image, extras]. Pizzas are top-down discs that lie flat on a board.
const TABLES = {
  burgers: [
    ['Classic Beef Burger', H + 'hero.webp', { seat: 0.2 }],
    ['Bun Plaster', M + 'bun-plaster.webp'],
    ['Texas Chicken Burger', M + 'texas-chicken-burger.webp'],
    ['Shami Burger', M + 'shami-burger.webp', { seat: 0.15 }],
    ['Patty Burger', M + 'patty-burger.webp'],
    ['Zinger Tower Burger', M + 'zinger-tower-burger.webp'],
  ],
  pizza: [
    'Chicken Supreme Pizza', 'Fajita Pizza', 'Grill-X Special Pizza', 'Mexican Pizza', 'Peri Peri Pizza', 'Tikka Pizza', 'Vegetarian Pizza',
  ].map((n) => [n, 'images/table/' + n.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.webp', { kind: 'photo', inset: 8, plate: 'copper' }]),
  steak: [
    ['Chicken Mushroom Steak', M + 'chicken-mushroom-steak.webp'],
    ['Moroccan Chicken Steak', M + 'moroccan-chicken-steak.webp'],
    ['Tarragon Chicken Steak', M + 'tarragon-chicken-steak.webp'],
  ],
  wrap: [
    ['Paratha Roll', M + 'paratha-roll.webp'],
    ['Zinger Shawarma', M + 'zinger-shawarma.webp'],
    ['Chutney Roll', M + 'chutney-roll.webp'],
    ['Nugget Wrap', M + 'nugget-wrap.webp'],
  ],
  sandwich: [
    ['Oven Baked Sandwich', M + 'oven-baked-sandwich.webp'],
    ['Classic Club Sandwich', M + 'club-sandwich-table.webp', { size: 1.3, seat: 0.04 }],
    ['Chicken Sandwich', M + 'chicken-sandwich-table.webp', { size: 1.3, seat: 0.04 }],
  ],
  appetizer: [
    ['Chicken Nuggets with Fries', M + 'chicken-nuggets-with-fries.webp'],
    ['Chicken Tenders with Fries', M + 'chicken-tenders-with-fries.webp'],
    ['Grilled Chicken Wings', M + 'grilled-chicken-wings.webp'],
    ['Sesame Honey Wings', M + 'sesame-honey-wings.webp', { mask: 'linear-gradient(90deg, transparent 0%, #000 14%), linear-gradient(to top, transparent 0%, #000 8%)' }],
  ],
  pasta: [
    ['Penne Arrabiata', H + 'pasta.webp', { mask: 'radial-gradient(52% 56% at 50% 46%, #000 72%, transparent 100%)' }],
    ['Special Crunchy Pasta', M + 'special-crunchy-pasta.webp'],
    ['Fettuccine Alfredo', M + 'fettuccine-alfredo.webp'],
  ],
  fries: [
    ['Masala Fries', H + 'masalafries.webp'],
    ['Garlic Mayo Fries', M + 'garlic-mayo-fries.webp'],
    ['Loaded Fries', M + 'loaded-fries.webp'],
  ],
}

/**
 * "Round the table": the section's own dishes ride a dark marble lazy-susan.
 * The front plate is the one described on the left; tap it to order.
 * Dishes come from the hand-picked TABLES line-up; sections without one
 * (or with fewer than three dishes) skip this block.
 */
export default function CategoryTable({ cat }) {
  const flat = cat.id === 'pizza'
  const picks = (TABLES[cat.id] || [])
    .map(([name, img, extra]) => ({ it: cat.items.find((x) => x.name === name), img, extra }))
    .filter((p) => p.it)
  const items = picks.map((p) => p.it)
  const [idx, setIdx] = useState(0)
  const table = useRef(null)
  const { open } = useItemModal()
  const narrow = useMedia('(max-width: 767px)')
  if (items.length < 3) return null

  const t = catTheme[cat.id]
  const cur = items[idx]
  const add = (it) => open({ id: `${cat.id}-${it.name}`, name: it.name, price: it.price })
  const dishes = picks.map(({ it, img, extra }, i) => ({
    key: it.name, img, kind: 'cut', plate: PLATES[i % PLATES.length], label: `${it.name}, ${fmtPrice(it.price)}`, ...extra,
  }))

  return (
    <section
      aria-label={`${cat.name} on the table`}
      className="relative overflow-hidden border-y border-white/5 py-16 md:py-24"
      style={{ background: `radial-gradient(60% 70% at 70% 55%, rgba(${t.glow},.28), transparent 70%), radial-gradient(40% 50% at 0% 0%, rgba(${t.glow},.12), transparent 70%), ${t.bg}` }}
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-[max(18px,env(safe-area-inset-left))] md:grid-cols-[0.75fr_1.25fr]">
        <div className="relative z-10">
          <div className="gx-kicker mb-4"><span className="h-px w-10 bg-gx-gold/60" /> Round the table</div>
          <h2 className="font-elegant text-[clamp(2.6rem,5.5vw,4.6rem)] leading-[0.92] text-gx-cream">
            Spin the <em style={{ color: t.ink }}>{cat.name.toLowerCase()}</em>.
          </h2>
          <p className="mt-4 hidden max-w-[34ch] text-gx-muted md:block">Drag the table, or tap a plate to bring it round. The one in front is yours with one more tap.</p>

          <div key={idx} className="mt-8 animate-fade-up border-t border-white/10 pt-6">
            <div className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-gx-muted">
              <span className="text-gx-gold">{pad(idx + 1)}</span> / {pad(items.length)} · in front
            </div>
            <h3 className="mt-2 font-elegant text-[2.2rem] leading-none text-gx-cream md:text-[2.8rem]">{cur.name}</h3>
            <div className="mt-4 flex items-center gap-4">
              <span className="font-elegant text-3xl" style={{ color: t.ink }}>{fmtPrice(cur.price)}</span>
              <button type="button" onClick={() => add(cur)} className="rounded-full bg-gx-gold px-5 py-2.5 font-mono text-[0.62rem] uppercase tracking-[0.22em] text-gx-bg transition-colors hover:bg-gx-gold-light">
                Add to order +
              </button>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-3">
            {[['Previous dish', -1, '←'], ['Next dish', 1, '→']].map(([lbl, d, ch]) => (
              <button
                key={lbl}
                type="button"
                aria-label={lbl}
                onClick={() => table.current?.step(d)}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-gx-cream transition-colors hover:border-gx-gold hover:bg-gx-gold hover:text-gx-bg"
              >
                {ch}
              </button>
            ))}
            <div className="ml-2 flex gap-1.5">
              {items.map((it, i) => (
                <button
                  key={it.name}
                  type="button"
                  aria-label={it.name}
                  onClick={() => table.current?.goTo(i)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${i === idx ? 'w-6 bg-gx-gold' : 'w-1.5 bg-white/25 hover:bg-white/50'}`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="order-first -mx-2.5 -mb-6 md:order-none md:mx-0 md:mb-0">
          <Platter
            ref={table}
            dishes={dishes}
            onIndexChange={setIdx}
            onFrontClick={(i) => add(items[i])}
            marble="dark"
            tilt={0.46}
            dishScale={flat ? 1.32 : narrow ? 0.95 : 1}
            autoplay={3600}
            label={`${cat.name}. Drag or use the arrow keys to turn the table.`}
          />
        </div>
      </div>
    </section>
  )
}
