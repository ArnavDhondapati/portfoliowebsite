import { useEffect } from 'react'
import Lenis from 'lenis'
import { setLenis } from '../lib/scroll.js'

/** Inertial smooth scrolling. Skipped entirely for reduced-motion users. */
export default function useSmoothScroll(disabled) {
  useEffect(() => {
    if (disabled) return undefined

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    setLenis(lenis)

    let frame = requestAnimationFrame(function loop(time) {
      lenis.raf(time)
      frame = requestAnimationFrame(loop)
    })

    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
      setLenis(null)
    }
  }, [disabled])
}
