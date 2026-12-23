import { useEffect, useRef, useState } from 'react'
import CaseStudy, { useCaseStudy } from './CaseStudy'
import CardLink from './ui/CardLink'
import Icons from './ui/Icons'
import Results from './ui/Results'
import SectionLabel from './ui/SectionLabel'
import Shot from './ui/Shot'
import SplitText from './ui/SplitText'
import VideoDiagram from './ui/VideoDiagram'
import { useContent } from '../i18n/LanguageProvider'
import { note } from '../lib/sound'

/**
 * PROYECTOS
 *
 * Escritorio con ratón -> SCROLL HORIZONTAL FIJADO. La sección mide (alto de
 * pantalla + ancho sobrante de la pista); su interior es `sticky` y la pista
 * avanza 1 px por cada px de scroll. La mueve CSS (`.work-track` en index.css);
 * aquí solo se mide el recorrido y se sabe qué tarjeta está al centro.
 *
 * Móvil, tableta, ventana baja o movimiento reducido -> lista vertical.
 *
 * Es el mismo HTML en los dos modos: cambia con la variante `horiz:`.
 */
const HORIZONTAL =
  '(min-width: 1024px) and (min-height: 640px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

function useHorizontalTrack() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const box = useRef({ top: 0, travel: 0 })
  const [active, setActive] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    const mq = matchMedia(HORIZONTAL)
    const native = CSS.supports('animation-timeline: view()')
    let centers = []
    let view = 0
    let frame = 0
    let shown = 0

    function update() {
      frame = 0
      if (!mq.matches) return
      const { top, travel } = box.current
      const x = Math.min(travel, Math.max(0, window.scrollY - top))
      // Respaldo para navegadores sin animaciones ligadas al scroll.
      if (!native) track.style.transform = `translate3d(${-x}px, 0, 0)`
      const middle = x + view / 2
      let near = 0
      centers.forEach((c, i) => {
        if (Math.abs(c - middle) < Math.abs(centers[near] - middle)) near = i
      })
      if (near === shown) return
      shown = near
      setActive(near)
      note(near)
    }

    function measure() {
      if (!mq.matches) {
        section.style.removeProperty('--travel')
        track.style.transform = ''
        return
      }
      view = document.documentElement.clientWidth
      const travel = Math.max(0, track.offsetWidth - view)
      section.style.setProperty('--travel', `${travel}px`)
      box.current = { top: section.getBoundingClientRect().top + window.scrollY, travel }
      centers = [...track.querySelectorAll('article')].map((c) => c.offsetLeft + c.offsetWidth / 2)
      update()
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    measure()
    // `body` cambia de alto si algo de arriba crece (fuentes, idioma).
    const ro = new ResizeObserver(measure)
    ro.observe(track)
    ro.observe(document.body)
    mq.addEventListener('change', measure)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      ro.disconnect()
      cancelAnimationFrame(frame)
      mq.removeEventListener('change', measure)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  // Con teclado: lleva el scroll hasta el panel que recibe el foco.
  function onFocus(e) {
    if (!matchMedia(HORIZONTAL).matches || !e.target.matches(':focus-visible')) return
    const panel = e.target.closest('[data-panel]')
    if (!panel) return
    const { top, travel } = box.current
    const x = panel.offsetLeft + panel.offsetWidth / 2 - document.documentElement.clientWidth / 2
    window.scrollTo({ top: top + Math.min(travel, Math.max(0, x)), behavior: 'instant' })
  }

  return { sectionRef, trackRef, active, onFocus }
}

const pad = (n) => String(n).padStart(2, '0')

