import { useEffect, useState } from 'react'
import { useScrollLock } from '../lib/smooth.js'
import Tilt from './Tilt.jsx'
import { branches, delivery, fmtPrice } from '../data/menu.js'

// Where the order is going decides the delivery charge.
const ZONES = [
  { id: 'inside', title: `Inside ${delivery.area}`, detail: 'Flat delivery charge.', price: fmtPrice(delivery.fee) },
  { id: 'outside', title: `Outside ${delivery.area}`, detail: 'Charged by distance, per km. We confirm the amount on WhatsApp.', price: 'By distance' },
]

export default function CheckoutModal({ open, onClose, items, total, orderNote }) {
  const [form, setForm] = useState({ name: '', address: '', block: '', street: '' })
  const [zone, setZone] = useState(null) // 'inside' | 'outside'
  const [err, setErr] = useState('')

  useScrollLock(open)
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  if (!open) return null
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const fee = zone === 'inside' ? delivery.fee : 0
  const payable = total + fee
  const pickZone = (id) => { setZone(id); setErr('') }

  const placeOrder = (branch) => {
    if (!form.name.trim() || !form.address.trim()) {
      setErr('Please enter your name and address first.')
      return
    }
    if (!zone) {
      setErr(`Please tell us if the address is inside or outside ${delivery.area}.`)
      return
    }
    const addressParts = [form.address.trim()]
    if (form.block.trim()) addressParts.push(`Block ${form.block.trim()}`)
    if (form.street.trim()) addressParts.push(`Street ${form.street.trim()}`)

    const lines = items.map((i) => {
      let b = `- ${i.qty} x ${i.name} - ${fmtPrice(i.qty * i.price)}`
      if (i.addons?.length) b += `\n   Add-ons: ${i.addons.map((a) => a.name).join(', ')}`
      if (i.note) b += `\n   Note: ${i.note}`
      return b
    })

    let msg =
      `New Order - Grill X\n` +
      `Branch: ${branch.name}\n\n` +
      `Name: ${form.name.trim()}\n` +
      `Address: ${addressParts.join(', ')}\n` +
      `Delivery area: ${zone === 'inside' ? 'Inside' : 'Outside'} ${delivery.area}\n\n` +
      `Order:\n` +
      lines.join('\n') +
      `\n\nSubtotal: ${fmtPrice(total)}\n` +
      (zone === 'inside'
        ? `Delivery: ${fmtPrice(fee)}\nTotal: ${fmtPrice(payable)}`
        : `Delivery: by distance (please confirm the charge)\nTotal: ${fmtPrice(total)} + delivery`)
    if (orderNote?.trim()) msg += `\n\nOrder note: ${orderNote.trim()}`

    window.open(`https://wa.me/${branch.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank')
    onClose()
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-black/75 backdrop-blur-sm sm:items-center" onClick={onClose}>
      <div
        className="flex max-h-[94vh] w-full max-w-xl flex-col overflow-hidden rounded-t-3xl border border-gx-red/25 bg-gx-bg2 shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        style={{ perspective: '1200px' }}
      >
        <div className="flex items-center justify-between bg-gradient-to-r from-gx-panel to-gx-bg px-5 py-4">
          <div>
            <div className="font-elegant text-xl">Almost there! 🔥</div>
            <div className="text-sm text-gx-muted">Your details &amp; delivery · {fmtPrice(payable)}{zone === 'outside' && ' + delivery'}</div>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-lg text-gx-cream/70 transition hover:bg-white/10"><X /></button>
        </div>

        <div data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain px-5 py-5">
          <h4 className="mb-3 font-elegant text-base text-gx-gold">Your details</h4>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="Name *" value={form.name} onChange={set('name')} placeholder="e.g. Ali Khan" full />
            <Field label="Address *" value={form.address} onChange={set('address')} placeholder="House / street address" full />
            <Field label="Block" value={form.block} onChange={set('block')} placeholder="e.g. B" />
            <Field label="Street" value={form.street} onChange={set('street')} placeholder="e.g. 12" />
          </div>

          <h4 className="mb-1 mt-6 font-elegant text-base text-gx-gold">Delivering to</h4>
          <p className="mb-3 text-xs text-gx-muted">This sets your delivery charge.</p>
          <div role="radiogroup" aria-label="Delivery area" className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {ZONES.map((z) => {
              const on = zone === z.id
              return (
                <button
                  key={z.id}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => pickZone(z.id)}
                  className={`flex items-start gap-3 rounded-2xl border p-3.5 text-left transition ${on ? 'border-gx-gold bg-gx-gold/10' : 'border-white/10 bg-gx-panel hover:border-gx-gold/50'}`}
                >
                  <span className={`mt-0.5 grid h-[18px] w-[18px] flex-none place-items-center rounded-full border-2 transition ${on ? 'border-gx-gold' : 'border-white/25'}`} aria-hidden="true">
                    <span className={`h-2 w-2 rounded-full bg-gx-gold transition-transform ${on ? 'scale-100' : 'scale-0'}`} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold leading-tight text-gx-cream">{z.title}</span>
                    <span className="mt-1 block text-xs leading-snug text-gx-muted">{z.detail}</span>
                    <span className="mt-2 block font-elegant text-lg leading-none text-gx-gold">{z.price}</span>
                  </span>
                </button>
              )
            })}
          </div>

          <div className="mt-4 rounded-2xl border border-white/10 bg-gx-panel/60 px-4 py-3.5">
            <dl className="flex flex-col gap-1.5 text-sm">
              <div className="flex items-baseline justify-between">
                <dt className="text-gx-muted">Subtotal</dt>
                <dd className="text-gx-cream">{fmtPrice(total)}</dd>
              </div>
              <div className="flex items-baseline justify-between">
                <dt className="text-gx-muted">Delivery</dt>
                <dd className={zone ? 'text-gx-cream' : 'text-gx-muted'}>{zone === 'inside' ? fmtPrice(fee) : zone === 'outside' ? 'By distance' : 'Choose an area above'}</dd>
              </div>
              <div className="mt-1.5 flex items-baseline justify-between border-t border-white/10 pt-2.5">
                <dt className="font-elegant text-base text-gx-cream">{zone === 'outside' ? 'Total before delivery' : 'Total'}</dt>
                <dd className="font-elegant text-2xl leading-none text-gx-gold">{fmtPrice(payable)}</dd>
              </div>
            </dl>
            {zone === 'outside' && (
              <p className="mt-2.5 text-xs leading-snug text-gx-muted">We'll message you the delivery charge for your distance before the order leaves the kitchen.</p>
            )}
          </div>
          {err && <div role="alert" className="mt-3 rounded-lg border border-gx-red/40 bg-gx-red/10 px-3 py-2 text-sm text-gx-red">{err}</div>}

          <h4 className="mb-1 mt-6 font-elegant text-lg text-gx-gold">Place your order</h4>
          <p className="mb-3 text-xs text-gx-muted">Tap below — your order opens in WhatsApp, ready to send.</p>
          <div className="grid grid-cols-1 gap-3">
            {branches.map((b) => (
              <Tilt key={b.id} max={12} scale={1.03} className="relative cursor-pointer overflow-hidden rounded-2xl">
                <button
                  type="button"
                  onClick={() => placeOrder(b)}
                  className="flex h-full w-full flex-col items-start gap-1 rounded-2xl border border-gx-red/25 bg-gradient-to-br from-gx-panel to-gx-bg p-4 text-left transition hover:border-gx-gold"
                >
                  <span className="flex items-center gap-2" style={{ transform: 'translateZ(20px)' }}>
                    <Pin />
                    <span className="font-elegant text-base leading-none text-gx-cream">{b.name}</span>
                  </span>
                  <span className="text-xs leading-snug text-gx-muted">{b.address}</span>
                  <span className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-[#25D366]/15 px-2.5 py-1 text-xs font-semibold text-[#25D366]"><WhatsApp /> Order here</span>
                </button>
              </Tilt>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function Field({ label, value, onChange, placeholder, full }) {
  return (
    <label className={`flex flex-col gap-1 ${full ? 'sm:col-span-2' : ''}`}>
      <span className="text-xs font-semibold uppercase tracking-wide text-gx-muted">{label}</span>
      <input type="text" value={value} onChange={onChange} placeholder={placeholder} className="rounded-xl border border-white/10 bg-gx-panel px-3.5 py-2.5 text-gx-cream outline-none transition placeholder:text-gx-muted/60 focus:border-gx-gold" />
    </label>
  )
}

const X = () => (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>)
const Pin = () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="#ff2a2a"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" /></svg>)
const WhatsApp = () => (<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.5 15.3L2 22l4.8-1.4A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.8.8.8-2.7-.2-.3A8 8 0 1 1 12 20z" /></svg>)
