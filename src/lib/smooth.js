import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, prefersReducedMotion } from './gsapSetup.js'

// One Lenis instance for the whole app, driven by GSAP's ticker so
// ScrollTrigger and smooth scrolling never disagree about position.
let lenis = null

export function startSmoothScroll() {
  if (lenis || prefersReducedMotion()) return lenis
  lenis = new Lenis({ lerp: 0.14, wheelMultiplier: 1.1 })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => lenis.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)
  return lenis
}

export const getLenis = () => lenis

/** Scroll to a y-position or element, smoothly when Lenis is running. */
export function scrollToTarget(target, opts = {}) {
  if (lenis) return lenis.scrollTo(target, { offset: -70, ...opts })
  const y = typeof target === 'number' ? target : target.getBoundingClientRect().top + window.scrollY - 70
  window.scrollTo({ top: y, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}

// Counted, so overlapping panels (cart -> checkout, item modal over the menu)
// only release the page when the last one closes.
let locks = 0
export const lockScroll = (on) => {
  locks = Math.max(0, locks + (on ? 1 : -1))
  const held = locks > 0
  if (lenis) held ? lenis.stop() : lenis.start()
  document.documentElement.style.overflow = held ? 'hidden' : ''
}

/** Lock the page behind a panel for as long as `active` is true. */
export function useScrollLock(active) {
  useEffect(() => {
    if (!active) return
    lockScroll(true)
    return () => lockScroll(false)
  }, [active])
}

// Resolves when the preloader has lifted, so intro animations play in view.
let resolveIntro
export const introDone = new Promise((r) => (resolveIntro = r))
export const finishIntro = () => resolveIntro()
