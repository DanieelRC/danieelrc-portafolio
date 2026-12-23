import { sound } from './prefs'

/**
 * SONIDO DE INTERFAZ — sintetizado con Web Audio (sin archivos).
 * Apagado hasta que el visitante lo enciende. Cada proyecto es una nota de una
 * escala pentatónica, así que cualquier recorrido suena afinado.
 *
 * AJUSTES: SCALE = notas en Hz; `gain` = volumen (0.04 es muy discreto).
 */
const SCALE = [261.63, 293.66, 329.63, 392, 440, 523.25]
let ctx

function wake() {
  ctx ??= new AudioContext()
  return ctx.resume()
}

export async function setSound(on) {
  sound.set(on)
  if (on) {
    await wake()
    chord()
  } else await ctx?.suspend()
}

/** Restaura la elección guardada; el navegador exige un gesto para sonar. */
export function initSound() {
  if (sound.saved() !== '1') return
  sound.set(true, false)
  window.addEventListener('pointerdown', () => sound.get() && wake(), { once: true })
}

export function note(i, { gain = 0.04, length = 0.12, delay = 0 } = {}) {
  if (!sound.get() || ctx?.state !== 'running') return
  const t = ctx.currentTime + delay
  const osc = ctx.createOscillator()
  const vol = ctx.createGain()
  osc.type = 'triangle'
  osc.frequency.value = SCALE[i % SCALE.length]
  vol.gain.setValueAtTime(0.0001, t)
  vol.gain.exponentialRampToValueAtTime(gain, t + 0.008)
  vol.gain.exponentialRampToValueAtTime(0.0001, t + length)
  osc.connect(vol).connect(ctx.destination)
  osc.start(t)
  osc.stop(t + length + 0.02)
}

/** Confirmación: tres notas ascendentes. */
export function chord() {
  ;[0, 2, 4].forEach((n, i) => note(n, { delay: i * 0.07, length: 0.22 }))
}
