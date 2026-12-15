import { motion, useReducedMotion } from 'motion/react'
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react'
import { site } from '../data/content.js'
import { FadeUp, RevealLines } from '../components/Reveal.jsx'
import Magnetic from '../components/Magnetic.jsx'
import Button from '../components/Button.jsx'
import Img from '../components/Img.jsx'

const ease = [0.22, 1, 0.36, 1]

export default function Hero({ onNavigate }) {
  const reduce = useReducedMotion()

  const lines = site.headline.map((l) =>
    l.accent ? (
      <>
        <em className="font-serif text-[1.06em] font-normal normal-case italic tracking-[-0.02em]">
          {l.text.toLowerCase()}
        </em>
        {l.rest}
      </>
    ) : (
      l.text
    ),
  )

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-paper pb-10 pt-24 text-ink md:pt-28"
    >
      <div className="container-x flex flex-1 flex-col">
        {/* Top meta row */}
        <FadeUp
          delay={0.5}
          y={14}
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3"
        >
          <p className="label flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              {site.status.available && (
                <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-emerald-600/70 motion-reduce:hidden" />
              )}
              <span
                className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                  site.status.available ? 'bg-emerald-600' : 'bg-smoke'
                }`}
              />
            </span>
            <span>{site.status.label}</span>
          </p>
          <p className="label hidden text-smoke md:block">Portfolio — {new Date().getFullYear()}</p>
        </FadeUp>

        {/* Headline + portrait */}
        <div className="mt-8 grid grid-cols-12 gap-x-6 gap-y-10 md:mt-10">
          <h1
            id="hero-title"
            className="col-span-12 lg:col-span-9"
          >
            <RevealLines
              lines={lines}
              immediate
              delay={0.25}
              stagger={0.12}
              className="display text-[14.4vw] md:text-[12.5vw] lg:text-[min(13vw,14.5rem)]"
            />
            <span className="sr-only"> — {site.name}</span>
          </h1>

          <div className="col-span-12 sm:col-span-7 md:col-span-5 lg:col-span-3 lg:col-start-10 lg:row-start-1">
            <motion.div
              initial={reduce ? false : { clipPath: 'inset(100% 0 0 0)' }}
              animate={{ clipPath: 'inset(0% 0 0 0)' }}
              transition={{ duration: 1.3, delay: 0.6, ease: [0.76, 0, 0.24, 1] }}
              className="relative aspect-[3/4] overflow-hidden bg-ink"
            >
              <motion.div
                initial={reduce ? false : { scale: 1.35 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.8, delay: 0.6, ease }}
                className="h-full w-full"
              >
                <Img
                  src={site.photo}
                  alt={site.photoAlt}
                  loading="eager"
                  fetchPriority="high"
                  className="h-full w-full object-cover grayscale"
                />
              </motion.div>
            </motion.div>
            <FadeUp delay={1.3} y={10} className="label mt-3 flex justify-between text-smoke">
              <span>{site.initials}</span>
              <span>B.Tech</span>
            </FadeUp>
          </div>
        </div>

        {/* Name, role, intro, CTAs */}
        <div className="mt-10 grid grid-cols-12 gap-x-6 gap-y-8 md:mt-14 lg:mt-12">
          <FadeUp delay={1} className="col-span-12 md:col-span-5 lg:col-span-4">
            <p className="text-2xl font-semibold tracking-tight md:text-3xl">{site.name}</p>
            <p className="label mt-3 text-smoke">{site.role}</p>
          </FadeUp>

          <FadeUp delay={1.1} className="col-span-12 md:col-span-7 lg:col-span-5">
            <p className="max-w-xl text-lg leading-snug text-ash md:text-xl">{site.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <Button href="#work" onClick={(e) => { e.preventDefault(); onNavigate('work') }}>
                  Explore My Work <ArrowUpRight size={16} aria-hidden="true" />
                </Button>
              </Magnetic>
              <Magnetic>
                <Button href={site.resume} download variant="outline">
                  Download Resume <Download size={16} aria-hidden="true" />
                </Button>
              </Magnetic>
            </div>
          </FadeUp>
        </div>

        <div className="mt-auto flex justify-end pt-10">
          <FadeUp delay={1.6} y={0} className="label flex items-center gap-3 text-smoke">
            Scroll
            <ArrowDown size={14} aria-hidden="true" className="motion-safe:animate-bounce" />
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
