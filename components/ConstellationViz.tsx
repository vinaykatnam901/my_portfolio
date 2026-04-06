'use client'

import { useEffect, useRef, useCallback } from 'react'
import { motion, useInView } from 'framer-motion'

interface Node {
  id: string
  label: string
  x: number
  y: number
  category: string
  radius: number
}

interface Connection {
  from: string
  to: string
}

interface TravelingParticle {
  fromIdx: number
  toIdx: number
  progress: number
  speed: number
}

const CATEGORIES: Record<string, { color: string; glow: string }> = {
  'EDI Standards': { color: '#d8b26e', glow: 'rgba(216, 178, 110, 0.4)' },
  'Platforms': { color: '#818cf8', glow: 'rgba(129, 140, 248, 0.4)' },
  'Automation': { color: '#34d399', glow: 'rgba(52, 211, 153, 0.4)' },
  'Connectivity': { color: '#22d3ee', glow: 'rgba(34, 211, 238, 0.4)' },
  'Analytics': { color: '#f472b6', glow: 'rgba(244, 114, 182, 0.4)' },
}

// Node positions laid out as a constellation (normalized 0-1, will be scaled)
const NODES: Node[] = [
  // EDI Standards - center cluster
  { id: '837', label: '837P/I', x: 0.35, y: 0.25, category: 'EDI Standards', radius: 22 },
  { id: '834', label: '834', x: 0.45, y: 0.15, category: 'EDI Standards', radius: 20 },
  { id: '835', label: '835', x: 0.55, y: 0.22, category: 'EDI Standards', radius: 18 },
  { id: '270', label: '270/271', x: 0.42, y: 0.35, category: 'EDI Standards', radius: 19 },
  { id: '277', label: '277CA', x: 0.52, y: 0.33, category: 'EDI Standards', radius: 16 },
  { id: '850', label: '850/856', x: 0.60, y: 0.12, category: 'EDI Standards', radius: 17 },
  { id: '997', label: '997/999', x: 0.30, y: 0.15, category: 'EDI Standards', radius: 16 },

  // Platforms - left side
  { id: 'cleo', label: 'Cleo CIC', x: 0.12, y: 0.30, category: 'Platforms', radius: 24 },
  { id: 'sterling', label: 'IBM Sterling', x: 0.08, y: 0.50, category: 'Platforms', radius: 23 },
  { id: 'gentran', label: 'Gentran', x: 0.18, y: 0.60, category: 'Platforms', radius: 18 },
  { id: 'edifecs', label: 'Edifecs', x: 0.15, y: 0.42, category: 'Platforms', radius: 17 },
  { id: 'mulesoft', label: 'MuleSoft', x: 0.22, y: 0.52, category: 'Platforms', radius: 17 },

  // Automation - right side
  { id: 'lambda', label: 'AWS Lambda', x: 0.80, y: 0.28, category: 'Automation', radius: 23 },
  { id: 's3', label: 'S3', x: 0.88, y: 0.38, category: 'Automation', radius: 16 },
  { id: 'cloudwatch', label: 'CloudWatch', x: 0.85, y: 0.18, category: 'Automation', radius: 18 },
  { id: 'python', label: 'Python', x: 0.75, y: 0.42, category: 'Automation', radius: 21 },
  { id: 'bpml', label: 'BPML/GPM', x: 0.90, y: 0.50, category: 'Automation', radius: 17 },
  { id: 'scheduler', label: 'Scheduler', x: 0.72, y: 0.15, category: 'Automation', radius: 16 },

  // Connectivity - bottom left
  { id: 'as2', label: 'AS2', x: 0.25, y: 0.78, category: 'Connectivity', radius: 19 },
  { id: 'sftp', label: 'SFTP', x: 0.35, y: 0.85, category: 'Connectivity', radius: 18 },
  { id: 'pgp', label: 'PGP', x: 0.15, y: 0.85, category: 'Connectivity', radius: 16 },
  { id: 'ssl', label: 'SSL/TLS', x: 0.30, y: 0.92, category: 'Connectivity', radius: 17 },
  { id: 'rest', label: 'REST', x: 0.45, y: 0.78, category: 'Connectivity', radius: 17 },
  { id: 'soap', label: 'SOAP', x: 0.42, y: 0.92, category: 'Connectivity', radius: 15 },

  // Analytics - bottom right
  { id: 'sql', label: 'SQL', x: 0.65, y: 0.70, category: 'Analytics', radius: 22 },
  { id: 'bigquery', label: 'BigQuery', x: 0.78, y: 0.75, category: 'Analytics', radius: 19 },
  { id: 'powerbi', label: 'Power BI', x: 0.72, y: 0.85, category: 'Analytics', radius: 18 },
  { id: 'splunk', label: 'Splunk', x: 0.60, y: 0.82, category: 'Analytics', radius: 17 },
  { id: 'kibana', label: 'Kibana', x: 0.85, y: 0.65, category: 'Analytics', radius: 16 },
]

