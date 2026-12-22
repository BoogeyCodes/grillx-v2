import { useState } from 'react'
import SectionHead from './SectionHead.jsx'
import Reveal from './Reveal.jsx'
import FoodIcon from './FoodIcon.jsx'
import { categories, fmtPrice, photoOf } from '../data/menu.js'
import { useItemModal } from '../context/ModalContext.jsx'

const BASE = import.meta.env.BASE_URL

export default function Menu() {
  const [active, setActive] = useState(categories[0].id)
  const { open } = useItemModal()
  const cat = categories.find((c) => c.id === active) || categories[0]

  return (
    <section id="menu" className="py-14">
      <div className="mx-auto max-w-6xl px-[max(18px,env(safe-area-inset-left))]">
        <Reveal>
          <SectionHead kicker="À La Carte" title="The" highlight="Menu" sub="Twelve sections, every dish flame-grilled to order. Choose a section to explore." />
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[250px_1fr]">
          {/* Category rail */}
          <aside className="self-start lg:sticky lg:top-24">
            <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar lg:flex-col lg:gap-1.5 lg:overflow-visible">
              {categories.map((c) => {
                const on = c.id === active
                return (
                  <button
                    key={c.id}
                    id={c.id}
                    type="button"
                    onClick={() => setActive(c.id)}
                    className={`flex shrink-0 scroll-mt-24 items-center gap-2.5 rounded-xl px-4 py-2.5 text-left font-display text-lg uppercase tracking-wide transition lg:w-full ${
                      on
                        ? 'bg-gradient-to-r from-gx-red to-gx-red-deep text-white shadow-lg shadow-gx-red/30'
                        : 'border border-gx-red/15 text-gx-muted hover:border-gx-gold/40 hover:text-gx-gold lg:border-transparent lg:hover:bg-gx-panel'
                    }`}
                  >
                    <FoodIcon id={c.id} size={18} strokeWidth={1.8} />
                    {c.name}
                    <span className={`ml-auto hidden text-xs lg:inline ${on ? 'text-white/70' : 'text-gx-muted/60'}`}>{c.items.length}</span>
                  </button>
                )
              })}
            </div>
          </aside>

          {/* Menu panel */}
          <div key={cat.id} className="gx-bezel animate-fade-up overflow-hidden rounded-3xl border border-gx-red/20 bg-[linear-gradient(175deg,#1a1613,#0c0a09)]">
            <div className="relative h-44 overflow-hidden sm:h-52">
              <img src={BASE + cat.banner} alt={cat.name} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-gx-bg via-gx-bg/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                <div>
                  <div className="font-serif text-xs italic text-gx-gold-light">Grill X selection</div>
                  <h3 className="font-display text-4xl uppercase leading-none text-white drop-shadow sm:text-5xl">{cat.name}</h3>
                </div>
                <span className="rounded-full border border-gx-gold/40 bg-gx-bg/60 px-3 py-1 font-display text-sm uppercase tracking-wide text-gx-gold backdrop-blur">{cat.items.length} items</span>
              </div>
            </div>

            <ul className="px-5 py-3 sm:px-7">
              {cat.items.map((it) => (
                <li key={it.name} className="flex items-center gap-3 border-b border-dashed border-gx-red/12 py-3 last:border-b-0">
                  {photoOf(it.name) ? (
                    <img src={BASE + photoOf(it.name)} alt={it.name} loading="lazy" className="h-12 w-12 flex-none rounded-xl object-cover ring-1 ring-white/10" />
                  ) : (
                    <span className="grid h-12 w-12 flex-none place-items-center rounded-xl bg-gx-panel2 text-gx-gold"><FoodIcon id={cat.id} size={20} /></span>
                  )}
                  <span className="font-serif text-lg font-semibold text-gx-cream">{it.name}</span>
                  <span className="mt-[-2px] h-px flex-1 translate-y-[6px] border-b border-dotted border-gx-gold/35" />
                  <span className="font-display text-xl tracking-wide text-gx-gold">{fmtPrice(it.price)}</span>
                  <button
                    type="button"
                    onClick={() => open({ id: `${cat.id}-${it.name}`, name: it.name, price: it.price })}
                    aria-label={`Add ${it.name}`}
                    className="grid h-8 w-8 flex-none place-items-center rounded-full bg-gradient-to-br from-gx-red to-gx-red-deep text-white shadow-md shadow-gx-red/30 transition hover:brightness-110 active:scale-90"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                  </button>
                </li>
              ))}
            </ul>
            <div className="border-t border-gx-red/15 px-7 py-3 text-center font-serif text-sm italic text-gx-muted">
              All prices in Rs. · Add-ons &amp; special instructions on each item
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
