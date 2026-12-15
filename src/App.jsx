import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { projects } from './data/content.js'
import useSmoothScroll from './hooks/useSmoothScroll.js'
import { scrollToId, scrollToY } from './lib/scroll.js'
import Nav from './components/Nav.jsx'
import Cursor from './components/Cursor.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Skills from './sections/Skills.jsx'
import Projects from './sections/Projects.jsx'
import ProjectPage from './sections/ProjectPage.jsx'
import Journey from './sections/Journey.jsx'
import Services from './sections/Services.jsx'
import Contact from './sections/Contact.jsx'
import Footer from './sections/Footer.jsx'

// Tiny hash router: "#/project/<slug>" shows a project page, anything else is home.
const parseSlug = () => {
  const m = window.location.hash.match(/^#\/project\/([\w-]+)/)
  return m ? m[1] : null
}

export default function App() {
  const reduce = useReducedMotion()
  useSmoothScroll(reduce)

  const [slug, setSlug] = useState(parseSlug)
  const slugRef = useRef(slug)
  const savedY = useRef(0)
  const pendingTarget = useRef(null)
  slugRef.current = slug

  useEffect(() => {
    const onHash = () => setSlug(parseSlug())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const openProject = useCallback((s) => {
    savedY.current = window.scrollY
    window.location.hash = `/project/${s}`
  }, [])

  const goHome = useCallback(() => {
    window.history.pushState(null, '', window.location.pathname + window.location.search)
    setSlug(null)
  }, [])

  const onNavigate = useCallback(
    (id) => {
      if (slugRef.current) {
        pendingTarget.current = id
        goHome()
      } else if (id === 'home') {
        scrollToY(0)
      } else {
        scrollToId(id)
      }
    },
    [goHome],
  )

  // After one view has fully left, put the scroll position where it belongs.
  const onExitComplete = () => {
    const settle = () => {
      if (slugRef.current) {
        scrollToY(0, { immediate: true })
      } else if (pendingTarget.current) {
        const id = pendingTarget.current
        pendingTarget.current = null
        if (id === 'home') scrollToY(0, { immediate: true })
        else scrollToId(id, { immediate: true })
      } else {
        scrollToY(savedY.current, { immediate: true })
      }
    }
    requestAnimationFrame(() => requestAnimationFrame(settle))
  }

  const project = slug ? projects.find((p) => p.slug === slug) : null
  const next = project ? projects[(projects.indexOf(project) + 1) % projects.length] : null

  // Unknown project slug → fall back to home.
  useEffect(() => {
    if (slug && !project) goHome()
  }, [slug, project, goHome])

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Cursor />
      <Nav onNavigate={onNavigate} />

      <main id="main">
        <AnimatePresence mode="wait" initial={false} onExitComplete={onExitComplete}>
          {project ? (
            <motion.div
              key="project"
              initial={{ opacity: 0, y: reduce ? 0 : 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectPage
                key={project.slug}
                project={project}
                next={next}
                onOpen={openProject}
                onBack={() => {
                  pendingTarget.current = null
                  goHome()
                }}
              />
            </motion.div>
          ) : (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Hero onNavigate={onNavigate} />
              <About />
              <Skills />
              <Projects onOpen={openProject} />
              <Journey />
              <Services />
              <Contact />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer onNavigate={onNavigate} />
    </>
  )
}
