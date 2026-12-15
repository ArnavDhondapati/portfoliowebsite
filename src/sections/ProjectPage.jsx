import { useEffect } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { FadeUp, RevealLines } from '../components/Reveal.jsx'
import { ProjectLinks } from './Projects.jsx'
import Img from '../components/Img.jsx'

export default function ProjectPage({ project, next, onBack, onOpen }) {
  useEffect(() => {
    const prev = document.title
    document.title = `${project.title} — Arnav Dondapati`
    return () => {
      document.title = prev
    }
  }, [project.title])

  const meta = [
    { label: 'Category', value: project.category },
    { label: 'Year', value: project.year },
    { label: 'Role', value: project.role },
  ]

  return (
    <article className="bg-ink text-paper">
      <div className="container-x pb-24 pt-28 md:pb-36 md:pt-40">
        <button
          type="button"
          onClick={onBack}
          className="label group inline-flex items-center gap-3"
        >
          <ArrowLeft
            size={16}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:-translate-x-1"
          />
          All work
        </button>

        <RevealLines
          as="h1"
          lines={[project.title.toUpperCase()]}
          immediate
          className="display mt-10 text-[15vw] md:text-[11vw] lg:text-[min(11vw,12rem)]"
        />
        <FadeUp delay={0.3} className="mt-4 font-serif text-2xl italic text-paper/70 md:text-4xl">
          {project.subtitle}
        </FadeUp>

        <FadeUp delay={0.4} className="mt-12 grid grid-cols-2 border-t border-white/15 md:grid-cols-4">
          {meta.map((m) => (
            <div key={m.label} className="border-b border-white/15 py-5 pr-4">
              <p className="label text-smoke">{m.label}</p>
              <p className="mt-2 font-medium">{m.value}</p>
            </div>
          ))}
          <div className="border-b border-white/15 py-5">
            <p className="label text-smoke">Stack</p>
            <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-medium">
              {project.tech.map((t, i) => (
                <li key={`${t}-${i}`}>{t}</li>
              ))}
            </ul>
          </div>
        </FadeUp>

        <FadeUp delay={0.5} className="mt-10 overflow-hidden bg-ash">
          <Img
            src={project.image}
            alt={`${project.title} — project preview`}
            loading="eager"
            className="aspect-[16/10] w-full object-cover md:aspect-[16/9]"
          />
        </FadeUp>

        <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-10 md:mt-28">
          <FadeUp className="label col-span-12 text-smoke lg:col-span-3">Overview</FadeUp>
          <FadeUp
            delay={0.1}
            className="col-span-12 text-2xl font-semibold leading-snug tracking-tight md:text-4xl lg:col-span-9"
          >
            {project.overview}
          </FadeUp>
        </div>

        <div className="mt-16 grid gap-12 border-t border-white/15 pt-12 md:mt-24 md:grid-cols-3 md:gap-10 md:pt-16">
          {project.sections.map((s, i) => (
            <FadeUp key={s.heading} delay={i * 0.08}>
              <p className="label text-smoke">0{i + 1}</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight">{s.heading}</h2>
              <p className="mt-3 leading-relaxed text-paper/70">{s.body}</p>
            </FadeUp>
          ))}
        </div>

        <FadeUp className="mt-16">
          <ProjectLinks project={project} tone="dark" />
        </FadeUp>
      </div>

      {/* Next project */}
      <button
        type="button"
        onClick={() => onOpen(next.slug)}
        data-cursor="view"
        className="group relative block w-full overflow-hidden bg-paper px-5 py-16 text-left text-ink md:px-10 md:py-24"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 translate-y-full bg-mist transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
        />
        <span className="container-x relative flex items-end justify-between gap-6">
          <span>
            <span className="label block text-smoke">Next project</span>
            <span className="display mt-4 block text-[12vw] md:text-[min(8vw,8rem)]">{next.title}</span>
          </span>
          <ArrowRight
            aria-hidden="true"
            className="h-10 w-10 shrink-0 transition-transform duration-500 group-hover:translate-x-3 md:h-16 md:w-16"
          />
        </span>
      </button>
    </article>
  )
}
