/** Infinite horizontal ticker. Content is repeated so the loop is seamless. */
export default function Marquee({ items, reverse = false, className = '', itemClassName = '' }) {
  const row = (hidden) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center"
    >
      {items.map((item, i) => (
        <li key={`${item}-${i}`} className="flex items-center">
          <span
            className={`cursor-default px-5 transition-colors duration-500 md:px-8 ${itemClassName}`}
          >
            {item}
          </span>
          <span aria-hidden="true" className="font-serif text-[0.5em] italic opacity-50">
            ✦
          </span>
        </li>
      ))}
    </ul>
  )

  return (
    <div className={`overflow-hidden ${className}`}>
      <div
        className={`marquee-track pause-on-hover flex w-max whitespace-nowrap ${
          reverse ? 'animate-marquee-reverse' : 'animate-marquee'
        }`}
      >
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
