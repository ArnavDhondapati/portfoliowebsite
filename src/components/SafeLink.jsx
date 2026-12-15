/**
 * A link that never ships broken: with an empty `href` it renders as a muted,
 * non-interactive item telling you where to add the URL.
 */
export default function SafeLink({ href, children, className = '', disabledClassName = '', external = true, ...rest }) {
  if (!href) {
    return (
      <span
        aria-disabled="true"
        title="Add this link in src/data/content.js"
        className={`${className} cursor-not-allowed opacity-40 ${disabledClassName}`}
      >
        {children}
      </span>
    )
  }
  const ext = external && /^https?:/.test(href)
  return (
    <a
      href={href}
      className={className}
      {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
    </a>
  )
}
