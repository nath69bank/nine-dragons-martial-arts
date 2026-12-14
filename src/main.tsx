import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

// Web effects: cards marked data-tilt lean towards the mouse (mouse only, off for reduced motion).
if (matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let last: HTMLElement | null = null
  document.addEventListener('pointermove', (e) => {
    const card = (e.target as Element | null)?.closest?.('[data-tilt]') as HTMLElement | null
    if (last && last !== card) { last.style.removeProperty('--rx'); last.style.removeProperty('--ry') }
    last = card
    if (!card) return
    const b = card.getBoundingClientRect()
    card.style.setProperty('--rx', `${(-((e.clientY - b.top) / b.height - 0.5) * 5).toFixed(2)}deg`)
    card.style.setProperty('--ry', `${(((e.clientX - b.left) / b.width - 0.5) * 5).toFixed(2)}deg`)
  }, { passive: true })
}
