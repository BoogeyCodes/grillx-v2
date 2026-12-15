import { useEffect, useRef, useState } from 'react'
import { brand } from '../data/menu.js'

const WA_TEXT = encodeURIComponent("Hi GRILLX, I'd like to place an order.")
export const callHref = `tel:${brand.phoneRaw}`
export const whatsappHref = `https://wa.me/${brand.whatsapp}?text=${WA_TEXT}`

export function PhoneIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z" />
    </svg>
  )
}

export function WhatsAppIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.3.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3.9 2.5c.1.2 1.6 2.5 4 3.5 1.5.6 2.1.7 2.8.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.4-.3Z" />
    </svg>
  )
}

/** The two ways to order, as a pair of big rows (used in the popover and the mobile menu). */
export function OrderOptions({ onPick }) {
  const row = 'flex items-center gap-3 rounded-2xl px-3 py-3 transition-colors'
  return (
    <div className="flex flex-col gap-1.5">
      <a href={callHref} onClick={onPick} className={`${row} bg-gx-red/10 hover:bg-gx-red/20`}>
        <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-gx-red text-white"><PhoneIcon /></span>
        <span className="min-w-0">
          <span className="block font-elegant text-xl leading-tight text-gx-cream">Call now</span>
          <span className="block font-mono text-[0.68rem] tracking-[0.06em] text-gx-muted">{brand.phone}</span>
        </span>
      </a>
      <a href={whatsappHref} target="_blank" rel="noreferrer" onClick={onPick} className={`${row} bg-[#25D366]/10 hover:bg-[#25D366]/20`}>
        <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-[#25D366] text-white"><WhatsAppIcon /></span>
        <span className="min-w-0">
          <span className="block font-elegant text-xl leading-tight text-gx-cream">WhatsApp</span>
          <span className="block font-mono text-[0.68rem] tracking-[0.06em] text-gx-muted">Message or call us there</span>
        </span>
      </a>
    </div>
  )
}

/**
 * "Order" button that asks how: a phone call or WhatsApp.
 * variant 'pill' shows the number (desktop); 'icon' is a round phone button (phones).
 */
export default function OrderChoice({ variant = 'pill', className = '' }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey) }
  }, [open])

  return (
    <div ref={ref} className={`relative ${className}`}>
      {variant === 'pill' ? (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-haspopup="dialog"
          aria-expanded={open}
          className="inline-flex items-center gap-2 rounded-full bg-gx-red px-4 py-2 font-mono text-[0.62rem] uppercase text-white transition-colors hover:bg-gx-red-deep"
        >
          <span className="tracking-[0.2em]">Order</span>
          <span aria-hidden="true" className="opacity-60">·</span>
          <span className="text-[0.7rem] tracking-[0.04em]">{brand.phone}</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-label="Order: call or WhatsApp"
          className="grid h-10 w-10 place-items-center rounded-full bg-gx-red text-white transition-colors hover:bg-gx-red-deep"
        >
          <PhoneIcon size={17} />
        </button>
      )}

      {open && (
        <div role="dialog" aria-label="How would you like to order?" className="absolute right-0 top-full z-50 mt-3 w-[min(290px,calc(100vw-28px))] animate-fade-in rounded-[22px] border border-white/10 bg-[#100c0a] p-3 shadow-2xl shadow-black/70">
          <div className="px-2 pb-2 pt-1 font-mono text-[0.58rem] uppercase tracking-[0.3em] text-gx-muted">How would you like to order?</div>
          <OrderOptions onPick={() => setOpen(false)} />
        </div>
      )}
    </div>
  )
}
