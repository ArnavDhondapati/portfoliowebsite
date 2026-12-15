const ease = 'ease-[cubic-bezier(0.22,1,0.36,1)]'

// tone = the background the button sits on.
const styles = {
  light: {
    solid: { base: 'border-ink bg-ink text-paper', fill: 'bg-paper', hover: 'group-hover:text-ink' },
    outline: { base: 'border-ink/70 text-ink', fill: 'bg-ink', hover: 'group-hover:text-paper' },
  },
  dark: {
    solid: { base: 'border-paper bg-paper text-ink', fill: 'bg-ink', hover: 'group-hover:text-paper' },
    outline: { base: 'border-paper/40 text-paper', fill: 'bg-paper', hover: 'group-hover:text-ink' },
  },
}

/** Pill button / link with a sliding fill on hover. Renders a muted item when `disabled`. */
export default function Button({
  href,
  onClick,
  tone = 'light',
  variant = 'solid',
  disabled = false,
  download,
  type,
  children,
  className = '',
  ...rest
}) {
  const s = styles[tone][variant]
  const base = `group relative inline-flex items-center justify-center overflow-hidden rounded-full border px-6 py-3.5 text-sm font-semibold md:px-7 md:py-4 ${s.base} ${className}`

  if (disabled) {
    return (
      <span
        aria-disabled="true"
        title="Add this link in src/data/content.js"
        className={`${base} cursor-not-allowed opacity-40`}
      >
        <span className="inline-flex items-center gap-2.5">{children}</span>
      </span>
    )
  }

  const inner = (
    <>
      <span
        aria-hidden="true"
        className={`absolute inset-0 translate-y-[101%] rounded-full transition-transform duration-500 ${ease} group-hover:translate-y-0 ${s.fill}`}
      />
      <span className={`relative z-10 inline-flex items-center gap-2.5 transition-colors duration-500 ${s.hover}`}>
        {children}
      </span>
    </>
  )

  if (href) {
    const external = /^https?:/.test(href)
    return (
      <a
        href={href}
        onClick={onClick}
        download={download}
        className={base}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {inner}
      </a>
    )
  }

  return (
    <button type={type ?? 'button'} onClick={onClick} className={base} {...rest}>
      {inner}
    </button>
  )
}
