/**
 * PRERENDER — escribe el HTML final de cada idioma después de `vite build`.
 *   dist/index.html      inglés
 *   dist/es/index.html   español
 *
 * Parte de dist/index.html (la plantilla en inglés), traduce sus metadatos y
 * mete la página ya dibujada en #root. Así buscadores y vistas previa leen el
 * contenido sin ejecutar JavaScript y el texto aparece antes.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import * as server from '../dist-ssr/entry-server.js'
import { LANGS, LOCALES, PATHS, SITE } from '../src/i18n/lang.js'

const template = readFileSync('dist/index.html', 'utf8')
const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;')

/** Reemplaza y falla si la plantilla cambió y ya no encuentra el texto. */
function swap(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`prerender: no se encontró ${pattern}`)
  return html.replace(pattern, (_, before, after = '') => before + value + after)
}

for (const lang of LANGS) {
  const { meta } = server[lang]
  const url = SITE + PATHS[lang]
  const other = LANGS.find((l) => l !== lang)
  const metaTag = (sel) => new RegExp(`(<meta\\s+${sel}\\s+content=")[^"]*(")`)

  let html = template
  html = swap(html, /(<html lang=")[^"]*(")/, lang)
  html = swap(html, /(<title>)[^<]*(<\/title>)/, attr(meta.title))
  html = swap(html, /(<link rel="canonical" href=")[^"]*(")/, url)
  html = swap(html, metaTag('name="description"'), attr(meta.description))
  html = swap(html, metaTag('property="og:title"'), attr(meta.title))
  html = swap(html, metaTag('property="og:description"'), attr(meta.description))
  html = swap(html, metaTag('property="og:url"'), url)
  html = swap(html, metaTag('property="og:locale"'), LOCALES[lang])
  html = swap(html, metaTag('property="og:locale:alternate"'), LOCALES[other])
  html = swap(html, metaTag('name="twitter:title"'), attr(meta.title))
  html = swap(html, metaTag('name="twitter:description"'), attr(meta.description))
  if (lang === 'es') html = html.replaceAll('/og-image.png', '/og-image-es.png')
  html = swap(html, /(<div id="root">)(<\/div>)/, server.render(lang))

  const dir = `dist${PATHS[lang]}`
  mkdirSync(dir, { recursive: true })
  writeFileSync(`${dir}index.html`, html)
  console.log(`prerender: ${dir}index.html (${Math.round(html.length / 1024)} KB)`)
}
