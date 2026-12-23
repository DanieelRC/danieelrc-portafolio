import { useEffect, useRef } from 'react'
import { animate, useInView } from 'framer-motion'
import { EASE } from '../../lib/motion'

/**
 * <Counter to={2.5} decimals={1} /> — cuenta de 0 al valor al entrar en pantalla.
 * El HTML ya trae el valor final, para buscadores y lectores de pantalla.
 * Escribe directo en el DOM (ref) para no re-renderizar React en cada cuadro.
 */
export default function Counter({ to, decimals = 0, duration = 1.6 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, {
      duration,
      ease: EASE,
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = v.toFixed(decimals)
      },
    })
    return () => controls.stop()
  }, [inView, to, decimals, duration])

  return <span ref={ref}>{to.toFixed(decimals)}</span>
}
