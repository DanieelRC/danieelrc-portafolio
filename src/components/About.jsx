import * as m from 'framer-motion/m'
import ScrollRevealText from './ui/ScrollRevealText'
import SectionLabel from './ui/SectionLabel'
import Counter from './ui/Counter'
import { useContent } from '../i18n/LanguageProvider'
import { fadeUp, stagger, viewportOnce } from '../lib/motion'

/**
 * PERFIL
 *  1. Bloque FIJADO: `.about-pin` (index.css) es más alto que la pantalla y su
 *     contenido es `sticky`, así que se queda quieto mientras el scroll "lee"
 *     el párrafo frase por frase. Sin soporte, el párrafo se ve completo.
 *  2. Cifras que suben al entrar en pantalla + ficha rápida.
 */
export default function About() {
  const { about } = useContent()

  return (
    <section id="perfil" className="relative">
      <div className="about-pin relative">
        <div className="about-stage flex flex-col justify-center py-16">
          <div className="mx-auto w-full max-w-[1400px] px-6 sm:px-10">
            <SectionLabel index="01" as="h2">
              {about.label}
            </SectionLabel>
            <ScrollRevealText
              text={about.statement}
              className="mt-8 max-w-5xl font-display text-[clamp(1.2rem,min(3.5vw,5.2svh),3.2rem)] font-medium leading-[1.22] tracking-[-0.02em] text-bone sm:mt-12"
            />
          </div>
        </div>
      </div>

      {/* --- Cifras + ficha --- */}
      <div className="mx-auto max-w-[1400px] px-6 pb-24 sm:px-10 sm:pb-32">
        <m.ul
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid border-t border-bone/15 sm:grid-cols-2 lg:grid-cols-4"
        >
          {about.stats.map((stat) => (
            <m.li
              key={stat.label}
              variants={fadeUp}
              className="border-b border-bone/15 py-8 sm:pr-8 lg:border-b-0"
            >
              <p className="font-display text-[clamp(2.6rem,5vw,4.5rem)] font-semibold leading-none tracking-tighter text-bone tabular-nums">
                {stat.prefix}
                <Counter to={stat.value} decimals={stat.decimals} />
                <span className="text-accent">{stat.suffix}</span>
              </p>
              <p className="mt-4 max-w-[28ch] text-sm leading-relaxed text-ash">{stat.label}</p>
            </m.li>
          ))}
        </m.ul>

        <m.dl
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-4 grid grid-cols-2 gap-x-8 border-t border-bone/15 lg:grid-cols-4"
        >
          {about.facts.map((fact) => (
            <div key={fact.k} className="py-6">
              <dt className="label text-ash">{fact.k}</dt>
              <dd className="mt-2 font-display text-lg font-medium text-bone">{fact.v}</dd>
            </div>
          ))}
        </m.dl>
      </div>
    </section>
  )
}
