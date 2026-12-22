import { useEffect, useState } from 'react'
import { useScrollLock } from '../lib/smooth.js'
import { useCart } from '../context/CartContext.jsx'
import { addonsFor, fmtPrice, priceLabel } from '../data/menu.js'

export default function ItemModal({ base, onClose }) {
  const { add } = useCart()
  const [qty, setQty] = useState(1)
  const [addons, setAddons] = useState([])
  const [note, setNote] = useState('')
  const [sizeIdx, setSizeIdx] = useState(0)

  useScrollLock(true)
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  // Sized dishes (pizza, wings, fries, rice, soup) are priced by the size picked here.
  const size = base.sizes?.[sizeIdx]
  const options = addonsFor(base.cat, sizeIdx)
  const chosen = options.filter((a) => addons.includes(a.id))
  const unit = (size ? size.price : base.price) + chosen.reduce((n, a) => n + a.price, 0)
  const lineTotal = unit * qty
  const toggle = (id) =>
    setAddons((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))

  const confirm = () => {
    const trimmed = note.trim()
    add({
      id: `${base.id}|${size ? size.label : ''}|${chosen.map((a) => a.id).sort().join(',')}|${trimmed}`,
      name: size ? `${base.name} (${size.label})` : base.name,
      price: unit,
      addons: chosen.map((a) => ({ name: a.name, price: a.price })),
      note: trimmed,
      qty,
    })
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border border-gx-red/25 bg-gx-bg2 shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-start justify-between gap-3 bg-gradient-to-r from-gx-panel to-gx-bg px-5 py-4">
          <div>
            <div className="font-elegant text-xl">{base.name}</div>
            <div className="text-sm text-gx-gold">
              {priceLabel(base)}
              {base.note && <span className="ml-2 text-gx-muted">· {base.note}</span>}
            </div>
            {base.desc && <p className="mt-1.5 max-w-[46ch] text-xs leading-relaxed text-gx-muted">{base.desc}</p>}
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="grid h-9 w-9 flex-none place-items-center rounded-lg text-gx-cream/70 transition hover:bg-white/10">
            <X />
          </button>
        </div>

        <div data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain px-5 py-5">
          {base.sizes && (
            <div className="mb-5">
              <h4 className="mb-2 font-elegant text-base text-gx-gold">Choose a size</h4>
              <div role="radiogroup" aria-label="Size" className="grid gap-2" style={{ gridTemplateColumns: `repeat(${base.sizes.length}, minmax(0, 1fr))` }}>
                {base.sizes.map((s, i) => {
                  const on = i === sizeIdx
                  return (
                    <button
                      key={s.label}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => setSizeIdx(i)}
                      className={`rounded-xl border px-2 py-2.5 text-center transition ${on ? 'border-gx-gold bg-gx-gold/15' : 'border-white/10 bg-gx-panel hover:border-gx-gold/50'}`}
                    >
                      <span className="block text-sm font-semibold text-gx-cream">{s.label}</span>
                      <span className="block text-sm font-bold text-gx-gold">{fmtPrice(s.price)}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {options.length > 0 && (
            <>
              <h4 className="mb-1 font-elegant text-base text-gx-gold">
                Add extras <span className="ml-1 text-xs normal-case text-gx-muted">optional</span>
              </h4>
              <p className="mb-3 text-xs text-gx-muted">Tick anything you'd like to add on.</p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {options.map((a) => {
                  const on = addons.includes(a.id)
                  return (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => toggle(a.id)}
                      className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left transition ${
                        on ? 'border-gx-gold bg-gx-gold/15' : 'border-white/10 bg-gx-panel hover:border-gx-gold/50'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className={`grid h-5 w-5 flex-none place-items-center rounded-md border ${on ? 'border-gx-gold bg-gx-gold text-gx-bg' : 'border-white/25'}`}>
                          {on && <Check />}
                        </span>
                        <span className="text-sm font-semibold text-gx-cream">{a.name}</span>
                      </span>
                      <span className="whitespace-nowrap text-sm font-bold text-gx-gold">+{a.price}</span>
                    </button>
                  )
                })}
              </div>
            </>
          )}

          <h4 className={`mb-1 font-elegant text-base text-gx-gold ${options.length > 0 ? 'mt-5' : ''}`}>
            Special instructions <span className="ml-1 text-xs normal-case text-gx-muted">optional</span>
          </h4>
          <textarea
            id="gx-item-note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            maxLength={200}
            rows={3}
            placeholder="e.g. Extra spicy, thin crust, no olives…"
            className="w-full resize-none rounded-xl border border-white/10 bg-gx-panel px-3.5 py-2.5 text-gx-cream outline-none transition placeholder:text-gx-muted/70 focus:border-gx-gold"
          />
          <div className="mt-1 text-right text-xs text-gx-muted">{note.length}/200</div>
        </div>

        <div className="border-t border-white/10 bg-gx-bg px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-gx-panel px-2 py-1.5">
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease" className="grid h-8 w-8 place-items-center rounded-full bg-gx-bg2 font-bold text-gx-gold transition hover:bg-gx-gold hover:text-gx-bg">−</button>
              <span className="w-7 text-center font-elegant text-lg">{qty}</span>
              <button type="button" onClick={() => setQty((q) => q + 1)} aria-label="Increase" className="grid h-8 w-8 place-items-center rounded-full bg-gx-bg2 font-bold text-gx-gold transition hover:bg-gx-gold hover:text-gx-bg">+</button>
            </div>
            <button
              type="button"
              onClick={confirm}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gx-red px-5 py-3 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-white shadow-lg shadow-gx-red/40 transition hover:brightness-110"
            >
              Add · {fmtPrice(lineTotal)}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

const X = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
)
const Check = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 6" /></svg>
)
