import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export { default as en } from './data/content.en'
export { default as es } from './data/content.es'

/** Lo usa scripts/prerender.mjs para escribir el HTML de cada idioma. */
export function render(lang) {
  return renderToString(
    <StrictMode>
      <App lang={lang} />
    </StrictMode>,
  )
}
