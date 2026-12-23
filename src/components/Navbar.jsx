import { useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import * as m from 'framer-motion/m'
import { useContent } from '../i18n/LanguageProvider'
import LanguageToggle from './ui/LanguageToggle'
import PrefButtons from './ui/PrefButtons'
import { EASE, EASE_INOUT } from '../lib/motion'

/**
 * NAVBAR
 *  • Se OCULTA al bajar y REAPARECE al subir (deja la pantalla limpia para
 *    las secciones fijadas). Umbral: HIDE_AFTER px.
 *  • Barra de progreso de lectura en el borde superior (`.read-progress`).
 *  • Bajo 1024 px: menú a pantalla completa. Se cierra con Escape y, mientras
 *    está abierto, el resto de la página no recibe foco.
 */
const HIDE_AFTER = 160

export default function Navbar() {
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)
  const { nav, profile, ui, cvUrl } = useContent()

  useEffect(() => {
    let last = window.scrollY
    function onScroll() {
      const y = window.scrollY
      if (Math.abs(y - last) < 4) return // ignora el rebote de iOS
      setHidden(y > last && y > HIDE_AFTER)
      setScrolled(y > 40)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const rest = document.querySelectorAll('main, footer')
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggleRef.current?.focus()
    }
    document.documentElement.style.overflow = 'hidden'
    rest.forEach((el) => (el.inert = true))
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.style.overflow = ''
      rest.forEach((el) => (el.inert = false))
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[translate,background-color] duration-500 ease-out-expo focus-within:translate-y-0 ${
          hidden && !open ? '-translate-y-full' : ''
        } ${scrolled && !open ? 'bg-ink/90' : 'bg-transparent'}`}
      >
        <div aria-hidden="true" className="read-progress h-0.5 origin-left bg-accent" />

        <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-3 sm:px-10">
          <a
            href="#inicio"
            onClick={() => setOpen(false)}
            className="inline-flex min-h-11 items-center font-display text-lg font-semibold tracking-tight text-bone"
            aria-label={ui.goHome}
          >
            {profile.initials}
            <span className="text-accent">.</span>
          </a>

          {/* Enlaces de escritorio: subrayado que crece desde la izquierda */}
          <ul className="hidden items-center gap-8 lg:flex">
            {nav.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="label group relative inline-flex min-h-11 items-center text-ash transition-colors duration-300 hover:text-bone"
                >
                  {link.label}
                  <span className="absolute inset-x-0 bottom-2 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <PrefButtons />
            <LanguageToggle />
          </div>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-movil"
            className="label min-h-11 rounded-full border border-bone/25 bg-ink/60 px-5 text-bone lg:hidden"
          >
            {open ? ui.menuClose : ui.menuOpen}
          </button>
        </nav>
      </header>

      {/* Menú móvil: telón que baja + enlaces que suben en cascada */}
      <AnimatePresence>
        {open && (
          <m.div
            id="menu-movil"
            initial={{ transform: 'translateY(-100%)' }}
            animate={{ transform: 'translateY(0%)' }}
            exit={{ transform: 'translateY(-100%)' }}
            transition={{ duration: 0.6, ease: EASE_INOUT }}
            className="fixed inset-0 z-40 flex flex-col justify-between gap-8 overflow-y-auto bg-ink px-6 pb-8 pt-24 lg:hidden"
          >
            <ul className="space-y-2">
              {nav.map((link, i) => (
                <li key={link.href} className="overflow-hidden">
                  <m.a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    initial={{ transform: 'translateY(110%)' }}
                    animate={{ transform: 'translateY(0%)' }}
                    transition={{ duration: 0.7, ease: EASE, delay: 0.2 + i * 0.06 }}
                    className="flex items-baseline gap-4 py-1 font-display text-5xl font-semibold tracking-tight text-bone"
                  >
                    <span aria-hidden="true" className="label text-accent">
                      0{i + 1}
                    </span>
                    {link.label}
                  </m.a>
                </li>
              ))}
            </ul>

            <div>
              <div className="flex flex-wrap items-center gap-3">
                <LanguageToggle />
                <PrefButtons />
              </div>
              <a
                href={cvUrl}
                download
                className="mt-4 inline-flex min-h-11 items-center font-display font-semibold text-accent"
              >
                {ui.cv.download}
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="flex min-h-11 w-fit items-center text-bone"
              >
                {profile.email}
              </a>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  )
}
