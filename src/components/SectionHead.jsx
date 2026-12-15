import { FadeUp, RevealLines } from './Reveal.jsx'

/** Numbered eyebrow label + oversized, line-revealed heading. */
export default function SectionHead({ index, label, lines, id, className = '' }) {
  return (
    <div className={className}>
      <FadeUp className="label flex items-center gap-4">
        <span>({index})</span>
        <span aria-hidden="true" className="h-px w-10 bg-current opacity-40" />
        <span>{label}</span>
      </FadeUp>
      <RevealLines
        as="h2"
        id={id}
        lines={lines}
        className="display mt-8 text-[11.5vw] md:mt-10 md:text-[9vw] lg:text-[min(9vw,9rem)]"
      />
    </div>
  )
}
