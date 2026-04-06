'use client'

import { motion } from 'framer-motion'
import { type ReactNode } from 'react'

interface FloatingElementProps {
  children: ReactNode
  duration?: number
  distance?: number
  delay?: number
  className?: string
}

export default function FloatingElement({
  children,
  duration = 4,
  distance = 12,
  delay = 0,
  className = '',
}: FloatingElementProps) {
  return (
    <motion.div
      className={className}
      animate={{
        y: [-distance, distance, -distance],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
    >
      {children}
    </motion.div>
  )
}
