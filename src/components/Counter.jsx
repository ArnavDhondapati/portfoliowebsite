import { useEffect, useRef } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'

/**
 * Animated counter. Only counts when a real number is provided;
 * `null`/undefined renders a dash so no fake stats are ever shown.
 */
export default function Counter({ value, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduce = useReducedMotion()
  const isNumber = typeof value === 'number'

  useEffect(() => {
    if (!isNumber || !ref.current) return undefined
    if (reduce) {
      ref.current.textContent = String(value)
      return undefined
    }
    if (!inView) return undefined
    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = String(Math.round(v))
      },
    })
    return () => controls.stop()
  }, [inView, isNumber, reduce, value])

  return (
    <span ref={ref} className={className}>
      {isNumber ? (reduce ? value : 0) : '—'}
    </span>
  )
}
