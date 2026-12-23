import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { MotionGlobalConfig } from 'framer-motion'
import App from './App.jsx'
import { langFromPath } from './i18n/lang'
import { initLiteMode } from './lib/device'
import { initSound } from './lib/sound'
import './index.css'

// Motion no reconoce `transform` escrito como cadena al reducir movimiento, así
// que se apagan todas sus animaciones de una vez.
MotionGlobalConfig.skipAnimations = matchMedia('(prefers-reduced-motion: reduce)').matches

initLiteMode()
initSound()

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App lang={langFromPath(window.location.pathname)} />
  </StrictMode>
)

// En producción el HTML ya viene escrito (scripts/prerender.mjs).
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
