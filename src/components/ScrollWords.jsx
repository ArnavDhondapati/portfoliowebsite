import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'

function Word({ word, range, progress }) {
  const opacity = useTransform(progress, range, [0.16, 1])
  return (
    <motion.span style={{ opacity }} className="inline-block pr-[0.26em]">
      {word}
    </motion.span>
  )
}

function Animated({ text, className }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.88', 'end 0.55'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <Word
          key={`${word}-${i}`}
          word={word}
          progress={scrollYProgress}
          range={[i / words.length, Math.min(1, (i + 1.6) / words.length)]}
        />
      ))}
    </p>
  )
}

/** Paragraph whose words light up as you scroll past it. */
export default function ScrollWords({ text, className = '' }) {
  const reduce = useReducedMotion()
  if (reduce) return <p className={className}>{text}</p>
  return <Animated text={text} className={className} />
}
