/**
 * AJUSTES DE ANIMACIÓN COMPARTIDOS
 * -----------------------------------------------------------------------------
 *  • Ritmo global de las entradas -> DURATION
 *  • Carácter del frenado          -> EASE (expo-out: arranca rápido, frena suave)
 *  • Curva de cortinas/telones     -> EASE_INOUT
 *  • Distancia del slide-up        -> DISTANCE
 *
 * REGLA DE RENDIMIENTO: el movimiento se escribe como cadena `transform`, nunca
 * con los atajos `x`, `y` o `scale` de Motion. Solo la cadena corre en la GPU;
 * los atajos se calculan en JavaScript en cada cuadro.
 */
export const DURATION = 0.9
export const DISTANCE = 32
export const EASE = [0.16, 1, 0.3, 1]
export const EASE_INOUT = [0.76, 0, 0.24, 1]

/** Aparición desde abajo (bloques de contenido). */
export const fadeUp = {
  hidden: { opacity: 0, transform: `translateY(${DISTANCE}px)` },
  visible: {
    opacity: 1,
    transform: 'translateY(0px)',
    transition: { duration: DURATION, ease: EASE },
  },
}

/** Texto que sube desde detrás de una máscara (ver ui/SplitText.jsx). */
export const maskUp = {
  hidden: { transform: 'translateY(115%)' },
  visible: { transform: 'translateY(0%)', transition: { duration: DURATION, ease: EASE } },
}

/** Línea que se dibuja de izquierda a derecha. */
export const drawLine = {
  hidden: { transform: 'scaleX(0)' },
  visible: { transform: 'scaleX(1)', transition: { duration: 1.2, ease: EASE } },
}

/** Contenedor que dispara a sus hijos en cascada. */
export const stagger = (each = 0.08, delay = 0) => ({
  hidden: {},
  visible: { transition: { staggerChildren: each, delayChildren: delay } },
})

/** `amount` = fracción visible antes de animar. `once` = no repetir. */
export const viewportOnce = { once: true, amount: 0.3 }
