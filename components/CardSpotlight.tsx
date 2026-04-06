'use client'

import { useEffect } from 'react'

export default function CardSpotlight() {
  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      const cards = document.querySelectorAll(
        '.glass-card, .project-card-inner, .timeline-card, .detail-panel-inner, .contact-method-card, .impact-stat'
      )
      cards.forEach((card) => {
        const rect = (card as HTMLElement).getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        ;(card as HTMLElement).style.setProperty('--mouse-x', `${x}px`)
        ;(card as HTMLElement).style.setProperty('--mouse-y', `${y}px`)
      })
    }

    window.addEventListener('mousemove', handleMouse)
    return () => window.removeEventListener('mousemove', handleMouse)
  }, [])

  return null
}
