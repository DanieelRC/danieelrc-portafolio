/** El idioma vive en la ruta: `/` es inglés y `/es/` es español. */
export const SITE = 'https://danieelrc-portafolio.vercel.app'
export const LANGS = ['en', 'es']
export const PATHS = { en: '/', es: '/es/' }
export const LOCALES = { en: 'en_US', es: 'es_MX' }

export const langFromPath = (pathname) => (/^\/es(\/|$)/.test(pathname) ? 'es' : 'en')
