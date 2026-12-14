import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getLenis } from '../lib/smooth.js'
import { ScrollTrigger } from '../lib/gsapSetup.js'

/** Jump to the top of the page whenever the route path changes. */
export default function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
    else window.scrollTo(0, 0)
    // New page, new layout: let pinned sections re-measure.
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [pathname])
  return null
}
