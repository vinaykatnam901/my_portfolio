'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

interface TextRevealProps {
  text: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  className?: string
  delay?: number
  staggerDelay?: number
  once?: boolean
}

export default function TextReveal({
  text,
  as: Tag = 'h1',
  className = '',
  delay = 0,
  staggerDelay = 0.04,
  once = true,
}: TextRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once, margin: '-40px' })
  const words = text.split(' ')

  return (
    <Tag className={`text-reveal ${className}`} ref={ref as any}>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden
        className="text-reveal-words"
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={{
          visible: { transition: { staggerChildren: staggerDelay, delayChildren: delay } },
          hidden: {},
        }}
      >
        {words.map((word, i) => (
          <span key={i} className="text-reveal-word-wrapper">
            <motion.span
              className="text-reveal-word"
              variants={{
                hidden: { y: '110%', rotateX: -80, opacity: 0 },
                visible: {
                  y: '0%',
                  rotateX: 0,
                  opacity: 1,
                  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
                },
              }}
            >
              {word}
            </motion.span>
            {i < words.length - 1 && '\u00A0'}
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}
