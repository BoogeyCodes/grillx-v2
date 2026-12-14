import { useEffect, useState } from 'react'
import { scrollToTarget } from '../lib/smooth.js'

export default function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  if (!show) return null
  return (
    <button
      type="button"
      onClick={() => scrollToTarget(0, { offset: 0 })}
      aria-label="Back to top"
      className="fixed left-5 z-40 grid h-11 w-11 place-items-center rounded-full border border-gx-gold/40 bg-gx-bg text-gx-gold shadow-lg transition hover:-translate-y-0.5 hover:bg-gx-panel"
      style={{ bottom: 'calc(1.25rem + env(safe-area-inset-bottom,0px))' }}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
    </button>
  )
}
