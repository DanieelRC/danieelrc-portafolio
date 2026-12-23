import { useRef } from 'react'

/**
 * <Magnetic> — el hijo es atraído por el cursor mientras está encima.
 * El suavizado es una transición CSS: JavaScript solo fija el destino.
 *
 * AJUSTE: strength 0–1 = fracción de la distancia al centro que se desplaza.
 */
export default function Magnetic({ children, strength = 0.3 }) {
  const ref = useRef(null)

  function onMove(e) {
    if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - (r.left + r.width / 2)) * strength
    const y = (e.clientY - (r.top + r.height / 2)) * strength
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
  }

  // El contenedor no se mueve (mide siempre lo mismo); solo se mueve el hijo.
  return (
    <div
      onPointerMove={onMove}
      onPointerLeave={() => (ref.current.style.transform = '')}
      className="inline-block"
    >
      <div ref={ref} className="transition-transform duration-500 ease-out-expo">
        {children}
      </div>
    </div>
  )
}
