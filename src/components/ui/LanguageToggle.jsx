import { motion } from 'framer-motion'
import { LANGS, useContent, useLanguage } from '../../i18n/LanguageProvider'

/**
 * Selector EN | ES. Un bloque del color de acento se desliza bajo la opción
 * activa (layoutId). `id` debe ser distinto en cada instancia de la página
 * (navbar y menú móvil) para que sus animaciones no se mezclen.
 */
export default function LanguageToggle({ id = 'lang', className = '' }) {
  const { lang, setLang } = useLanguage()
  const { ui } = useContent()

  return (
    <div
      role="radiogroup"
      aria-label={ui.language}
      className={`relative inline-flex rounded-full border border-bone/20 p-0.5 ${className}`}
    >
      {LANGS.map((code) => {
        const active = code === lang
        return (
          <button
            key={code}
            type="button"
            role="radio"
            aria-checked={active}
            lang={code}
            onClick={() => setLang(code)}
            className={`label relative z-10 rounded-full px-3 py-1.5 transition-colors duration-300 ${
              active ? 'text-ink' : 'text-ash hover:text-bone'
            }`}
          >
            {active && (
              <motion.span
                layoutId={`${id}-pill`}
                aria-hidden="true"
                className="absolute inset-0 -z-10 rounded-full bg-accent"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              />
            )}
            {code.toUpperCase()}
          </button>
        )
      })}
    </div>
  )
}
