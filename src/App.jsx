import { useCallback, useEffect, useRef, useState } from 'react'
import { MotionConfig, animate, useReducedMotion } from 'framer-motion'
import { LanguageProvider, useLanguage } from './i18n/LanguageProvider'
import Preloader from './components/Preloader'
import Cursor from './components/ui/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import VelocityMarquee from './components/VelocityMarquee'
import Projects from './components/Projects'
import OpenSource from './components/OpenSource'
import Skills from './components/Skills'
import Journey from './components/Journey'
import Contact from './components/Contact'
import Footer from './components/Footer'

/**
 * Composición de la página. El orden de las secciones aquí es el orden en
 * pantalla; si lo cambias, actualiza también `nav` en data/content.en.js y content.es.js.
 *
 * <MotionConfig reducedMotion="user"> hace que Framer Motion respete la
 * preferencia "reducir movimiento" del sistema en todas las animaciones.
 */

// El preloader se muestra una sola vez por sesión del navegador.
const SEEN_KEY = 'drc:intro-seen'
function introSeen() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1'
  } catch {
    return false // almacenamiento bloqueado: simplemente se muestra
  }
}

/**
 * Al cambiar de idioma el texto se reemplaza al instante; este fundido corto
 * (opacidad 0 → 1) suaviza el cambio. No remonta nada: el scroll, las
 * secciones fijadas y las animaciones ya reproducidas se conservan.
 * AJUSTE: `duration`.
 */
function LangFade({ children }) {
  const { lang } = useLanguage()
  const ref = useRef(null)
  const first = useRef(true)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (ref.current) animate(ref.current, { opacity: [0, 1] }, { duration: 0.35, ease: 'easeOut' })
  }, [lang])

  return <div ref={ref}>{children}</div>
}

export default function App() {
  const reduce = useReducedMotion()
  const [skipIntro] = useState(() => reduce || introSeen())
  const [ready, setReady] = useState(skipIntro)

  const handleDone = useCallback(() => {
    setReady(true)
    try {
      sessionStorage.setItem(SEEN_KEY, '1')
    } catch {
      /* sin almacenamiento: no pasa nada */
    }
  }, [])

  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        {!skipIntro && <Preloader onDone={handleDone} />}
        <Cursor />
        <Navbar />

        <LangFade>
          <main>
            <Hero ready={ready} />
            <About />
            <VelocityMarquee />
            <Projects />
            <OpenSource />
            <Skills />
            <Journey />
            <Contact />
          </main>

          <Footer />
        </LangFade>
      </MotionConfig>
    </LanguageProvider>
  )
}
