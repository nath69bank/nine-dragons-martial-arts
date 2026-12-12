import { useEffect, useRef } from 'react'

interface Puff {
  x: number
  y: number
  vx: number
  size: number
  maxSize: number
  maxOpacity: number
  life: number
  maxLife: number
  r: number
  g: number
  b: number
  sway: number
}

// Pale mist drifting through, with the rare faint gold wisp from the logo's belly tone
const MIST: [number, number, number] = [160, 195, 235]
const GOLD_WISP: [number, number, number] = [201, 161, 74]

/**
 * Slow-drifting, soft-edged smoke/mist — a Japanese-ink-wash backdrop for the
 * dragon. Same canvas-particle architecture as EmberCanvas, tuned for large,
 * blurry, upward-dissipating plumes instead of small embers.
 */
export default function SmokeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    const puffs: Puff[] = []

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize, { passive: true })

    const spawn = () => {
      const isGold = Math.random() < 0.1
      const [r, g, b] = isGold ? GOLD_WISP : MIST
      puffs.push({
        x: canvas.width * (0.12 + Math.random() * 0.76),
        y: canvas.height + 30,
        vx: 0,
        size: Math.random() * 8 + 6,
        maxSize: Math.random() * 90 + 70,
        maxOpacity: isGold ? Math.random() * 0.07 + 0.03 : Math.random() * 0.14 + 0.06,
        life: 0,
        maxLife: Math.random() * 420 + 380,
        r,
        g,
        b,
        sway: Math.random() * Math.PI * 2,
      })
    }

    let frame = 0
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      frame++
      if (frame % 11 === 0) spawn()

      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i]
        p.life++
        const t = Math.min(p.life / p.maxLife, 1)

        p.y -= 0.22 + t * 0.35
        p.x += Math.sin(p.sway + p.life * 0.01) * 0.6
        p.size += (p.maxSize - p.size) * 0.0055

        const opacity = Math.sin(t * Math.PI) * p.maxOpacity

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size)
        grad.addColorStop(0, `rgba(${p.r},${p.g},${p.b},${opacity.toFixed(3)})`)
        grad.addColorStop(1, `rgba(${p.r},${p.g},${p.b},0)`)
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = grad
        ctx.fill()

        if (p.life >= p.maxLife || p.y < -p.size) puffs.splice(i, 1)
      }

      animId = requestAnimationFrame(tick)
    }

    tick()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  )
}
