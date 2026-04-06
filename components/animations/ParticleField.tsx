'use client'

import { useEffect, useRef, useCallback } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  baseRadius: number
  opacity: number
  baseOpacity: number
  pulseSpeed: number
  pulseOffset: number
}

export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: -1000, y: -1000 })
  const particlesRef = useRef<Particle[]>([])
  const animationRef = useRef<number>(0)
  const dimensionsRef = useRef({ w: 0, h: 0 })
  const timeRef = useRef(0)

  const initParticles = useCallback((w: number, h: number) => {
    const count = Math.min(Math.floor((w * h) / 6000), 180)
    const particles: Particle[] = []
    for (let i = 0; i < count; i++) {
      const baseRadius = Math.random() * 2 + 0.5
      const baseOpacity = Math.random() * 0.5 + 0.15
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: baseRadius,
        baseRadius,
        opacity: baseOpacity,
        baseOpacity,
        pulseSpeed: Math.random() * 0.02 + 0.005,
        pulseOffset: Math.random() * Math.PI * 2,
      })
    }
    particlesRef.current = particles
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      const rect = canvas.parentElement?.getBoundingClientRect()
      if (!rect) return
      const w = rect.width
      const h = rect.height
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      dimensionsRef.current = { w, h }
      if (particlesRef.current.length === 0) {
        initParticles(w, h)
      }
    }

    const handleMouse = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }
    }

    const handleLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 }
    }

    resize()
    window.addEventListener('resize', resize)
    canvas.addEventListener('mousemove', handleMouse)
    canvas.addEventListener('mouseleave', handleLeave)

    const animate = () => {
      const { w, h } = dimensionsRef.current
      ctx.clearRect(0, 0, w, h)
      const particles = particlesRef.current
      const mouse = mouseRef.current
      const connectionDistance = 150
      const mouseRadius = 220
      const mouseAttractionRadius = 350
      timeRef.current += 1

      // Draw mouse glow
      const mouseOnCanvas = mouse.x > -500 && mouse.y > -500
      if (mouseOnCanvas) {
        const gradient = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, mouseAttractionRadius)
        gradient.addColorStop(0, 'rgba(216, 178, 110, 0.06)')
        gradient.addColorStop(0.5, 'rgba(216, 178, 110, 0.02)')
        gradient.addColorStop(1, 'rgba(216, 178, 110, 0)')
        ctx.fillStyle = gradient
        ctx.fillRect(0, 0, w, h)
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]

        // Distance to mouse
        const dxm = p.x - mouse.x
        const dym = p.y - mouse.y
        const distMouse = Math.sqrt(dxm * dxm + dym * dym)

        // Mouse attraction (gentle pull toward cursor from far away)
        if (mouseOnCanvas && distMouse < mouseAttractionRadius && distMouse > mouseRadius * 0.5) {
          const attractForce = (1 - distMouse / mouseAttractionRadius) * 0.015
          p.vx -= (dxm / distMouse) * attractForce
          p.vy -= (dym / distMouse) * attractForce
        }

        // Mouse repulsion (push away when too close)
        if (distMouse < mouseRadius && distMouse > 0) {
          const force = (mouseRadius - distMouse) / mouseRadius
          p.vx += (dxm / distMouse) * force * 0.35
          p.vy += (dym / distMouse) * force * 0.35
        }

        // Particles near mouse glow brighter and larger
        if (distMouse < mouseAttractionRadius) {
          const proximity = 1 - distMouse / mouseAttractionRadius
          p.radius = p.baseRadius + proximity * 2.5
          p.opacity = Math.min(p.baseOpacity + proximity * 0.5, 1)
        } else {
          // Gentle pulse
          const pulse = Math.sin(timeRef.current * p.pulseSpeed + p.pulseOffset)
          p.radius = p.baseRadius + pulse * 0.3
          p.opacity = p.baseOpacity + pulse * 0.05
        }

        // Damping
        p.vx *= 0.985
        p.vy *= 0.985

        p.x += p.vx
        p.y += p.vy

        // Wrap around
        if (p.x < -10) p.x = w + 10
        if (p.x > w + 10) p.x = -10
        if (p.y < -10) p.y = h + 10
        if (p.y > h + 10) p.y = -10

        // Draw particle with glow
        if (p.opacity > 0.3) {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(216, 178, 110, ${p.opacity * 0.1})`
          ctx.fill()
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(216, 178, 110, ${p.opacity})`
        ctx.fill()

        // Draw connections between particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j]
          const dx = p.x - p2.x
          const dy = p.y - p2.y
          const dist = Math.sqrt(dx * dx + dy * dy)

          // Increase connection distance near mouse
          const midX = (p.x + p2.x) / 2
          const midY = (p.y + p2.y) / 2
          const midToMouse = Math.sqrt((midX - mouse.x) ** 2 + (midY - mouse.y) ** 2)
          const boostedDist = midToMouse < mouseAttractionRadius
            ? connectionDistance + (1 - midToMouse / mouseAttractionRadius) * 80
            : connectionDistance

          if (dist < boostedDist) {
            const alpha = (1 - dist / boostedDist) * (midToMouse < mouseAttractionRadius ? 0.3 : 0.12)
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = `rgba(216, 178, 110, ${alpha})`
            ctx.lineWidth = midToMouse < mouseAttractionRadius
              ? 0.5 + (1 - midToMouse / mouseAttractionRadius) * 1
              : 0.5
            ctx.stroke()
          }
        }

        // Draw lines from particles to mouse
        if (mouseOnCanvas && distMouse < mouseRadius * 1.8) {
          const alpha = (1 - distMouse / (mouseRadius * 1.8)) * 0.4
          const lineWidth = (1 - distMouse / (mouseRadius * 1.8)) * 1.2 + 0.3
          ctx.beginPath()
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(mouse.x, mouse.y)
          ctx.strokeStyle = `rgba(240, 215, 166, ${alpha})`
          ctx.lineWidth = lineWidth
          ctx.stroke()
        }
      }

      // Draw cursor node
      if (mouseOnCanvas) {
        const cursorPulse = Math.sin(timeRef.current * 0.05) * 0.3 + 0.7
        ctx.beginPath()
        ctx.arc(mouse.x, mouse.y, 4, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(240, 215, 166, ${cursorPulse})`
        ctx.fill()

        ctx.beginPath()
        ctx.arc(mouse.x, mouse.y, 8, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(216, 178, 110, ${cursorPulse * 0.4})`
        ctx.lineWidth = 1
        ctx.stroke()
      }

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationRef.current)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('mousemove', handleMouse)
      canvas.removeEventListener('mouseleave', handleLeave)
    }
  }, [initParticles])

  return (
    <canvas
      ref={canvasRef}
      className="particle-field"
      aria-hidden="true"
    />
  )
}
