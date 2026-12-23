import { useEffect } from 'react'
import { lite } from '../../lib/prefs'

/**
 * LUZ DE CURSOR — un solo listener para todas las tarjetas con `data-glow`.
 * Mueve su hijo `.glow` con `transform` (estilos en index.css). Solo con ratón.
 */
export default function CursorGlow() {
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return
    let frame = 0
    let event
    function place() {
      frame = 0
      const card = event.target.closest?.('[data-glow]')
      const glow = card?.querySelector(':scope > .glow')
      if (!glow) return
      const r = card.getBoundingClientRect()
      glow.style.transform = `translate3d(${event.clientX - r.left}px, ${event.clientY - r.top}px, 0)`
    }
    function onMove(e) {
      event = e
      if (!frame && !lite.get()) frame = requestAnimationFrame(place)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])
  return null
}
