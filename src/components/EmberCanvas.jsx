import { useEffect, useRef } from 'react'

const EMBER_COLORS = [
  'rgba(255, 183, 3, 0.85)',
  'rgba(255, 140, 0, 0.8)',
  'rgba(255, 77, 0, 0.75)',
  'rgba(217, 4, 41, 0.6)',
]

/**
 * Renders subtle rising ember particles on a full-viewport canvas.
 * Automatically disables animation when the user prefers reduced motion.
 */
export default function EmberCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId = 0
    let width = 0
    let height = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const particleCount = Math.min(48, Math.max(22, Math.floor(width / 32)))
    const embers = Array.from({ length: particleCount }, () => createEmber(width, height, true))

    const tick = () => {
      ctx.clearRect(0, 0, width, height)

      for (const ember of embers) {
        ember.y -= ember.speedY
        ember.x += ember.driftX + Math.sin(ember.y * 0.015 + ember.phase) * 0.25
        ember.alpha -= ember.decay

        if (ember.y < -12 || ember.alpha <= 0) {
          Object.assign(ember, createEmber(width, height, false))
        }

        ctx.save()
        ctx.globalAlpha = Math.max(0, ember.alpha)
        ctx.fillStyle = ember.color
        ctx.shadowColor = ember.color
        ctx.shadowBlur = ember.size * 3
        ctx.beginPath()
        ctx.arc(ember.x, ember.y, ember.size, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }

      animationId = window.requestAnimationFrame(tick)
    }

    animationId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="ember-canvas" aria-hidden="true" />
}

function createEmber(width, height, randomY) {
  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : height + Math.random() * 40,
    size: 1 + Math.random() * 2.2,
    speedY: 0.35 + Math.random() * 0.85,
    driftX: (Math.random() - 0.5) * 0.3,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.35 + Math.random() * 0.65,
    decay: 0.0012 + Math.random() * 0.0022,
    color: EMBER_COLORS[Math.floor(Math.random() * EMBER_COLORS.length)],
  }
}
