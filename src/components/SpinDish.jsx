import FoodIcon from './FoodIcon.jsx'

const BASE = import.meta.env.BASE_URL

/** A flame-ringed circular platter that rotates like a lazy-susan.
 *  Used as the hero of every category page — the pizza (and every dish)
 *  slowly spins on a glowing grill ring. Honors prefers-reduced-motion. */
export default function SpinDish({ src, alt, iconId, badge }) {
  const ring = {
    background:
      'conic-gradient(from 0deg, #ff5a1f, #ffc247, #e03314, #ffd877, #ff5a1f, #e03314, #ff5a1f)',
    WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 14px), #000 calc(100% - 13px))',
    mask: 'radial-gradient(farthest-side, transparent calc(100% - 14px), #000 calc(100% - 13px))',
  }

  return (
    <div className="relative mx-auto aspect-square w-[min(460px,90%)]" style={{ perspective: '1200px' }}>
      {/* ambient flame glow */}
      <div className="absolute inset-[4%] animate-glow rounded-full bg-[radial-gradient(circle,rgba(255,90,31,.55),transparent_62%)] blur-[52px]" />

      {/* rotating flame grill ring */}
      <div
        aria-hidden="true"
        className="absolute inset-0 animate-spin-slow rounded-full opacity-90 motion-reduce:animate-none"
        style={ring}
      />

      {/* spinning dish */}
      <div className="absolute inset-[9%] animate-spin-slow rounded-full motion-reduce:animate-none" style={{ animationDuration: '26s' }}>
        <img
          src={BASE + src}
          alt={alt}
          className="h-full w-full rounded-full object-cover shadow-[0_30px_70px_-18px_rgba(0,0,0,.8)] ring-4 ring-gx-bg"
          loading="lazy"
        />
        {/* subtle rotating sheen so you can tell it's turning */}
        <div className="pointer-events-none absolute inset-0 rounded-full bg-[conic-gradient(from_210deg,transparent_0deg,rgba(255,255,255,.22)_26deg,transparent_60deg)]" />
      </div>

      {/* fixed glass highlight (does not rotate) */}
      <div className="pointer-events-none absolute inset-[9%] rounded-full bg-[radial-gradient(130%_90%_at_30%_18%,rgba(255,255,255,.28),transparent_45%)]" />

      {/* center icon medallion */}
      <div className="gx-bezel absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-gx-gold/50 bg-gx-bg/80 text-gx-gold shadow-lg backdrop-blur-sm">
        <FoodIcon id={iconId} size={30} strokeWidth={1.5} />
      </div>

      {/* floating badge */}
      {badge && (
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 animate-floaty whitespace-nowrap rounded-full border border-gx-gold/40 bg-gx-bg/80 px-4 py-1.5 font-display text-sm uppercase tracking-[0.15em] text-gx-gold backdrop-blur">
          {badge}
        </div>
      )}
    </div>
  )
}
