import FoodIcon from './FoodIcon.jsx'

const text = (
  <span className="inline-flex items-center gap-6 whitespace-nowrap px-6 font-display text-lg uppercase tracking-wide">
    <span className="inline-flex items-center gap-2"><FoodIcon size={17} strokeWidth={1.8} className="text-gx-red" /> Flame Grilled</span> <b className="text-gx-gold">•</b> Where great food meets great moments{' '}
    <b className="text-gx-gold">•</b> 80+ Dishes <b className="text-gx-gold">•</b> Open till 3 AM{' '}
    <b className="text-gx-gold">•</b> Park View City, Lahore <b className="text-gx-gold">•</b>
  </span>
)

export default function Marquee() {
  return (
    <div className="overflow-hidden border-y border-gx-red/20 bg-gradient-to-r from-gx-red/10 to-gx-gold/5">
      <div className="flex w-max animate-marquee py-2.5">
        {text}
        {text}
      </div>
    </div>
  )
}