export default function Projects() {
  const { projects, ui } = useContent()
  const { sectionRef, trackRef, active, onFocus } = useHorizontalTrack()
  const { project, openWork, closeWork } = useCaseStudy(projects)
  const t = ui.projects

  return (
    <section
      id="proyectos"
      ref={sectionRef}
      className="work-section relative py-24 horiz:h-[calc(100svh+var(--travel,0px))] horiz:py-0"
    >
      {/* `overflow-clip`, no `hidden`: así el navegador no puede desplazar la
          caja por su cuenta al enfocar un enlace fuera de vista. */}
      <div className="horiz:sticky horiz:top-0 horiz:flex horiz:h-svh horiz:flex-col horiz:overflow-clip">
        <div className="mx-auto flex w-full max-w-[1400px] items-end justify-between px-6 sm:px-10 horiz:pt-20">
          <SectionLabel index="02" className="flex-1">
            {ui.sections.projects}
          </SectionLabel>
          <p
            aria-hidden="true"
            className="label ml-8 hidden pb-4 tabular-nums text-ash horiz:block"
          >
            <span className="text-bone">{pad(active + 1)}</span> / {pad(projects.length)}
          </p>
        </div>

        {/* Pista */}
        <div
          ref={trackRef}
          onFocus={onFocus}
          className="work-track relative mx-auto max-w-[1400px] px-6 sm:px-10 horiz:mx-0 horiz:flex horiz:w-max horiz:max-w-none horiz:flex-1 horiz:items-center horiz:gap-6"
        >
          <div className="py-10 horiz:w-[34vw] horiz:shrink-0 horiz:py-0 horiz:pr-10">
            <SplitText
              as="h2"
              key={t.title}
              text={t.title}
              className="block text-[clamp(2.6rem,6vw,6rem)] font-semibold leading-[0.92] tracking-[-0.04em] text-bone"
            />
            <p className="mt-6 max-w-sm text-base leading-relaxed text-ash">{t.intro}</p>
            <p
              aria-hidden="true"
              className="label mt-10 hidden items-center gap-3 text-accent horiz:flex"
            >
              {t.keepScrolling}
              <span className="inline-block h-px w-12 bg-accent" />→
            </p>
          </div>

          <div className="space-y-6 horiz:contents">
            {projects.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} onOpen={openWork} />
            ))}
          </div>

          <div
            data-panel
            className="hidden w-[34vw] shrink-0 flex-col justify-center pl-10 horiz:flex"
          >
            <p className="font-display text-[clamp(2rem,4vw,3.6rem)] font-semibold leading-[1] tracking-[-0.03em] text-bone">
              {t.outroLead}{' '}
              <span className="font-serif font-normal italic text-accent">{t.outroAccent}</span>
            </p>
            <a
              href="#contacto"
              className="group mt-8 inline-flex min-h-12 w-fit items-center gap-3 rounded-full border border-bone/30 px-6 font-display text-sm font-semibold text-bone transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              {t.writeMe}
              <Icons.arrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>

        {/* Barra de progreso del recorrido */}
        <div
          aria-hidden="true"
          className="mx-auto hidden w-full max-w-[1400px] px-10 pb-8 horiz:block"
        >
          <div className="h-px w-full bg-bone/15">
            <div className="work-progress h-px origin-left bg-accent" />
          </div>
        </div>
      </div>

      {project && <CaseStudy key={project.id} project={project} onClose={closeWork} />}
    </section>
  )
}

function ProjectCard({ project, index, onOpen }) {
  const { ui } = useContent()
  const t = ui.projects

  return (
    <article
      data-work={project.id}
      data-panel
      data-glow
      className="group relative isolate flex flex-col overflow-clip border border-bone/15 bg-coal transition-colors duration-500 hover:border-accent/60 horiz:mb-0 horiz:grid horiz:h-[min(74svh,640px)] horiz:w-[min(86vw,1120px)] horiz:shrink-0 horiz:grid-cols-[1fr_1.15fr] horiz:grid-rows-[minmax(0,1fr)]"
    >
      <span aria-hidden="true" className="glow" />

      {/* Imagen + resultados */}
      <div className="flex min-h-0 flex-col horiz:order-2 horiz:border-l horiz:border-bone/15">
        {project.media ? (
          <Shot
            shot={project.media[0]}
            alt={project.shots[0]}
            sizes="(min-width: 1024px) 800px, 100vw"
            className="aspect-[16/10] w-full border-b border-bone/15 object-cover object-left-top horiz:aspect-auto horiz:min-h-0 horiz:flex-1"
          />
        ) : (
          <VideoDiagram className="border-b border-bone/15 horiz:min-h-0 horiz:flex-1" />
        )}
        <Results items={project.result} className="p-6 lg:px-8" />
      </div>

      {/* Problema y solución */}
      <div className="flex flex-col justify-between gap-6 p-6 pt-2 horiz:order-1 horiz:gap-3 horiz:p-8">
        <div>
          <p className="label text-ash">{project.period}</p>
          <h3 className="mt-3 text-[clamp(1.9rem,min(3vw,5svh),2.8rem)] font-semibold leading-[0.98] text-bone">
            {project.name}
          </h3>
          <p className="mt-2 font-serif text-xl italic leading-snug text-accent">{project.kind}</p>
        </div>

        <dl className="space-y-4 text-sm leading-relaxed text-bone/85 horiz:space-y-3 horiz:leading-normal">
          {[
            [t.problem, project.problem],
            [t.solution, project.solution],
          ].map(([term, text]) => (
            <div key={term}>
              <dt className="label text-ash">{term}</dt>
              <dd className="mt-1.5">{text}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap items-center gap-x-6">
          {/* `after:` extiende el botón a toda la tarjeta. */}
          <button
            type="button"
            onClick={() => onOpen(project.id, index)}
            className="inline-flex min-h-11 items-center gap-2 font-display text-sm font-semibold text-accent after:absolute after:inset-0 after:content-['']"
          >
            {t.open}
            <span className="sr-only">: {project.name}</span>
            <Icons.arrowUpRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </button>
          {project.link ? (
            <CardLink href={project.link.href}>{project.link.label}</CardLink>
          ) : (
            project.repo && (
              <CardLink href={project.repo} icon={Icons.github}>
                {t.code}
              </CardLink>
            )
          )}
        </div>
      </div>
    </article>
  )
}
