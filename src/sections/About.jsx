import { about } from '../data/content.js'
import { FadeUp } from '../components/Reveal.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ScrollWords from '../components/ScrollWords.jsx'
import Counter from '../components/Counter.jsx'

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="bg-mist py-24 text-ink md:py-40"
    >
      <div className="container-x">
        <SectionHead index="01" label="About me" id="about-title" lines={['ABOUT', 'ME']} />

        <ScrollWords
          text={about.statement}
          className="mt-14 max-w-5xl text-[clamp(1.7rem,4.2vw,4rem)] font-semibold leading-[1.08] tracking-tight md:mt-20"
        />

        <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-12 md:mt-24">
          <FadeUp className="col-span-12 lg:col-span-5">
            <p className="max-w-md text-lg leading-relaxed text-ash">{about.body}</p>
          </FadeUp>

          <FadeUp delay={0.1} className="col-span-12 lg:col-span-7">
            <dl className="border-t border-ink/20">
              {about.details.map((d) => (
                <div
                  key={d.label}
                  className="grid grid-cols-1 gap-1 border-b border-ink/20 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6 md:py-5"
                >
                  <dt className="label text-smoke">{d.label}</dt>
                  <dd className="text-lg font-medium leading-snug">{d.value}</dd>
                </div>
              ))}
            </dl>
          </FadeUp>
        </div>

        {/* Stats */}
        <ul className="mt-20 grid grid-cols-2 border-t border-ink/20 md:mt-28 lg:grid-cols-4">
          {about.stats.map((s, i) => (
            <FadeUp
              as="li"
              key={s.label}
              delay={i * 0.08}
              className={`border-b border-ink/20 py-8 pr-4 md:py-10 ${
                i % 2 === 1 ? 'pl-4 sm:pl-6' : ''
              } ${i > 0 ? 'lg:border-l lg:pl-8' : ''} ${i === 2 ? 'border-t-0' : ''}`}
            >
              <Counter
                value={s.value}
                className={`block font-sans text-[16vw] font-extrabold leading-none tracking-tighter sm:text-7xl lg:text-8xl ${
                  typeof s.value === 'number' ? '' : 'text-ink/20'
                }`}
              />
              <p className="label mt-4 text-smoke">{s.label}</p>
            </FadeUp>
          ))}
        </ul>
      </div>
    </section>
  )
}
