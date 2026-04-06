'use client'

import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import type { Experience } from '@/types'

interface CareerTimelineProps {
  careers: Experience[]
}

function TimelineCard({ role, index }: { role: Experience; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const isLeft = index % 2 === 0

  return (
    <motion.div
      ref={ref}
      className={`timeline-item ${isLeft ? 'timeline-left' : 'timeline-right'}`}
      initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
    >
      <div className="timeline-dot-wrapper">
        <motion.div
          className="timeline-dot"
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.2, type: 'spring', stiffness: 300 }}
        />
        {index === 0 && (
          <motion.div
            className="timeline-dot-pulse"
            animate={{ scale: [1, 2.5], opacity: [0.6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
          />
        )}
      </div>

      <div className="timeline-card">
        <span className="timeline-duration">{role.duration}</span>
        <h3 className="timeline-position">{role.position}</h3>
        <p className="timeline-company">{role.company}</p>
        <p className="timeline-summary">{role.summary}</p>
        <ul className="timeline-highlights">
          {role.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="timeline-env">
          {role.environment.split(', ').map((tech) => (
            <span key={tech} className="timeline-env-tag">{tech}</span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function CareerTimeline({ careers }: CareerTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 20%'],
  })
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <div ref={containerRef} className="career-timeline">
      <div className="timeline-line-track">
        <motion.div className="timeline-line-fill" style={{ height: lineHeight }} />
      </div>
      {careers.map((role, index) => (
        <TimelineCard key={role.id} role={role} index={index} />
      ))}
    </div>
  )
}
