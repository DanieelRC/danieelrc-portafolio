import { useRef } from 'react'
import { useInView } from 'framer-motion'
import * as m from 'framer-motion/m'
import SectionLabel from './ui/SectionLabel'
import SplitText from './ui/SplitText'
import { useContent } from '../i18n/LanguageProvider'
import { EASE } from '../lib/motion'

/**
 * TRAYECTORIA — línea de tiempo que se dibuja con el scroll.
 *
 * La línea de acento crece con el scroll (`.journey-line` en index.css). Cada
 * nodo se enciende cuando su entrada cruza la misma altura de la pantalla.
 *
 * AJUSTES (deben coincidir: 60% desde arriba = 40% desde abajo):
 *  • `view-timeline-inset` de `.journey-list` = altura de la punta de la línea
 *  • `margin` del useInView de <Entry> = cuándo se enciende cada nodo
 */
export default function Journey() {
  const { journey, ui } = useContent()

  return (
    <section id="trayectoria" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <SectionLabel index="04">{ui.sections.journey}</SectionLabel>

        <div className="mt-10 grid gap-14 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          {/* Título, fijo en escritorio mientras la línea avanza */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SplitText
              as="h2"
              key={ui.journey.title}
              text={ui.journey.title}
              className="font-display text-[clamp(2.6rem,5.5vw,5rem)] font-semibold leading-[0.92] tracking-[-0.04em] text-bone"
            />
            <p className="mt-6 max-w-sm text-base leading-relaxed text-ash">
              {ui.journey.intro}
            </p>
          </div>

          <ol className="journey-list relative">
            {/* Riel gris + línea de acento que crece */}
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-[5px] top-0 w-px bg-bone/15"
            />
            <span
              aria-hidden="true"
              className="journey-line absolute bottom-0 left-[5px] top-0 w-px origin-top bg-accent"
            />

            {journey.map((item) => (
              <Entry key={item.title} item={item} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function Entry({ item }) {
  const ref = useRef(null)
  // "Activo" cuando la entrada cruza la franja central de la pantalla.
  const lit = useInView(ref, { margin: '0px 0px -40% 0px', once: true })

  return (
    <li ref={ref} className="relative pb-14 pl-10 last:pb-0 sm:pl-14">
      {/* Nodo */}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full border transition duration-500 after:absolute after:-inset-1.5 after:rounded-full after:bg-accent/20 after:transition after:duration-500 after:content-[''] ${
          lit
            ? 'border-accent bg-accent'
            : 'scale-75 border-bone/40 bg-ink after:scale-0 after:opacity-0'
        }`}
      />

      <m.div
        initial={{ opacity: 0, transform: 'translateX(28px)' }}
        animate={lit ? { opacity: 1, transform: 'translateX(0px)' } : undefined}
        transition={{ duration: 0.9, ease: EASE }}
      >
        <p className="label flex flex-wrap items-center gap-x-3 gap-y-1 text-ash">
          <span className="text-accent">{item.when}</span>
          <span aria-hidden="true">·</span>
          <span>{item.tag}</span>
        </p>
        <h3 className="mt-3 font-display text-[clamp(1.5rem,2.6vw,2.2rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-bone">
          {item.title}
        </h3>
        <p className="mt-1.5 font-serif text-xl italic text-bone/70">{item.org}</p>

        {item.points.length > 0 && (
          <ul className="mt-5 max-w-xl space-y-3">
            {item.points.map((point) => (
              <li key={point} className="flex gap-4 text-sm leading-relaxed text-ash">
                <span aria-hidden="true" className="mt-[0.75em] h-px w-4 shrink-0 bg-bone/30" />
                {point}
              </li>
            ))}
          </ul>
        )}
      </m.div>
    </li>
  )
}
