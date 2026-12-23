import { useContent } from '../../i18n/LanguageProvider'

/** Diagrama del proyecto de búsqueda en video: dos entradas que se comparan. */
export default function VideoDiagram({ className = '' }) {
  const { diagram: t } = useContent().ui.projects
  const box = 'flex min-h-10 items-center justify-center border px-3 py-2 text-center text-xs leading-tight sm:text-sm'
  const data = `${box} border-bone/20 bg-ink text-bone/80`
  const model = `${box} border-accent bg-accent/10 font-mono font-medium text-accent`
  const Line = () => <span className="mx-auto h-3 w-px bg-accent/60 lg:h-4" />

  return (
    <div role="img" aria-label={t.alt} className={`flex flex-col justify-center bg-ink/60 p-5 sm:p-8 ${className}`}>
      <div aria-hidden="true" className="mx-auto w-full max-w-lg">
        <div className="grid grid-cols-2 gap-x-4">
          {[
            [t.alert, 'OCR', t.text],
            [t.video, 'YOLO26', t.people],
          ].map(([input, name, output]) => (
            <div key={name} className="flex flex-col">
              <span className={data}>{input}</span>
              <Line />
              <span className={model}>{name}</span>
              <Line />
              <span className={data}>{output}</span>
              <Line />
            </div>
          ))}
        </div>
        <div className="flex flex-col">
          <span className={model}>FastVLM</span>
          <Line />
          <span className={`${data} mx-auto w-1/2`}>{t.matches}</span>
        </div>
      </div>
    </div>
  )
}
