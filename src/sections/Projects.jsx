import { ArrowUpRight, Github } from 'lucide-react'
import { projects } from '../data/content.js'
import { FadeUp } from '../components/Reveal.jsx'
import SectionHead from '../components/SectionHead.jsx'
import SafeLink from '../components/SafeLink.jsx'
import Img from '../components/Img.jsx'

// Editorial grid: each card gets its own width, ratio and vertical offset.
const layouts = [
  { col: 'lg:col-span-8', ratio: 'aspect-[16/11]', offset: '' },
  { col: 'lg:col-span-4', ratio: 'aspect-[4/5]', offset: 'lg:mt-44' },
  { col: 'lg:col-span-5', ratio: 'aspect-[4/5]', offset: 'lg:-mt-16' },
  { col: 'lg:col-span-7', ratio: 'aspect-[16/11]', offset: 'lg:mt-20' },
]

export function ProjectLinks({ project, tone = 'light' }) {
  const cls =
    tone === 'dark'
      ? 'border-paper/40 hover:bg-paper hover:text-ink'
      : 'border-ink/30 hover:bg-ink hover:text-paper'
  const item = `inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors duration-300 ${cls}`
  return (
    <div className="flex flex-wrap gap-2">
      <SafeLink href={project.github} className={item}>
        <Github size={14} aria-hidden="true" /> GitHub
      </SafeLink>
      <SafeLink href={project.demo} className={item}>
        Live demo <ArrowUpRight size={14} aria-hidden="true" />
      </SafeLink>
    </div>
  )
}

function ProjectCard({ project, index, onOpen }) {
  const l = layouts[index % layouts.length]
  const num = String(index + 1).padStart(2, '0')

  return (
    <FadeUp as="article" className={`col-span-12 ${l.col} ${l.offset}`}>
      <a
        href={`#/project/${project.slug}`}
        onClick={(e) => {
          e.preventDefault()
          onOpen(project.slug)
        }}
        data-cursor="view"
        aria-label={`View ${project.title} project details`}
        className="group block"
      >
        <div className={`relative overflow-hidden bg-ink ${l.ratio}`}>
          <Img
            src={project.image}
            alt={`${project.title} — project preview`}
            className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]"
          />
          <div className="absolute inset-0 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/30" />
          <span className="label absolute left-4 top-4 rounded-full bg-paper px-3 py-1.5 text-ink">
            {project.category}
          </span>
          <span
            aria-hidden="true"
            className="absolute bottom-4 right-4 flex h-24 w-24 scale-50 items-center justify-center rounded-full bg-paper text-center text-[11px] font-semibold leading-tight text-ink opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-100 group-hover:opacity-100 md:h-28 md:w-28"
          >
            View
            <br />
            project
          </span>
        </div>

        <div className="mt-5 flex items-baseline gap-4">
          <span className="label text-smoke">{num}</span>
          <h3 className="relative overflow-hidden pb-1 text-3xl font-extrabold uppercase leading-none tracking-tighter md:text-5xl">
            <span className="block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
              {project.title}
            </span>
            <span
              aria-hidden="true"
              className="absolute inset-0 block translate-y-full font-serif font-normal normal-case italic transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
            >
              {project.title}
            </span>
          </h3>
        </div>
      </a>

      <div className="mt-3 pl-0 md:pl-[3.1rem]">
        <p className="text-sm font-medium text-smoke">{project.subtitle}</p>
        <p className="mt-3 max-w-lg leading-relaxed text-ash">{project.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.tech.map((t, i) => (
            <li key={`${t}-${i}`} className="label rounded-full border border-ink/20 px-3 py-1.5">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-5">
          <ProjectLinks project={project} />
        </div>
      </div>
    </FadeUp>
  )
}

export default function Projects({ onOpen }) {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="bg-paper py-24 text-ink md:py-40"
    >
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead index="03" label="Featured projects" id="work-title" lines={['SELECTED', 'WORK']} />
          <FadeUp className="label pb-2 text-smoke">
            ({String(projects.length).padStart(2, '0')}) projects
          </FadeUp>
        </div>

        <div className="mt-16 grid grid-cols-12 gap-x-8 gap-y-16 md:mt-24 lg:gap-y-8">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} onOpen={onOpen} />
          ))}
        </div>
      </div>
    </section>
  )
}
