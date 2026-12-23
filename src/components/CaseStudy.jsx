import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import ArticuliaReplay from './ArticuliaReplay'
import CardLink from './ui/CardLink'
import Icons from './ui/Icons'
import Results from './ui/Results'
import Shot from './ui/Shot'
import VideoDiagram from './ui/VideoDiagram'
import { useContent } from '../i18n/LanguageProvider'
import { note } from '../lib/sound'
import { withTransition } from '../lib/viewTransition'

/**
 * CASO DE ESTUDIO — ventana con el detalle de un proyecto.
 *
 * Cada proyecto tiene enlace propio (`?work=articulia`): se puede compartir y
 * el botón Atrás del navegador lo cierra. La tarjeta se transforma en la
 * ventana con View Transitions; ambas usan el nombre `work`, pero nunca a la vez.
 */
const cardOf = (id) => document.querySelector(`[data-work="${id}"]`)
const workInUrl = () => new URLSearchParams(window.location.search).get('work')

function urlWith(id) {
  const url = new URL(window.location.href)
  if (id) url.searchParams.set('work', id)
  else url.searchParams.delete('work')
  return url
}

export function useCaseStudy(projects) {
  const [open, setOpen] = useState(null)
  const current = useRef(null)
  const ids = useRef(projects.map((p) => p.id)) // iguales en los dos idiomas

  const show = useCallback((id) => {
    const from = current.current
    if (id === from) return
    current.current = id
    const card = cardOf(id ?? from)
    const name = (value) => {
      if (card) card.style.viewTransitionName = value
    }

    if (id) name('work')
    withTransition(() => {
      name(id ? '' : 'work')
      setOpen(id)
    }).then(() => {
      name('')
      if (!id) card?.querySelector('button')?.focus({ preventScroll: true })
    })
  }, [])

  useEffect(() => {
    const sync = () => {
      const id = workInUrl()
      show(ids.current.includes(id) ? id : null)
    }
    // Fuera del ciclo de React: `show` aplica el cambio con flushSync.
    const timer = setTimeout(sync)
    window.addEventListener('popstate', sync)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('popstate', sync)
    }
  }, [show])

  const openWork = useCallback(
    (id, index) => {
      window.history.pushState({ work: id }, '', urlWith(id))
      note(index)
      show(id)
    },
    [show],
  )

  const closeWork = useCallback(() => {
    if (window.history.state?.work) return window.history.back()
    window.history.replaceState(null, '', urlWith(null))
    show(null)
  }, [show])

  return { project: projects.find((p) => p.id === open), openWork, closeWork }
}

export default function CaseStudy({ project, onClose }) {
  const ref = useRef(null)
  const { ui } = useContent()
  const t = ui.projects

  useLayoutEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.documentElement.style.overflow = ''
    }
  }, [])

  const [cover, ...rest] = project.media ?? []

  return (
    <dialog
      ref={ref}
      aria-labelledby="case-title"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="case-study m-auto max-h-[94svh] w-[min(1120px,calc(100vw-1.5rem))] max-w-none overflow-y-auto overscroll-contain border border-bone/20 bg-coal text-bone backdrop:bg-black/80"
    >
      <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-bone/15 bg-coal px-5 py-2 sm:px-10">
        <p className="label text-ash">{project.period}</p>
        <button
          type="button"
          onClick={onClose}
          className="label -mr-2 inline-flex min-h-11 items-center gap-2 px-2 text-bone transition-colors duration-300 hover:text-accent"
        >
          {t.close}
          <Icons.close aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-12 px-5 py-8 sm:px-10 sm:py-12">
        <header>
          <h2
            id="case-title"
            className="text-[clamp(2.2rem,6vw,4.5rem)] font-semibold leading-[0.95] text-bone"
          >
            {project.name}
          </h2>
          <p className="mt-4 max-w-2xl font-serif text-2xl italic leading-snug text-accent sm:text-3xl">
            {project.kind}
          </p>
          <p className="mt-4 text-sm text-ash">{project.role}</p>
          {(project.link || project.repo) && (
            <div className="mt-4 flex flex-wrap gap-x-6">
              {project.link && <CardLink href={project.link.href}>{project.link.label}</CardLink>}
              {project.repo && (
                <CardLink href={project.repo} icon={Icons.github}>
                  {t.code}
                </CardLink>
              )}
            </div>
          )}
        </header>

        {cover ? (
          <Shot
            shot={cover}
            alt={project.shots[0]}
            sizes="(min-width: 1120px) 1040px, 100vw"
            className="h-auto w-full border border-bone/15"
          />
        ) : (
          <VideoDiagram className="border border-bone/15" />
        )}

        <div className="grid gap-8 md:grid-cols-2">
          {[
            [t.problem, project.problem],
            [t.solution, project.solution],
          ].map(([title, text]) => (
            <section key={title}>
              <h3 className="label font-normal text-accent">{title}</h3>
              <p className="mt-3 text-lg leading-relaxed text-bone/90">{text}</p>
            </section>
          ))}
        </div>

        <section>
          <h3 className="label font-normal text-accent">{t.result}</h3>
          <Results items={project.result} className="mt-4" />
        </section>

        {project.id === 'articulia' && <ArticuliaReplay />}

        <section>
          <h3 className="label font-normal text-accent">{t.details}</h3>
          <ul className="mt-4 max-w-3xl space-y-4">
            {project.details.map((detail) => (
              <li key={detail} className="flex gap-4 leading-relaxed text-bone/80">
                <span aria-hidden="true" className="mt-[0.8em] h-px w-4 shrink-0 bg-accent" />
                {detail}
              </li>
            ))}
          </ul>
          <ul aria-label={t.stack} className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-bone/20 px-3 py-1.5 text-sm text-bone/80"
              >
                {tech}
              </li>
            ))}
          </ul>
        </section>

        {rest.length > 0 && (
          <section>
            <h3 className="label font-normal text-accent">{t.gallery}</h3>
            <div className="mt-4 grid items-start gap-4 md:grid-cols-2">
              {rest.map((shot, i) => (
                <Shot
                  key={shot.src}
                  shot={shot}
                  alt={project.shots[i + 1]}
                  sizes="(min-width: 768px) 510px, 100vw"
                  className="h-auto w-full border border-bone/15"
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </dialog>
  )
}
