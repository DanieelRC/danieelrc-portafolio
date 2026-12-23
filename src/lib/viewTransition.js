import { flushSync } from 'react-dom'

/**
 * Aplica un cambio de estado dentro de una View Transition. Sin soporte o con
 * movimiento reducido, el cambio es instantáneo.
 */
export function withTransition(update) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!document.startViewTransition || still) {
    flushSync(update)
    return Promise.resolve()
  }
  const transition = document.startViewTransition(() => flushSync(update))
  // Las promesas se rechazan si algo la interrumpe (otra transición, un cambio
  // de tamaño): el contenido ya cambió, no es un error.
  transition.ready.catch(() => {})
  return transition.finished.catch(() => {})
}
