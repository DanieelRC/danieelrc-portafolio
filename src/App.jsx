import { useEffect } from 'react'
import { LazyMotion, domAnimation } from 'framer-motion'
import { LanguageProvider, useContent } from './i18n/LanguageProvider'
import CursorGlow from './components/ui/CursorGlow'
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
 * <LazyMotion> carga solo la parte de Motion que se usa. Por eso los
 * componentes importan `m` de 'framer-motion/m' y no `motion`.
 */
export default function App({ lang }) {
  // Enlaces directos (/#contacto): las secciones cambian de alto al montar, así
  // que se vuelve a saltar cuando ya midieron.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (!id) return
    const frame = requestAnimationFrame(() =>
      document.getElementById(id)?.scrollIntoView({ behavior: 'instant' }),
    )
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <LanguageProvider initial={lang}>
      <LazyMotion features={domAnimation} strict>
        <SkipLink />
        <CursorGlow />
        <Navbar />
        <main id="contenido" tabIndex={-1} className="outline-none">
          <Hero />
          <About />
          <VelocityMarquee />
          <Projects />
          <OpenSource />
          <Skills />
          <Journey />
          <Contact />
        </main>
        <Footer />
      </LazyMotion>
    </LanguageProvider>
  )
}

function SkipLink() {
  const { ui } = useContent()
  return (
    <a
      href="#contenido"
      className="label fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-accent px-5 py-3.5 text-ink focus:translate-y-0"
    >
      {ui.skipToContent}
    </a>
  )
}
