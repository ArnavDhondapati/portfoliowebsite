// Tiny bridge so any component can scroll smoothly, with or without Lenis.
let lenis = null

export const setLenis = (instance) => {
  lenis = instance
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function scrollToY(y, { immediate = false } = {}) {
  if (lenis) {
    // Lenis caches the page height; re-measure so a freshly swapped view isn't clamped.
    lenis.resize()
    lenis.scrollTo(y, { immediate })
  } else {
    window.scrollTo({ top: y, behavior: immediate || prefersReducedMotion() ? 'auto' : 'smooth' })
  }
}

export function scrollToId(id, options = {}) {
  const el = document.getElementById(id)
  if (!el) return
  const y = el.getBoundingClientRect().top + window.scrollY
  scrollToY(y, options)
}
