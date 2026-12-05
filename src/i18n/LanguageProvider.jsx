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

/**
 * IDIOMA DEL SITIO
 * -----------------------------------------------------------------------------
 * Orden para elegir el idioma inicial:
 *   1. `?lang=es` o `?lang=en` en la URL (para compartir un enlace directo)
 *   2. la última elección del visitante (localStorage)
 *   3. inglés (DEFAULT)
 *
 * Uso en un componente:
 *   const { hero, ui } = useContent()        // textos del idioma activo
 *   const { lang, setLang } = useLanguage()  // idioma y cambio
 */
export const LANGS = ['en', 'es']
const DEFAULT = 'en'
const STORAGE_KEY = 'drc:lang'
const DICTS = { en, es }

/** Une los textos de un idioma con los datos compartidos (enlaces, logos). */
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

function initialLang() {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang')
    if (LANGS.includes(fromUrl)) return fromUrl
    const saved = localStorage.getItem(STORAGE_KEY)
    if (LANGS.includes(saved)) return saved
  } catch {
    /* almacenamiento bloqueado: se usa el idioma por defecto */
  }
  return DEFAULT
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(initialLang)

  const setLang = useCallback((next) => {
    if (LANGS.includes(next)) setLangState(next)
  }, [])

  // Sincroniza el documento: atributo lang, título, descripción, URL y memoria.
  useEffect(() => {
    const { meta } = CONTENT[lang]
    document.documentElement.lang = lang
    document.title = meta.title
    const setMeta = (sel, v) => document.querySelector(sel)?.setAttribute('content', v)
    setMeta('meta[name="description"]', meta.description)
    setMeta('meta[property="og:title"]', meta.title)
    setMeta('meta[property="og:description"]', meta.description)
    setMeta('meta[name="twitter:title"]', meta.title)
    setMeta('meta[name="twitter:description"]', meta.description)
    setMeta('meta[property="og:locale"]', lang === 'es' ? 'es_MX' : 'en_US')

    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* sin almacenamiento: no pasa nada */
    }

    // ?lang solo aparece cuando NO es el idioma por defecto. replaceState no
    // recarga ni crea entradas en el historial.
    const url = new URL(window.location.href)
    if (lang === DEFAULT) url.searchParams.delete('lang')
    else url.searchParams.set('lang', lang)
    window.history.replaceState(window.history.state, '', url)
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
