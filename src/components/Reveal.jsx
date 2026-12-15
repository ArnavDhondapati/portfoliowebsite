import { motion, useReducedMotion } from 'motion/react'

const ease = [0.22, 1, 0.36, 1]

/** Fade + rise when scrolled into view. */
export function FadeUp({ children, delay = 0, y = 32, className = '', as = 'div', ...rest }) {
  const reduce = useReducedMotion()
  const Tag = motion[as] ?? motion.div
  if (reduce) {
    const Plain = as
    return (
      <Plain className={className} {...rest}>
        {children}
      </Plain>
    )
  }
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.9, delay, ease }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/**
 * Headline text reveal: each line slides up out of a clipping mask.
 * `lines` is an array of strings or React nodes.
 */
export function RevealLines({
  lines,
  as: Tag = 'div',
  className = '',
  lineClassName = '',
  delay = 0,
  stagger = 0.1,
  immediate = false,
  ...rest
}) {
  const reduce = useReducedMotion()
  const trigger = immediate
    ? { animate: 'show' }
    : { whileInView: 'show', viewport: { once: true, margin: '0px 0px -60px 0px' } }

  return (
    <Tag className={className} {...rest}>
      {lines.map((line, i) => (
        // Small vertical padding keeps descenders / negative leading from being clipped.
        <span
          key={i}
          className={`block overflow-hidden pb-[0.08em] pr-[0.06em] -mb-[0.08em] -mr-[0.06em] ${lineClassName}`}
        >
          {reduce ? (
            <span className="block">{line}</span>
          ) : (
            <motion.span
              className="block"
              initial="hidden"
              {...trigger}
              variants={{
                hidden: { y: '108%' },
                show: {
                  y: '0%',
                  transition: { duration: 1.05, ease, delay: delay + i * stagger },
                },
              }}
            >
              {line}
            </motion.span>
          )}
        </span>
      ))}
    </Tag>
  )
}
