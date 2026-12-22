import { Link, useLocation } from 'react-router-dom'
import { brand, branches, categories } from '../data/menu.js'
import { Wordmark } from './Navbar.jsx'

export default function Footer() {
  const half = Math.ceil(categories.length / 2)
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-white/5 bg-[#080605]">
      <div className="mx-auto max-w-[1400px] px-[max(18px,4vw)] pt-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Wordmark className="h-14 md:h-16" sizes="240px" />
            <p className="mt-5 max-w-[32ch] font-elegant text-2xl leading-snug text-gx-cream">
              {brand.tagline}.
            </p>
            <p className="mt-3 max-w-[38ch] text-sm text-gx-muted">Burgers, pizzas, steaks, wraps and wings, grilled to order in Park View City, Lahore.</p>
          </div>
          <FooterCol title="Sections">
            {categories.slice(0, half).map((c) => <FooterLink key={c.id} to={`/category/${c.id}`}>{c.name}</FooterLink>)}
          </FooterCol>
          <FooterCol title="More">
            {categories.slice(half).map((c) => <FooterLink key={c.id} to={`/category/${c.id}`}>{c.name}</FooterLink>)}
          </FooterCol>
          <FooterCol title="Visit">
            <p className="text-sm leading-relaxed text-gx-cream/80">{branches[0].address}</p>
            <p className="text-sm text-gx-cream/80">{brand.timing}</p>
            <a href={`tel:${brand.phoneRaw}`} className="text-sm text-gx-cream/80 transition-colors hover:text-gx-gold">Call {brand.phone}</a>
            <a href={`tel:${brand.phone2Raw}`} className="text-sm text-gx-cream/80 transition-colors hover:text-gx-gold">Landline {brand.phone2}</a>
            <a href={`https://wa.me/${brand.whatsapp}`} target="_blank" rel="noreferrer" className="text-sm text-gx-cream/80 transition-colors hover:text-gx-gold">WhatsApp {brand.whatsappDisplay}</a>
          </FooterCol>
        </div>
      </div>

      {/* giant wordmark */}
      <div aria-hidden="true" className="pointer-events-none mx-auto mt-14 max-w-[1400px] select-none px-[max(18px,4vw)] pb-10">
        <Wordmark className="mx-auto h-auto w-full max-w-[1100px]" sizes="(min-width: 1200px) 1100px, 92vw" />
      </div>

      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-[1400px] flex-wrap justify-between gap-2 px-[max(18px,4vw)] py-5 font-mono text-[0.58rem] uppercase tracking-[0.25em] text-gx-muted">
          <span>© {new Date().getFullYear()} Grill X by AW</span>
          <span>Park View City · Lahore</span>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, children }) {
  return (
    <div>
      <h4 className="mb-4 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-gx-muted">{title}</h4>
      <div className="flex flex-col gap-2.5">{children}</div>
    </div>
  )
}
function FooterLink({ to, children }) {
  const here = useLocation().pathname === to
  return (
    <Link
      to={to}
      aria-current={here ? 'page' : undefined}
      className={`group flex items-center gap-3 font-elegant text-xl transition-colors ${here ? 'text-gx-gold' : 'text-gx-cream/90 hover:text-gx-gold-light active:text-gx-gold'}`}
    >
      <span aria-hidden="true" className={`h-px flex-none transition-all duration-300 ${here ? 'w-5 bg-gx-gold' : 'w-2 bg-gx-gold/40 group-hover:w-4 group-hover:bg-gx-gold'}`} />
      {children}
    </Link>
  )
}
