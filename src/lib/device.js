import { lite } from './prefs'

/**
 * MODO LIGERO (`data-lite` en <html>)
 * Se activa si el visitante lo pide, si ahorra datos, si el equipo tiene poca
 * memoria o si una prueba de 60 cuadros sale lenta. La elección manual manda.
 *
 * AJUSTE: SLOW_FRAME, en ms (16.7 = 60 fps; 22 = unos 45 fps).
 */
const SLOW_FRAME = 22
const SAMPLE = 60

function probe() {
  if (document.hidden) return
  const deltas = []
  let last = performance.now()
  requestAnimationFrame(function tick(now) {
    deltas.push(now - last)
    last = now
    if (deltas.length < SAMPLE) return requestAnimationFrame(tick)
    const median = deltas.sort((a, b) => a - b)[SAMPLE / 2]
    if (median > SLOW_FRAME && lite.saved() === null) lite.set(true, false)
  })
}

export function initLiteMode() {
  lite.subscribe((on) => document.documentElement.toggleAttribute('data-lite', on))

  const saved = lite.saved()
  if (saved !== null) return lite.set(saved === '1', false)
  if (navigator.connection?.saveData || (navigator.deviceMemory ?? 8) <= 2) return lite.set(true, false)
  // Tras la carga, para no medir el arranque de la página.
  window.addEventListener('load', () => setTimeout(probe, 2000), { once: true })
}
