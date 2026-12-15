import { useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy, Github, Instagram, Linkedin, Send } from 'lucide-react'
import { site } from '../data/content.js'
import { FadeUp, RevealLines } from '../components/Reveal.jsx'
import Magnetic from '../components/Magnetic.jsx'
import Button from '../components/Button.jsx'
import SafeLink from '../components/SafeLink.jsx'

const socials = [
  { key: 'github', label: 'GitHub', Icon: Github },
  { key: 'linkedin', label: 'LinkedIn', Icon: Linkedin },
  { key: 'instagram', label: 'Instagram (optional)', Icon: Instagram },
]

const field =
  'w-full border-0 border-b border-white/25 bg-transparent py-3 text-lg text-paper placeholder:text-paper/30 transition-colors duration-300 focus:border-paper focus:outline-none focus:ring-0'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState('')
  const formRef = useRef(null)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setStatus(`Copy failed — my email is ${site.email}`)
    }
  }

  // No backend needed: the form composes an email in the visitor's mail app.
  const onSubmit = (e) => {
    e.preventDefault()
    const data = new FormData(formRef.current)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const message = String(data.get('message') || '').trim()
    const subject = `Portfolio message from ${name}`
    const body = `${message}\n\n— ${name} (${email})`
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setStatus('Opening your email app… if nothing opens, use the copy button to grab my address.')
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-ink py-24 text-paper md:py-40"
    >
      <div className="container-x">
        <FadeUp className="label flex items-center gap-4">
          <span>(06)</span>
          <span aria-hidden="true" className="h-px w-10 bg-current opacity-40" />
          <span>Contact</span>
        </FadeUp>

        <RevealLines
          as="h2"
          id="contact-title"
          lines={["LET'S BUILD", 'SOMETHING', 'GREAT', 'TOGETHER.']}
          className="display mt-8 text-[12.5vw] md:mt-10 md:text-[10.5vw] lg:text-[min(10.5vw,11rem)]"
        />

        <div className="mt-16 grid grid-cols-12 gap-x-8 gap-y-16 md:mt-24">
          {/* Direct contact */}
          <div className="col-span-12 lg:col-span-5">
            <FadeUp>
              <p className="label text-smoke">Email</p>
              <a
                href={`mailto:${site.email}`}
                className="mt-3 inline-flex items-center gap-3 break-all text-2xl font-semibold tracking-tight underline decoration-white/30 underline-offset-8 transition-colors hover:decoration-paper md:text-3xl"
              >
                {site.email}
                <ArrowUpRight size={22} aria-hidden="true" className="shrink-0" />
              </a>
              <div className="mt-5">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="label inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 transition-colors hover:bg-paper hover:text-ink"
                >
                  {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                  {copied ? 'Copied' : 'Copy email'}
                </button>
                <span className="sr-only" role="status" aria-live="polite">
                  {copied ? 'Email address copied to clipboard' : ''}
                </span>
              </div>
            </FadeUp>

            <FadeUp delay={0.1} className="mt-14">
              <p className="label text-smoke">Elsewhere</p>
              <ul className="mt-4 border-t border-white/15">
                {socials.map(({ key, label, Icon }) => (
                  <li key={key} className="border-b border-white/15">
                    <SafeLink
                      href={site.socials[key]}
                      className="group flex items-center justify-between py-4 text-xl font-medium transition-[padding] duration-300 hover:pl-3"
                    >
                      <span className="flex items-center gap-4">
                        <Icon size={20} aria-hidden="true" />
                        {label}
                      </span>
                      <ArrowUpRight
                        size={20}
                        aria-hidden="true"
                        className="opacity-50 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
                      />
                    </SafeLink>
                  </li>
                ))}
              </ul>
            </FadeUp>
          </div>

          {/* Form */}
          <FadeUp delay={0.1} className="col-span-12 lg:col-span-7">
            <form ref={formRef} onSubmit={onSubmit} className="space-y-8" aria-label="Contact form">
              <div className="grid gap-8 md:grid-cols-2">
                <div>
                  <label htmlFor="name" className="label text-smoke">Your name</label>
                  <input id="name" name="name" type="text" required autoComplete="name" placeholder="Jane Doe" className={field} />
                </div>
                <div>
                  <label htmlFor="email" className="label text-smoke">Your email</label>
                  <input id="email" name="email" type="email" required autoComplete="email" placeholder="jane@company.com" className={field} />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="label text-smoke">Message</label>
                <textarea id="message" name="message" required rows={4} placeholder="Tell me about your project or opportunity…" className={`${field} resize-none`} />
              </div>
              <div className="flex flex-wrap items-center gap-5">
                <Magnetic>
                  <Button type="submit" tone="dark">
                    Send message <Send size={16} aria-hidden="true" />
                  </Button>
                </Magnetic>
                <p role="status" aria-live="polite" className="max-w-sm text-sm text-paper/60">
                  {status}
                </p>
              </div>
            </form>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
