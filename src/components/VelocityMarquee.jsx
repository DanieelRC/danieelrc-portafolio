import { useEffect, useRef } from 'react'
import { useContent } from '../i18n/LanguageProvider'

/**
 * CINTA DE VELOCIDAD
 * Dos filas de texto gigante en sentidos opuestos, movidas por CSS. JavaScript
 * solo cambia la velocidad de reproducción mientras hay scroll y la devuelve a
 * su ritmo después; en reposo no hace nada.
 *
 * AJUSTES:
 *  • `--animate-marquee-big` en index.css = velocidad en reposo
 *  • BOOST = cuánto acelera el scroll · MAX = tope de velocidad
 */
const BOOST = 1.6 // velocidad extra por cada px/ms de scroll
const MAX = 6

function Row({ outline }) {
  const { bigMarquee } = useContent()
  return (
    <div aria-hidden={outline ? 'true' : undefined} className="overflow-hidden">
      {/* Dos copias: al llegar a -50% el bucle es imperceptible. */}
      <div
        className={`marquee-track flex w-max animate-marquee-big whitespace-nowrap will-change-transform ${
          outline ? '[animation-direction:reverse]' : ''
        }`}
      >
        {[0, 1].map((copy) => (
          <div key={copy} aria-hidden={copy > 0 ? 'true' : undefined} className="flex shrink-0">
            {bigMarquee.map((word, i) => (
              <span
                key={word}
                className={`flex items-center font-display text-[clamp(3rem,9vw,8.5rem)] font-semibold uppercase leading-none tracking-[-0.04em] ${
                  // Alterna relleno y contorno; la fila inferior va invertida.
                  (i % 2 === 0) !== outline ? 'text-bone' : 'text-outline'
                }`}
              >
                <span className="px-[0.18em]">{word}</span>
                <span
                  aria-hidden="true"
                  className="text-[0.4em] text-accent [-webkit-text-stroke:0]"
                >
                  ✦
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function VelocityMarquee() {
  const { ui } = useContent()
  const ref = useRef(null)

  useEffect(() => {
    const section = ref.current
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const tracks = [...section.querySelectorAll('.marquee-track')].flatMap((el) => el.getAnimations())
    let applied = 1
    let rate = 1
    let frame = 0
    let lastY = 0
    let lastT = 0

    // Vuelve a la velocidad normal poco a poco y se detiene.
    function settle() {
      rate += (1 - rate) * 0.08
      if (rate - 1 < 0.05) rate = 1
      if (Math.abs(rate - applied) > 0.15 || rate === 1) {
        applied = rate
        tracks.forEach((a) => a.updatePlaybackRate(rate))
      }
      frame = rate === 1 ? 0 : requestAnimationFrame(settle)
    }

    function onScroll() {
      const now = performance.now()
      const speed = Math.abs(window.scrollY - lastY) / Math.max(1, now - lastT)
      const fresh = now - lastT < 200 // descarta el salto tras una pausa
      lastY = window.scrollY
      lastT = now
      if (!fresh) return
      rate = Math.max(rate, Math.min(MAX, 1 + speed * BOOST))
      if (!frame) frame = requestAnimationFrame(settle)
    }

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) window.addEventListener('scroll', onScroll, { passive: true })
      else window.removeEventListener('scroll', onScroll)
    })
    io.observe(section)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <section ref={ref} aria-label={ui.workAreas} className="border-y border-bone/15 py-8 sm:py-12">
      <Row outline={false} />
      <Row outline />
    </section>
  )
}
