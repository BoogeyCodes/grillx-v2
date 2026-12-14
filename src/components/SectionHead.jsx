export default function SectionHead({ kicker, title, highlight, sub }) {
  return (
    <div className="mb-12 text-center">
      <div className="mb-4 flex items-center justify-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.35em] text-gx-muted">
        <span className="h-px w-10 bg-gx-gold/60" />
        {kicker}
        <span className="h-px w-10 bg-gx-gold/60" />
      </div>
      <h2 className="font-elegant text-[clamp(2.8rem,6.5vw,5rem)] leading-[0.95] text-gx-cream">
        {title}{' '}
        {highlight && <em className="text-gx-gold-light">{highlight}</em>}
      </h2>
      {sub && <p className="mx-auto mt-4 max-w-[56ch] font-body text-gx-muted">{sub}</p>}
    </div>
  )
}
