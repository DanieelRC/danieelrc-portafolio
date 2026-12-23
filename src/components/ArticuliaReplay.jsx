import { useState } from 'react'
import { useContent, useLanguage } from '../i18n/LanguageProvider'
import { runs } from '../data/articulia-runs'

/**
 * REPETICIÓN DE ARTICULIA — el visitante elige una pregunta y ve la respuesta
 * grabada: pasos, texto palabra por palabra, citas y sello.
 *
 * Todo el movimiento es CSS (`enter-*` en index.css): el texto completo está
 * en la página desde el inicio, así que nada se reacomoda y los lectores de
 * pantalla lo leen de corrido.
 *
 * AJUSTES: STEP = segundos por paso · WORD = segundos por palabra.
 */
const STEP = 0.35
const WORD = 0.024

export default function ArticuliaReplay() {
  const { ui } = useContent()
  const { lang } = useLanguage()
  const [run, setRun] = useState(null)
  const t = ui.replay

  return (
    <section
      aria-labelledby="replay-title"
      className="border border-accent/40 bg-ink p-5 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 id="replay-title" className="text-2xl font-semibold text-bone">
          {t.title}
        </h3>
        <span className="label rounded-full border border-bone/25 px-3 py-1.5 text-ash">
          {t.badge}
        </span>
      </div>
      <p className="mt-2 max-w-prose text-sm leading-relaxed text-ash">{t.intro}</p>

      <div role="group" aria-label={t.ask} className="mt-6 grid gap-3 md:grid-cols-2">
        {runs.map((r) => (
          <button
            key={r.id}
            type="button"
            aria-pressed={run?.id === r.id}
            onClick={() => setRun(r)}
            className={`min-h-11 border px-4 py-3 text-left text-sm leading-snug transition-colors duration-300 hover:border-accent ${
              run?.id === r.id
                ? 'border-accent bg-accent/10 text-bone'
                : 'border-bone/25 text-bone/80'
            }`}
          >
            {r.question[lang]}
          </button>
        ))}
      </div>

      <div aria-live="polite">{run && <Answer key={run.id} run={run} t={t} />}</div>
    </section>
  )
}

function Answer({ run, t }) {
  const start = t.steps.length * STEP
  const cites = run.answer.filter((p) => p.cite).length
  let count = 0 // palabras acumuladas, para encadenar los párrafos

  const paragraphs = run.answer.map(({ text, cite }) => {
    const words = text.split(' ')
    const from = count
    count += words.length
    return { words, cite, from, end: start + count * WORD }
  })
  const done = start + count * WORD + 0.2

  return (
    <div className="mt-6 border-t border-bone/15 pt-6">
      <ol className="flex flex-wrap gap-x-6 gap-y-2">
        {t.steps.map((step, i) => (
          <li key={step} className="enter-fade label text-accent" style={{ '--d': `${i * STEP}s` }}>
            <span aria-hidden="true">✓ </span>
            {step}
          </li>
        ))}
      </ol>

      <div lang="es" className="mt-5 max-w-prose space-y-4 text-base leading-relaxed text-bone/90">
        {paragraphs.map(({ words, cite, from, end }) => (
          <p key={from}>
            {words.map((word, i) => (
              <span
                key={i}
                className="enter-fade"
                style={{ '--d': `${(start + (from + i) * WORD).toFixed(3)}s` }}
              >
                {word}{' '}
              </span>
            ))}
            {cite && (
              <span
                className="enter-fade inline-block bg-accent px-2 py-0.5 font-mono text-xs font-medium text-ink"
                style={{ '--d': `${end}s` }}
              >
                {cite}
              </span>
            )}
          </p>
        ))}
      </div>

      <p
        className={`enter-stamp label mt-6 inline-block -rotate-2 border-2 px-4 py-2 font-medium ${
          cites ? 'border-accent text-accent' : 'border-bone/60 text-bone/80'
        }`}
        style={{ '--d': `${done}s` }}
      >
        {cites ? `${t.verified} · ${cites} ${t.citations}` : t.abstained}
      </p>

      {run.article && (
        <details className="enter-fade mt-4" style={{ '--d': `${done}s` }}>
          <summary className="label min-h-11 cursor-pointer py-3 text-bone/80 hover:text-accent">
            {t.article} · {run.article.ref}
          </summary>
          <div
            lang="es"
            className="max-w-prose space-y-3 border-l-2 border-accent pl-4 text-sm leading-relaxed text-ash"
          >
            {run.article.text.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </details>
      )}
    </div>
  )
}
