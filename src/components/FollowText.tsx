import { useEffect, useRef } from 'react'

/**
 * Signature effect: the headline's letters turn to face the mouse, with a gold carved edge.
 * Mouse only; off for reduced motion. The real text stays on the heading for screen readers and search.
 */
export default function FollowText({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const wrap = ref.current
    if (!wrap) return
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const letters = Array.from(wrap.querySelectorAll<HTMLElement>('.ft-l'))
    let raf = 0, px = 0, py = 0
    const paint = () => {
      raf = 0
      for (const l of letters) {
        const b = l.getBoundingClientRect()
        const dx = px - (b.left + b.width / 2), dy = py - (b.top + b.height / 2)
        const ry = Math.max(-28, Math.min(28, dx / 18))
        const rx = Math.max(-22, Math.min(22, -dy / 14))
        l.style.transform = `rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg)`
      }
    }
    const move = (e: PointerEvent) => { px = e.clientX; py = e.clientY; if (!raf) raf = requestAnimationFrame(paint) }
    const reset = () => { for (const l of letters) l.style.transform = '' }
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', reset)
    return () => { window.removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', reset); cancelAnimationFrame(raf) }
  }, [])
  return (
    <span ref={ref} className="follow-text" aria-hidden="true">
      {text.split('').map((ch, i) => (
        <span key={i} className="ft-l">{ch === ' ' ? ' ' : ch}</span>
      ))}
    </span>
  )
}
