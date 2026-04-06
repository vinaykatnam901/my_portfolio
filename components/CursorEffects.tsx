'use client'

import { useEffect, useRef } from 'react'

export default function CursorEffects() {
  const spotlightRef = useRef<HTMLDivElement>(null)
  const trailCanvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: -1000, y: -1000 })
  const trailPointsRef = useRef<{ x: number; y: number; age: number; opacity: number }[]>([])
  const animRef = useRef<number>(0)

  useEffect(() => {
    const spotlight = spotlightRef.current
    const trailCanvas = trailCanvasRef.current
    if (!spotlight || !trailCanvas) return

    const ctx = trailCanvas.getContext('2d')
    if (!ctx) return

    let currentX = -1000
    let currentY = -1000

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      trailCanvas.width = window.innerWidth * dpr
      trailCanvas.height = window.innerHeight * dpr
      trailCanvas.style.width = `${window.innerWidth}px`
      trailCanvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const handleMouse = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }

      // Add trail point
      trailPointsRef.current.push({
        x: e.clientX,
        y: e.clientY,
        age: 0,
        opacity: 0.5,
      })

      // Limit trail length
      if (trailPointsRef.current.length > 30) {
        trailPointsRef.current.shift()
      }
    }

    const animate = () => {
      const mouse = mouseRef.current

      // Smooth follow for spotlight
      currentX += (mouse.x - currentX) * 0.12
      currentY += (mouse.y - currentY) * 0.12

      spotlight.style.transform = `translate(${currentX - 300}px, ${currentY - 300}px)`

      // Draw trail
      const { width, height } = trailCanvas.getBoundingClientRect()
      ctx.clearRect(0, 0, width, height)

      const points = trailPointsRef.current
      for (let i = points.length - 1; i >= 0; i--) {
        points[i].age += 1
        points[i].opacity -= 0.025

        if (points[i].opacity <= 0) {
          points.splice(i, 1)
          continue
        }

        const p = points[i]
        const size = p.opacity * 3

        ctx.beginPath()
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(216, 178, 110, ${p.opacity * 0.3})`
        ctx.fill()
      }

      // Draw connecting line through recent trail points
      if (points.length > 2) {
        ctx.beginPath()
        ctx.moveTo(points[0].x, points[0].y)
        for (let i = 1; i < points.length; i++) {
          ctx.lineTo(points[i].x, points[i].y)
        }
        ctx.strokeStyle = 'rgba(216, 178, 110, 0.06)'
        ctx.lineWidth = 1
        ctx.stroke()
      }

      animRef.current = requestAnimationFrame(animate)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', handleMouse)
    animate()

    return () => {
      cancelAnimationFrame(animRef.current)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouse)
    }
  }, [])

  return (
    <>
      <div ref={spotlightRef} className="cursor-spotlight" aria-hidden="true" />
      <canvas ref={trailCanvasRef} className="cursor-trail-canvas" aria-hidden="true" />
    </>
  )
}
