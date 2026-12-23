import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import en from '../data/content.en'
import es from '../data/content.es'
import {
  cv,
  githubUrl,
  logoMarquee,
  moreProjectLinks,
  profile,
  projectLinks,
} from '../data/content.shared'
import { withTransition } from '../lib/viewTransition'
import { LANGS, LOCALES, PATHS, SITE } from './lang'

/**
 * IDIOMA DEL SITIO
 * -----------------------------------------------------------------------------
 * La ruta manda: `/` es inglés y `/es/` es español. Cada una tiene su propio
 * HTML con metadatos traducidos (scripts/prerender.mjs). Si el visitante eligió
 * español antes, el script de index.html lo lleva de `/` a `/es/`.
 *
 * Uso en un componente:
 *   const { hero, ui } = useContent()        // textos del idioma activo
 *   const { lang, setLang } = useLanguage()  // idioma y cambio
 */
const STORAGE_KEY = 'drc:lang'

/** Une los textos de un idioma con los datos compartidos (enlaces, imágenes). */
function build(dict, lang) {
  return {
    ...dict,
    profile: { ...profile, ...dict.profile },
    githubUrl,
    cvUrl: cv[lang],
    logoMarquee,
    projects: dict.projects.map((p) => ({ ...p, ...projectLinks[p.id] })),
    moreProjects: dict.moreProjects.map((p) => ({ ...p, ...moreProjectLinks[p.id] })),
  }
}
const CONTENT = { en: build(en, 'en'), es: build(es, 'es') }

const LanguageContext = createContext(null)

export function LanguageProvider({ initial = 'en', children }) {
  const [lang, setLangState] = useState(initial)

  const setLang = useCallback((next) => {
    if (!LANGS.includes(next)) return
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* sin almacenamiento: no pasa nada */
    }
    const { search, hash } = window.location
    window.history.replaceState(window.history.state, '', PATHS[next] + search + hash)
    withTransition(() => setLangState(next))
  }, [])

  // Sincroniza el documento al cambiar de idioma sin recargar.
  useEffect(() => {
    const { meta } = CONTENT[lang]
    const url = SITE + PATHS[lang]
    document.documentElement.lang = lang
    document.title = meta.title
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', url)
    const setMeta = (sel, v) => document.querySelector(`meta[${sel}]`)?.setAttribute('content', v)
    setMeta('name="description"', meta.description)
    setMeta('property="og:title"', meta.title)
    setMeta('property="og:description"', meta.description)
    setMeta('property="og:url"', url)
    setMeta('property="og:locale"', LOCALES[lang])
    setMeta('name="twitter:title"', meta.title)
    setMeta('name="twitter:description"', meta.description)
  }, [lang])

  const value = useMemo(() => ({ lang, setLang, content: CONTENT[lang] }), [lang, setLang])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage debe usarse dentro de <LanguageProvider>')
  return ctx
}

export function useContent() {
  return useLanguage().content
}