const CONNECTIONS: Connection[] = [
  // EDI internal
  { from: '837', to: '834' }, { from: '834', to: '835' }, { from: '835', to: '277' },
  { from: '270', to: '277' }, { from: '837', to: '270' }, { from: '834', to: '997' },
  { from: '835', to: '850' }, { from: '997', to: '837' },
  // Platforms internal
  { from: 'cleo', to: 'sterling' }, { from: 'sterling', to: 'gentran' },
  { from: 'cleo', to: 'edifecs' }, { from: 'edifecs', to: 'mulesoft' },
  { from: 'gentran', to: 'mulesoft' },
  // Automation internal
  { from: 'lambda', to: 's3' }, { from: 'lambda', to: 'cloudwatch' },
  { from: 'python', to: 'lambda' }, { from: 'bpml', to: 's3' },
  { from: 'scheduler', to: 'lambda' }, { from: 'python', to: 'bpml' },
  // Connectivity internal
  { from: 'as2', to: 'sftp' }, { from: 'sftp', to: 'ssl' },
  { from: 'pgp', to: 'as2' }, { from: 'rest', to: 'soap' },
  { from: 'sftp', to: 'pgp' }, { from: 'rest', to: 'sftp' },
  // Analytics internal
  { from: 'sql', to: 'bigquery' }, { from: 'bigquery', to: 'powerbi' },
  { from: 'sql', to: 'splunk' }, { from: 'splunk', to: 'kibana' },
  { from: 'bigquery', to: 'kibana' },
  // Cross-category
  { from: '837', to: 'cleo' }, { from: '834', to: 'cleo' },
  { from: 'cleo', to: 'lambda' }, { from: 'sterling', to: 'bpml' },
  { from: 'lambda', to: 'sql' }, { from: 'python', to: 'sql' },
  { from: 'sterling', to: 'as2' }, { from: 'cleo', to: 'sftp' },
  { from: 'sql', to: 'splunk' }, { from: 'python', to: 'bigquery' },
  { from: '270', to: 'rest' }, { from: 'mulesoft', to: 'rest' },
]

