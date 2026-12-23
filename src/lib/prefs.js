import { useSyncExternalStore } from 'react'

/**
 * PREFERENCIAS DEL VISITANTE (movimiento pausado y sonido).
 * Se guardan en su navegador. El servidor siempre asume `false`.
 */
function createPref(key) {
  let on = false
  const subs = new Set()
  return {
    get: () => on,
    /** 1, 0 o null si el visitante nunca ha elegido. */
    saved() {
      try {
        return localStorage.getItem(key)
      } catch {
        return null
      }
    },
    set(next, persist = true) {
      on = next
      if (persist) {
        try {
          localStorage.setItem(key, next ? '1' : '0')
        } catch {
          /* sin almacenamiento: vale solo para esta visita */
        }
      }
      subs.forEach((fn) => fn(next))
    },
    subscribe(fn) {
      subs.add(fn)
      return () => subs.delete(fn)
    },
  }
}

/** Modo ligero: sin cintas, canvas fijo, sin grano ni luz de cursor. */
export const lite = createPref('drc:lite')
export const sound = createPref('drc:sound')

export function usePref(pref) {
  return useSyncExternalStore(pref.subscribe, pref.get, () => false)
}
