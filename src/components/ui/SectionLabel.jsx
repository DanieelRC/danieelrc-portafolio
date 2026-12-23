import * as m from 'framer-motion/m'
import { drawLine, viewportOnce } from '../../lib/motion'

/**
 * Cabecera mínima de sección: "02 — Proyectos" + línea que se dibuja.
 * `as="h2"` cuando la sección no tiene otro título.
 */
export default function SectionLabel({ index, as: Tag = 'p', children, className = '' }) {
  return (
    <div className={className}>
      <Tag className="label flex items-center gap-3 font-normal text-ash">
        <span aria-hidden="true" className="text-accent">
          {index}
        </span>
        <span aria-hidden="true">—</span>
        <span>{children}</span>
      </Tag>
      <m.div
        aria-hidden="true"
        variants={drawLine}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-4 h-px origin-left bg-bone/15"
      />
    </div>
  )
}
