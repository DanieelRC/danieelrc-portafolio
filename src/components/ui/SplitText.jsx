import { Fragment } from 'react'
import * as m from 'framer-motion/m'
import { maskUp } from '../../lib/motion'

/**
 * <SplitText> — texto que sube desde detrás de una máscara al entrar en
 * pantalla, en cascada.
 *
 * Cada palabra va dentro de una caja con `overflow-hidden` (la máscara) y su
 * contenido arranca desplazado 115% hacia abajo, fuera de la caja.
 *
 *   <SplitText text="Hablemos" by="char" as="h2" />
 *
 * Props de ajuste:
 *  • by       'word' (por palabra) | 'char' (por letra)
 *  • stagger  segundos entre un elemento y el siguiente
 */
export default function SplitText({
  text,
  as = 'span',
  by = 'word',
  className = '',
  stagger = by === 'char' ? 0.035 : 0.07,
}) {
  const Tag = m[as]
  const words = text.split(' ')

  return (
    <Tag
      className={className}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: stagger } } }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
    >
      {/* Texto completo para lectores de pantalla; las piezas sueltas se ocultan. */}
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <Fragment key={i}>
            {/* El padding + margen negativo agranda la máscara lo justo para no
                recortar acentos (Í, ó) ni descendentes (g, p, j). */}
            <span className="-my-[0.12em] inline-block overflow-hidden py-[0.12em] align-bottom">
              {(by === 'char' ? [...word] : [word]).map((piece, j) => (
                <m.span key={j} variants={maskUp} className="inline-block">
                  {piece}
                </m.span>
              ))}
            </span>
            {i < words.length - 1 ? ' ' : null}
          </Fragment>
        ))}
      </span>
    </Tag>
  )
}
