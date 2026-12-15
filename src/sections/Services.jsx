import { services } from '../data/content.js'
import { FadeUp } from '../components/Reveal.jsx'
import SectionHead from '../components/SectionHead.jsx'

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="bg-paper py-24 text-ink md:py-40"
    >
      <div className="container-x">
        <SectionHead index="05" label="What I do" id="services-title" lines={['WHAT', 'I DO']} />

        <ol className="mt-16 md:mt-24">
          {services.map((s, i) => (
            <FadeUp as="li" key={s.title} delay={0.04} className="border-t border-ink/20 last:border-b">
              <div className="group relative overflow-hidden">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 translate-y-full bg-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
                />
                <div className="relative grid grid-cols-12 items-baseline gap-x-6 gap-y-3 px-0 py-7 transition-[color,padding] duration-500 group-hover:px-4 group-hover:text-paper md:py-10 md:group-hover:px-8">
                  <span className="label col-span-2 text-smoke transition-colors duration-500 group-hover:text-paper/60 md:col-span-1">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="col-span-10 text-[clamp(1.6rem,3.8vw,3.8rem)] font-extrabold uppercase leading-[0.95] tracking-tighter md:col-span-6">
                    {s.title}
                  </h3>
                  <p className="col-span-10 col-start-3 max-w-md leading-relaxed text-ash transition-colors duration-500 group-hover:text-paper/75 md:col-span-4 md:col-start-8 md:col-end-13 md:justify-self-end">
                    {s.body}
                  </p>
                </div>
              </div>
            </FadeUp>
          ))}
        </ol>
      </div>
    </section>
  )
}