export default function ConstellationViz() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })
  const mouseRef = useRef({ x: -1000, y: -1000 })
  const animRef = useRef<number>(0)
  const timeRef = useRef(0)
  const particlesRef = useRef<TravelingParticle[]>([])
  const revealRef = useRef(0)

  const getNodePos = useCallback((node: Node, w: number, h: number) => {
    const padding = 40
    return {
      x: padding + node.x * (w - padding * 2),
      y: padding + node.y * (h - padding * 2),
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      const container = canvas.parentElement
      if (!container) return
      const rect = container.getBoundingClientRect()
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      canvas.style.width = `${rect.width}px`
      canvas.style.height = `${rect.height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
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

    // Spawn traveling particles
    const spawnParticle = () => {
      if (particlesRef.current.length < 15) {
        const connIdx = Math.floor(Math.random() * CONNECTIONS.length)
        const conn = CONNECTIONS[connIdx]
        const fromIdx = NODES.findIndex(n => n.id === conn.from)
        const toIdx = NODES.findIndex(n => n.id === conn.to)
        if (fromIdx >= 0 && toIdx >= 0) {
          particlesRef.current.push({
            fromIdx,
            toIdx,
            progress: 0,
            speed: 0.003 + Math.random() * 0.004,
          })
        }
      }
    }

    const animate = () => {
      const container = canvas.parentElement
      if (!container) return
      const rect = container.getBoundingClientRect()
      const w = rect.width
      const h = rect.height
      timeRef.current += 1

      // Reveal animation
      if (isInView && revealRef.current < 1) {
        revealRef.current = Math.min(revealRef.current + 0.012, 1)
      }
      const reveal = revealRef.current

      ctx.clearRect(0, 0, w, h)
      const mouse = mouseRef.current
      const mouseRadius = 180

      // Spawn particles periodically
      if (timeRef.current % 30 === 0) spawnParticle()

      // Draw connections
      for (const conn of CONNECTIONS) {
        const fromNode = NODES.find(n => n.id === conn.from)
        const toNode = NODES.find(n => n.id === conn.to)
        if (!fromNode || !toNode) continue

        const from = getNodePos(fromNode, w, h)
        const to = getNodePos(toNode, w, h)

        const midX = (from.x + to.x) / 2
        const midY = (from.y + to.y) / 2
        const distToMouse = Math.sqrt((midX - mouse.x) ** 2 + (midY - mouse.y) ** 2)
        const isNearMouse = distToMouse < mouseRadius

        const alpha = (isNearMouse ? 0.25 + (1 - distToMouse / mouseRadius) * 0.3 : 0.08) * reveal
        const lineWidth = isNearMouse ? 0.8 + (1 - distToMouse / mouseRadius) * 0.8 : 0.5

        ctx.beginPath()
        ctx.moveTo(from.x, from.y)
        ctx.lineTo(to.x, to.y)
        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`
        ctx.lineWidth = lineWidth
        ctx.stroke()
      }

      // Draw traveling particles
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const tp = particlesRef.current[i]
        tp.progress += tp.speed

        if (tp.progress >= 1) {
          particlesRef.current.splice(i, 1)
          continue
        }

        const fromNode = NODES[tp.fromIdx]
        const toNode = NODES[tp.toIdx]
        const from = getNodePos(fromNode, w, h)
        const to = getNodePos(toNode, w, h)

        const px = from.x + (to.x - from.x) * tp.progress
        const py = from.y + (to.y - from.y) * tp.progress
        const cat = CATEGORIES[fromNode.category] || CATEGORIES['EDI Standards']

        ctx.beginPath()
        ctx.arc(px, py, 2, 0, Math.PI * 2)
        ctx.fillStyle = cat.color
        ctx.globalAlpha = reveal * 0.8
        ctx.fill()

        // Trail
        const trailProgress = Math.max(tp.progress - 0.08, 0)
        const tx = from.x + (to.x - from.x) * trailProgress
        const ty = from.y + (to.y - from.y) * trailProgress
        ctx.beginPath()
        ctx.moveTo(tx, ty)
        ctx.lineTo(px, py)
        ctx.strokeStyle = cat.color
        ctx.globalAlpha = reveal * 0.3
        ctx.lineWidth = 1.5
        ctx.stroke()
        ctx.globalAlpha = 1
      }

      // Draw nodes
      for (const node of NODES) {
        const pos = getNodePos(node, w, h)
        const cat = CATEGORIES[node.category] || CATEGORIES['EDI Standards']

        const dx = pos.x - mouse.x
        const dy = pos.y - mouse.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        const isHovered = dist < mouseRadius

        // Breathing
        const breathe = Math.sin(timeRef.current * 0.02 + node.x * 10 + node.y * 10) * 0.15 + 1
        const proximity = isHovered ? (1 - dist / mouseRadius) : 0
        const scale = (breathe + proximity * 0.4) * reveal
        const r = node.radius * scale

        // Outer glow when near mouse
        if (isHovered && reveal > 0.5) {
          const glowR = r * 3
          const gradient = ctx.createRadialGradient(pos.x, pos.y, r * 0.5, pos.x, pos.y, glowR)
          gradient.addColorStop(0, cat.glow)
          gradient.addColorStop(1, 'transparent')
          ctx.fillStyle = gradient
          ctx.globalAlpha = proximity * 0.6 * reveal
          ctx.fillRect(pos.x - glowR, pos.y - glowR, glowR * 2, glowR * 2)
          ctx.globalAlpha = 1
        }

        // Node circle
        ctx.beginPath()
        ctx.arc(pos.x, pos.y, r, 0, Math.PI * 2)
        const bgAlpha = (0.15 + proximity * 0.25) * reveal
        ctx.fillStyle = `rgba(20, 20, 30, ${bgAlpha})`
        ctx.fill()
        ctx.strokeStyle = cat.color
        ctx.globalAlpha = (0.4 + proximity * 0.6) * reveal
        ctx.lineWidth = 1.5 + proximity
        ctx.stroke()
        ctx.globalAlpha = 1

        // Label
        const fontSize = Math.max(10, 11 + proximity * 3)
        ctx.font = `${Math.round(600 + proximity * 200)} ${fontSize}px var(--font-body), system-ui, sans-serif`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillStyle = cat.color
        ctx.globalAlpha = (0.6 + proximity * 0.4) * reveal
        ctx.fillText(node.label, pos.x, pos.y)
        ctx.globalAlpha = 1
      }

      animRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animRef.current)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('mousemove', handleMouse)
      canvas.removeEventListener('mouseleave', handleLeave)
    }
  }, [isInView, getNodePos])

  // Category legend
  const categories = Object.entries(CATEGORIES)

  return (
    <div ref={containerRef} className="constellation-container">
      <canvas ref={canvasRef} className="constellation-canvas" aria-hidden="true" />
      <motion.div
        className="constellation-legend"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        {categories.map(([name, { color }]) => (
          <div key={name} className="constellation-legend-item">
            <span className="constellation-legend-dot" style={{ background: color }} />
            <span>{name}</span>
          </div>
        ))}
      </motion.div>
    </div>
  )
}
