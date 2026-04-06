'use client'

import { useEffect, useRef } from 'react'

export default function InteractiveGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: -1000, y: -1000 })
  const animRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const gridSize = 50
    const dotRadius = 1
    const mouseRadius = 200

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const handleMouse = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY + window.scrollY }
    }

    const handleScroll = () => {
      // Keep mouse relative to document
    }

    const animate = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      const scrollY = window.scrollY
      ctx.clearRect(0, 0, w, h)

      const mouse = mouseRef.current
      const cols = Math.ceil(w / gridSize) + 1
      const rows = Math.ceil(h / gridSize) + 1
      const offsetX = (w % gridSize) / 2
      const offsetY = (scrollY % gridSize)

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x = col * gridSize + offsetX
          const y = row * gridSize - offsetY
          const absY = y + scrollY

          const dx = x - mouse.x
          const dy = absY - mouse.y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < mouseRadius) {
            const proximity = 1 - dist / mouseRadius
            const r = dotRadius + proximity * 3
            const alpha = 0.03 + proximity * 0.35

            // Push dots away from cursor
            const pushForce = proximity * 8
            const px = x + (dx / dist) * pushForce
            const py = y + (dy / (dist || 1)) * pushForce

            // Glow
            if (proximity > 0.3) {
              ctx.beginPath()
              ctx.arc(px, py, r * 4, 0, Math.PI * 2)
              ctx.fillStyle = `rgba(216, 178, 110, ${proximity * 0.08})`
              ctx.fill()
            }

            ctx.beginPath()
            ctx.arc(px, py, r, 0, Math.PI * 2)
            ctx.fillStyle = `rgba(216, 178, 110, ${alpha})`
            ctx.fill()
          } else {
            ctx.beginPath()
            ctx.arc(x, y, dotRadius, 0, Math.PI * 2)
            ctx.fillStyle = 'rgba(247, 242, 232, 0.03)'
            ctx.fill()
          }
        }
      }

      animRef.current = requestAnimationFrame(animate)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', handleMouse)
    window.addEventListener('scroll', handleScroll)
    animate()

    return () => {
      cancelAnimationFrame(animRef.current)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouse)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="interactive-grid"
      aria-hidden="true"
    />
  )
}
