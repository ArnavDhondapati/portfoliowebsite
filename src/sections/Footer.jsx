import { ArrowUp, Github, Instagram, Linkedin } from 'lucide-react'
import { nav, site } from '../data/content.js'
import { scrollToY } from '../lib/scroll.js'
import Magnetic from '../components/Magnetic.jsx'
import SafeLink from '../components/SafeLink.jsx'

const socials = [
  { key: 'github', label: 'GitHub', Icon: Github },
  { key: 'linkedin', label: 'LinkedIn', Icon: Linkedin },
  { key: 'instagram', label: 'Instagram', Icon: Instagram },
]

export default function Footer({ onNavigate }) {
  const [first, ...rest] = site.name.toUpperCase().split(' ')

  return (
    <footer className="overflow-hidden bg-paper pt-20 text-ink md:pt-28">
      <div className="container-x">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 md:col-span-4">
            <p className="text-2xl font-semibold tracking-tight">{site.name}</p>
            <p className="label mt-3 text-smoke">{site.role}</p>
          </div>

          <nav aria-label="Footer" className="col-span-6 md:col-span-4 md:col-start-6">
            <p className="label text-smoke">Navigate</p>
            <ul className="mt-4 space-y-2">
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigate(item.id)
                    }}
                    className="inline-block font-medium transition-transform duration-300 hover:translate-x-1"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-6 md:col-span-3">
            <p className="label text-smoke">Social</p>
            <ul className="mt-4 space-y-2">
              {socials.map(({ key, label, Icon }) => (
                <li key={key}>
                  <SafeLink
                    href={site.socials[key]}
                    className="inline-flex items-center gap-2 font-medium transition-transform duration-300 hover:translate-x-1"
                  >
                    <Icon size={16} aria-hidden="true" /> {label}
                  </SafeLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Oversized outlined name */}
      <p
        role="img"
        aria-label={site.name}
        className="display outline-text mt-16 select-none whitespace-nowrap px-4 pb-4 text-center text-[13.4vw] leading-[0.92] tracking-[-0.03em] transition-colors duration-700 [--fill:#f6f6f4] [--stroke:#0b0b0b] hover:text-ink md:mt-24 md:text-[10.4vw]"
      >
        <span aria-hidden="true">{first}</span>
        <br className="md:hidden" />
        <span aria-hidden="true"> {rest.join(' ')}</span>
      </p>

      <div className="container-x">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 py-6">
          <p className="label text-smoke">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <Magnetic>
            <button
              type="button"
              onClick={() => scrollToY(0)}
              className="label group inline-flex items-center gap-3 rounded-full border border-ink/30 px-4 py-2.5 transition-colors duration-300 hover:bg-ink hover:text-paper"
            >
              Back to top
              <ArrowUp
                size={14}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  )
}
