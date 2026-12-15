import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

/**
 * Subtle custom cursor: a small dot plus a trailing ring that grows over
 * links, buttons and anything marked data-cursor. Only on fine pointers,
 * never for reduced-motion users.
 */
export default function Cursor() {
  const reduce = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [mode, setMode] = useState('idle') // idle | link | view
  const [visible, setVisible] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 420, damping: 36, mass: 0.35 })
  const ry = useSpring(y, { stiffness: 420, damping: 36, mass: 0.35 })

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!fine || reduce) return undefined
    setEnabled(true)
    document.documentElement.classList.add('has-custom-cursor')

    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
    }
    const over = (e) => {
      const t = e.target instanceof Element ? e.target : null
      if (!t) return
      if (t.closest('[data-cursor="view"]')) setMode('view')
      else if (t.closest('a, button, input, textarea, [data-cursor]')) setMode('link')
      else setMode('idle')
    }
    const leave = () => setVisible(false)

    window.addEventListener('mousemove', move, { passive: true })
    document.addEventListener('mouseover', over, { passive: true })
    document.documentElement.addEventListener('mouseleave', leave)
    return () => {
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseover', over)
      document.documentElement.removeEventListener('mouseleave', leave)
      document.documentElement.classList.remove('has-custom-cursor')
    }
  }, [reduce, x, y])

  if (!enabled) return null

  const size = mode === 'view' ? 92 : mode === 'link' ? 56 : 14

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] mix-blend-difference">
      <motion.div
        className="absolute left-0 top-0 rounded-full bg-white"
        style={{ x: rx, y: ry, translateX: '-50%', translateY: '-50%' }}
        animate={{ width: size, height: size, opacity: visible ? (mode === 'idle' ? 1 : 0.95) : 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 26 }}
      />
    </div>
  )
}
