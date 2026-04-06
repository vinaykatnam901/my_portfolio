'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

interface SkillOrbitProps {
  skills: { category: string; items: string[] }[]
}

export default function SkillOrbit({ skills }: SkillOrbitProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  const categoryIcons: Record<string, string> = {
    'EDI Standards': '📋',
    'Platforms': '⚙️',
    'Automation': '🔄',
    'Connectivity': '🔗',
  }

  const categoryColors: Record<string, string> = {
    'EDI Standards': '#d8b26e',
    'Platforms': '#6eb8d8',
    'Automation': '#6ed8a0',
    'Connectivity': '#d86e9a',
  }

  return (
    <div ref={ref} className="skill-orbit-container">
      {skills.map((group, groupIndex) => (
        <motion.div
          key={group.category}
          className="skill-orbit-group"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: groupIndex * 0.15 }}
        >
          <div className="skill-orbit-header">
            <span className="skill-orbit-icon">{categoryIcons[group.category] || '🔧'}</span>
            <h3>{group.category}</h3>
          </div>
          <div className="skill-orbit-items">
            {group.items.map((item, itemIndex) => (
              <motion.span
                key={item}
                className="skill-orbit-tag"
                style={{
                  '--accent': categoryColors[group.category] || '#d8b26e',
                } as React.CSSProperties}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{
                  duration: 0.4,
                  delay: groupIndex * 0.15 + itemIndex * 0.06,
                  ease: [0.25, 0.4, 0.25, 1],
                }}
                whileHover={{
                  scale: 1.08,
                  boxShadow: `0 0 20px ${categoryColors[group.category]}40`,
                }}
              >
                {item}
              </motion.span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  )
}
