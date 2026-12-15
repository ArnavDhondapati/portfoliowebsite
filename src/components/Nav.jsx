import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { nav, site } from '../data/content.js'

export default function Nav({ onNavigate }) {
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 })

  // Lock body scroll + close on Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const go = (id) => (e) => {
    e.preventDefault()
    setOpen(false)
    onNavigate(id)
  }

  return (
    <>
      <motion.header
        initial={reduce ? false : { y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 text-white mix-blend-difference"
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 w-full max-w-[1480px] items-center justify-between px-5 md:h-20 md:px-10"
        >
          <a
            href="#home"
            onClick={go('home')}
            className="font-sans text-lg font-extrabold tracking-tight"
            aria-label={`${site.name} — back to top`}
          >
            {site.initials}
            <span className="text-white/60">.</span>
          </a>

          <ul className="hidden items-center gap-9 md:flex">
            {nav.map((item, i) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={go(item.id)}
                  className="group relative flex items-baseline gap-2 text-sm font-medium"
                >
                  <span className="font-mono text-[10px] text-white/50">0{i + 1}</span>
                  {item.label}
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-white transition-transform duration-500 ease-out group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex items-center gap-2 text-sm font-medium md:hidden"
          >
            {open ? 'Close' : 'Menu'}
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </nav>

        {/* Scroll progress */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: reduce ? 0 : progress }}
          className="h-px origin-left bg-white"
        />
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-label="Menu"
            aria-modal="true"
            initial={reduce ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
            animate={reduce ? { opacity: 1 } : { clipPath: 'inset(0 0 0% 0)' }}
            exit={reduce ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-ink px-5 pb-10 pt-28 text-paper md:hidden"
          >
            <ul className="space-y-1">
              {nav.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={reduce ? false : { y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.25 + i * 0.07, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={go(item.id)}
                    className="flex items-baseline gap-4 border-b border-white/10 py-4 font-sans text-[13vw] font-extrabold uppercase leading-none tracking-tighter"
                  >
                    <span className="font-mono text-xs font-normal tracking-widest text-smoke">0{i + 1}</span>
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-2 font-mono text-sm text-paper/80"
            >
              {site.email} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
