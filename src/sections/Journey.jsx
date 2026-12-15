import { useRef } from 'react'
import { motion, useReducedMotion, useScroll } from 'motion/react'
import { journey } from '../data/content.js'
import { FadeUp } from '../components/Reveal.jsx'
import SectionHead from '../components/SectionHead.jsx'

export default function Journey() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.65', 'end 0.55'] })

  const rail = 'absolute bottom-0 top-0 left-[6px] w-px md:left-[25%]'

  return (
    <section
      id="journey"
      aria-labelledby="journey-title"
      className="bg-ink py-24 text-paper md:py-40"
    >
      <div className="container-x">
        <SectionHead
          index="04"
          label="Education & achievements"
          id="journey-title"
          lines={['EDUCATION &', 'ACHIEVEMENTS']}
        />

        <ol ref={ref} className="relative mt-16 md:mt-24">
          <div aria-hidden="true" className={`${rail} bg-white/15`} />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: reduce ? 1 : scrollYProgress }}
            className={`${rail} origin-top bg-paper`}
          />

          {journey.map((item, i) => (
            <li key={`${item.kind}-${i}`} className="relative">
              <FadeUp className="grid gap-3 py-9 pl-9 md:grid-cols-[25%_1fr] md:gap-0 md:py-14 md:pl-0">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-[2.75rem] h-[13px] w-[13px] rounded-full border border-paper bg-ink md:left-[25%] md:top-[4.1rem] md:-translate-x-1/2"
                />
                <div className="md:pr-12 md:text-right">
                  <p className="label text-paper">{item.kind}</p>
                  <p className="label mt-2 text-smoke">{item.when}</p>
                </div>
                <div className="md:pl-12">
                  <h3 className="text-2xl font-semibold leading-tight tracking-tight md:text-4xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-paper/60">{item.org}</p>
                  <p className="mt-4 max-w-xl leading-relaxed text-paper/75">{item.body}</p>
                  {item.tags && (
                    <ul className="mt-4 flex flex-wrap gap-2" aria-label="Relevant coursework">
                      {item.tags.map((t, k) => (
                        <li key={`${t}-${k}`} className="label rounded-full border border-white/25 px-3 py-1.5">
                          {t}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </FadeUp>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
