import { useState } from 'react'

/** <img> with a graceful grey fallback if the file is missing. */
export default function Img({ src, alt, className = '', ...rest }) {
  const [failed, setFailed] = useState(false)
  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-ash font-mono text-xs uppercase tracking-widest text-smoke ${className}`}
      >
        Add image
      </div>
    )
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  )
}
