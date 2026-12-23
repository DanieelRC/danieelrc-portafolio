import NeuralBackground from './NeuralBackground'
import Magnetic from './ui/Magnetic'
import Icons from './ui/Icons'
import { useContent } from '../i18n/LanguageProvider'

/**
 * HERO
 *  • Entrada en CSS (clases `enter-*` de index.css): el nombre sube letra por
 *    letra y el resto se desliza. No depende de JavaScript ni parte de
 *    opacidad 0, para que el texto se vea desde el primer cuadro.
 *  • Salida ligada al scroll: `.hero-exit` en index.css.
 *
 * AJUSTES: `--d` = retraso de cada bloque. El título también escala con el alto
 * (15svh) para que rol y botones quepan en una laptop.
 */
export default function Hero() {
  const { hero, profile, cvUrl, ui } = useContent()

  return (
    <section id="inicio" className="hero relative flex min-h-svh flex-col overflow-hidden">
      {/* Espacio de recuperación: se pausa solo al salir de pantalla. */}
      <div className="absolute inset-0">
        <NeuralBackground queries={hero.queries} noEvidence={hero.noEvidence} />
      </div>
      {/* Degradado inferior: funde el canvas con la siguiente sección. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink to-transparent"
      />

      <div className="hero-exit relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-between px-6 pb-8 pt-24 sm:px-10 sm:pb-12">
        <p
          className="enter-slide label flex flex-wrap items-center gap-x-4 gap-y-2 text-ash"
          style={{ '--d': '0.05s' }}
        >
          <span className="flex items-center gap-2.5 text-bone">
            <span aria-hidden="true" className="relative flex h-2 w-2">
              <span className="ping absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {hero.status}
          </span>
          <span>{profile.location}</span>
        </p>

        {/* Nombre gigante. La última línea va en serif itálica y acento. */}
        <h1 className="my-6 font-display text-[clamp(3rem,min(13.5vw,15svh),13rem)] font-semibold uppercase leading-[0.86] tracking-[-0.045em] text-bone sm:my-8">
          <span className="sr-only">
            {profile.name}, {profile.role}
          </span>
          {profile.nameLines.map((line, i) => (
            <span
              key={line}
              aria-hidden="true"
              className={`-my-[0.12em] block overflow-hidden py-[0.12em] ${
                i === profile.nameLines.length - 1
                  ? 'font-serif font-normal normal-case italic tracking-[-0.02em] text-accent'
                  : ''
              }`}
            >
              {[...line].map((char, j) => (
                <span
                  key={j}
                  className="enter-mask inline-block"
                  style={{ '--i': j, '--d': `${i * 0.1}s` }}
                >
                  {char}
                </span>
              ))}
            </span>
          ))}
        </h1>

        <div
          className="enter-slide grid gap-6 lg:grid-cols-[1.5fr_auto] lg:items-end lg:gap-16"
          style={{ '--d': '0.1s' }}
        >
          <div className="max-w-2xl">
            <p className="font-display text-2xl font-medium text-bone sm:text-3xl">{profile.role}</p>
            <p className="mt-3 text-base leading-relaxed text-bone/75">{hero.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Magnetic>
              <a
                href={cvUrl}
                download
                className="group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-accent px-7 py-3.5 font-display text-sm font-semibold text-ink transition-transform duration-300 active:scale-95"
              >
                {ui.cv.download}
                <Icons.download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#proyectos"
                className="group inline-flex min-h-12 items-center gap-2.5 rounded-full border border-bone/30 bg-ink/60 px-7 py-3.5 font-display text-sm font-semibold text-bone transition-colors duration-300 hover:border-accent hover:text-accent active:scale-95"
              >
                {hero.cta}
                <Icons.arrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </Magnetic>
            <a
              href="#contacto"
              className="group inline-flex min-h-12 items-center gap-2 px-3 font-display text-sm font-semibold text-bone/80 transition-colors duration-300 hover:text-accent"
            >
              {hero.ctaSecondary}
              <Icons.arrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
