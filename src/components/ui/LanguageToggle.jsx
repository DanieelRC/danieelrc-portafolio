import { useContent, useLanguage } from '../../i18n/LanguageProvider'
import { LANGS } from '../../i18n/lang'

/** Selector EN | ES. Un bloque de acento se desliza bajo el idioma activo. */
export default function LanguageToggle() {
  const { lang, setLang } = useLanguage()
  const { ui } = useContent()

  return (
    <div role="group" aria-label={ui.language} className="relative inline-flex rounded-full border border-bone/25">
      <span
        aria-hidden="true"
        className={`absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-accent transition-transform duration-300 ease-out-expo ${
          lang === LANGS[1] ? 'translate-x-full' : ''
        }`}
      />
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          aria-pressed={code === lang}
          onClick={() => code !== lang && setLang(code)}
          className={`label relative min-h-11 min-w-11 rounded-full transition-colors duration-300 ${
            code === lang ? 'text-ink' : 'text-ash hover:text-bone'
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  )
}
