import { skills } from '../data/content.js'
import { FadeUp } from '../components/Reveal.jsx'
import SectionHead from '../components/SectionHead.jsx'
import Marquee from '../components/Marquee.jsx'

// Unique skill names for the ticker (JavaScript appears in two categories).
const unique = [...new Set(skills.flatMap((c) => c.items))]
const half = Math.ceil(unique.length / 2)
const rowA = unique.slice(0, half)
const rowB = unique.slice(half)

const tickerItem =
  'outline-text [--fill:#0b0b0b] [--stroke:#f6f6f4] font-sans text-[16vw] font-extrabold uppercase leading-[1.05] tracking-[-0.04em] hover:text-paper md:text-[9vw]'

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="overflow-hidden bg-ink py-24 text-paper md:py-40"
    >
      <div className="container-x">
        <SectionHead
          index="02"
          label="Skills & technologies"
          id="skills-title"
          lines={['SKILLS &', 'TECHNOLOGIES']}
        />
      </div>

      {/* Horizontal tickers */}
      <div className="mt-16 space-y-2 md:mt-24 md:space-y-4" aria-label="Technologies I work with">
        <Marquee items={rowA} itemClassName={tickerItem} />
        <Marquee items={rowB} reverse itemClassName={tickerItem} />
      </div>

      {/* Categories */}
      <div className="container-x mt-20 md:mt-32">
        {skills.map((group, i) => (
          <FadeUp
            key={group.category}
            className="grid grid-cols-12 gap-x-6 gap-y-5 border-t border-white/15 py-8 md:py-10"
          >
            <p className="label col-span-12 flex gap-4 text-smoke md:col-span-4">
              <span>0{i + 1}</span>
              {group.category}
            </p>
            <ul className="group/list col-span-12 flex flex-wrap gap-x-7 gap-y-1 md:col-span-8 md:gap-x-10">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="cursor-default text-[2.1rem] font-semibold leading-tight tracking-tight transition-all duration-500 hover:!text-paper hover:translate-x-1 group-hover/list:text-paper/25 md:text-5xl lg:text-6xl"
                >
                  {item}
                </li>
              ))}
            </ul>
          </FadeUp>
        ))}
        <div className="border-t border-white/15" />
      </div>
    </section>
  )
}
