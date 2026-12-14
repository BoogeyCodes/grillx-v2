import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, SplitText, prefersReducedMotion } from '../lib/gsapSetup.js'

/**
 * Line-mask headline reveal (UI/UX Pro Max "Stagger List · Complex", adapted
 * to lines so gradient spans survive). Each line slides up from behind a mask.
 * Falls back to the plain rendered markup when motion is reduced.
 *
 * Usage: <RevealText as="h1" className="...">Grill <span>X</span></RevealText>
 */
export default function RevealText({ as: Tag = 'h2', children, className = '', delay = 0, onScroll = false }) {
  const ref = useRef(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el || prefersReducedMotion()) return
      let split
      try {
        split = SplitText.create(el, { type: 'lines', mask: 'lines', autoSplit: true })
        gsap.from(split.lines, {
          yPercent: 110,
          opacity: 0,
          duration: 0.7,
          delay: delay / 1000,
          stagger: 0.1,
          ease: 'expo.out',
          ...(onScroll
            ? { scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' } }
            : {}),
        })
      } catch {
        // If splitting ever fails, leave the text exactly as rendered.
        return
      }
      return () => split && split.revert()
    },
    { scope: ref },
  )

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}
