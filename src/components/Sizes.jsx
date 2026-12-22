/** The sizes a dish comes in, with prices: Small 8" 600   Medium 11" 1,050   Large 13" 1,350.
 *  Each size stays on one line, so a narrow column wraps between sizes, never inside one. */
export default function Sizes({ item, className = '' }) {
  if (!item.sizes) return null
  return (
    <span className={`flex flex-wrap gap-x-3 font-mono text-[0.62rem] leading-relaxed tracking-[0.04em] text-gx-muted ${className}`}>
      {item.sizes.map((s) => (
        <span key={s.label} className="whitespace-nowrap">
          {s.label} <span className="text-gx-cream/80">{Number(s.price).toLocaleString('en-PK')}</span>
        </span>
      ))}
    </span>
  )
}
