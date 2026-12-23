import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import * as m from 'framer-motion/m'
import SectionLabel from './ui/SectionLabel'
import SplitText from './ui/SplitText'
import Magnetic from './ui/Magnetic'
import Icons from './ui/Icons'
import { useContent, useLanguage } from '../i18n/LanguageProvider'
import { profile as shared } from '../data/content.shared'
import { EASE, fadeUp, stagger, viewportOnce } from '../lib/motion'
import { chord } from '../lib/sound'

/**
 * CONTACTO — apartado para enviar un correo.
 * -----------------------------------------------------------------------------
 * El formulario prueba tres vías, en orden (ver README y .env.example):
 *
 *  0) /api/contact (api/contact.js en Vercel): envía desde tu Gmail con una
 *     plantilla HTML; no cae en spam. Si no está configurada, sigue con A.
 *
 *  A) WEB3FORMS (respaldo)
 *     Un servicio gratuito que recibe el formulario y te lo reenvía por correo.
 *       1. Entra a https://web3forms.com, escribe tu correo y recibirás una
 *          "access key".
 *       2. Crea un archivo `.env` en la raíz del proyecto con:
 *              VITE_WEB3FORMS_KEY=tu-access-key
 *       3. Reinicia `npm run dev` (o vuelve a hacer el build).
 *     La access key es pública por diseño: solo permite enviar mensajes A TU
 *     correo, por eso puede ir en el código del navegador.
 *
 *  B) SIN CLAVE (modo por defecto)
 *     Abre la aplicación de correo del visitante con destinatario, asunto y
 *     mensaje ya escritos (mailto:). Funciona siempre, sin configurar nada.
 */
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY
const ENDPOINT = 'https://api.web3forms.com/submit'

const EMPTY = { name: '', email: '', subject: '', message: '' }

/**
 * Devuelve QUÉ campos fallan ({ name: true, … }), no el mensaje: el texto se
 * busca en el idioma activo al pintar, así un error ya visible se traduce
 * solo si el visitante cambia de idioma.
 */
function validate(data) {
  const errors = {}
  if (!data.name.trim()) errors.name = true
  if (!/^[^ @]+@[^ @]+[.][^ @]+$/.test(data.email.trim())) errors.email = true
  if (!data.subject.trim()) errors.subject = true
  if (data.message.trim().length < 10) errors.message = true
  return errors
}

/**
 * Intenta enviar con la función /api/contact (api/contact.js en Vercel).
 * 'sent' | 'error' (rechazado: datos inválidos, límite o fallo de Gmail) |
 * 'unavailable' (no existe o no está configurada: se usa el respaldo).
 */
async function sendViaApi(payload) {
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    })
    if (res.status === 404 || res.status === 405 || res.status === 501) return 'unavailable'
    if (!(res.headers.get('content-type') || '').includes('application/json')) return 'unavailable'
    const json = await res.json().catch(() => ({}))
    return res.ok && json.success ? 'sent' : 'error'
  } catch {
    return 'unavailable'
  }
}

function buildMailto(data) {
  const subject = encodeURIComponent(data.subject.trim())
  const body = encodeURIComponent(
    `${data.message.trim()}\n\n—\n${data.name.trim()}\n${data.email.trim()}`,
  )
  return `mailto:${shared.email}?subject=${subject}&body=${body}`
}

export default function Contact() {
  const { contact, profile, ui, cvUrl } = useContent()
  const { lang } = useLanguage()
  const t = ui.contact
  const [data, setData] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  // idle | sending | sent | opened | error
  const [status, setStatus] = useState('idle')
  const [copied, setCopied] = useState(false)

  function update(e) {
    const { name, value } = e.target
    setData((d) => ({ ...d, [name]: value }))
    // El error de un campo desaparece en cuanto el usuario lo corrige.
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget

    const found = validate(data)
    setErrors(found)
    if (Object.keys(found).length) {
      form.querySelector(`[name="${Object.keys(found)[0]}"]`)?.focus()
      return
    }

    // Campo trampa: los humanos no lo ven; si viene lleno, es un bot.
    if (form.elements.botcheck?.checked) return

    setStatus('sending')

    // --- Modo principal: función propia /api/contact (Gmail, sin spam) ---
    const payload = {
      name: data.name.trim(),
      email: data.email.trim(),
      subject: data.subject.trim(),
      message: data.message.trim(),
      lang,
    }
    const viaApi = await sendViaApi(payload)
    if (viaApi === 'sent') {
      setStatus('sent')
      chord()
      setData(EMPTY)
      return
    }
    if (viaApi === 'error') {
      setStatus('error')
      return
    }
    // viaApi === 'unavailable' (sin configurar o en `npm run dev`): respaldo.

    // --- Modo B: sin clave -> abrir la app de correo del visitante ---
    if (!ACCESS_KEY) {
      const a = document.createElement('a')
      a.href = buildMailto(data)
      document.body.appendChild(a)
      a.click()
      a.remove()
      setStatus('opened')
      return
    }

    // --- Modo A: respaldo vía Web3Forms ---
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          name: payload.name,
          email: payload.email, // Web3Forms lo usa como "responder a"
          subject: `Mensaje de ${payload.name}: ${payload.subject}`,
          message: payload.message,
          from_name: 'Portafolio Contacto',
          // El correo te llega en español; esto indica en qué idioma escribió el visitante.
          idioma: lang === 'en' ? 'Inglés' : 'Español',
        }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok || json.success === false) throw new Error('send failed')
      setStatus('sent')
      chord()
      setData(EMPTY)
    } catch {
      setStatus('error')
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Portapapeles bloqueado: el correo sigue visible y seleccionable.
    }
  }

  const directMail = `mailto:${profile.email}?subject=${encodeURIComponent(contact.mailSubject)}`

  return (
    <section id="contacto" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <SectionLabel index="05">{contact.label}</SectionLabel>

        {/* Título gigante, letra por letra */}
        <h2 className="mt-10 font-display text-[clamp(4rem,17vw,16rem)] font-semibold uppercase leading-[0.82] tracking-[-0.05em] text-bone">
          <SplitText text={contact.title} by="char" stagger={0.05} />
          <span className="font-serif font-normal italic text-accent">.</span>
        </h2>

        <div className="mt-14 grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          {/* ============ Columna izquierda: contacto directo ============ */}
          <m.div
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <m.p
              variants={fadeUp}
              className="max-w-md text-lg leading-relaxed text-ash"
            >
              {contact.blurb}
            </m.p>

            <m.div variants={fadeUp} className="mt-10">
              <Magnetic strength={0.25}>
                <a
                  href={directMail}
                  className="group inline-flex items-center gap-3 rounded-full bg-accent px-8 py-5 font-display text-base font-semibold text-ink transition-transform duration-300 active:scale-95"
                >
                  <Icons.mail className="h-5 w-5" />
                  {t.writeMe}
                  <Icons.arrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Magnetic>
            </m.div>

            <m.ul variants={fadeUp} className="mt-12 border-t border-bone/15">
              {/* Correo + copiar */}
              <li className="flex items-center justify-between gap-4 border-b border-bone/15 py-5">
                <div className="min-w-0">
                  <p className="label text-ash">{t.email}</p>
                  <a
                    href={directMail}
                    className="mt-0.5 flex min-h-11 items-center break-all font-display text-lg font-medium text-bone transition-colors hover:text-accent"
                  >
                    {profile.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label={t.copyAria}
                  className="label flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-bone/25 px-4 text-ash transition-colors duration-300 hover:border-accent hover:text-accent"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <m.span
                      key={copied ? 'ok' : 'copy'}
                      initial={{ opacity: 0, transform: 'translateY(6px)' }}
                      animate={{ opacity: 1, transform: 'translateY(0px)' }}
                      exit={{ opacity: 0, transform: 'translateY(-6px)' }}
                      transition={{ duration: 0.18 }}
                      className={`flex items-center gap-2 ${copied ? 'text-accent' : ''}`}
                    >
                      {copied ? (
                        <Icons.check className="h-3.5 w-3.5" />
                      ) : (
                        <Icons.copy className="h-3.5 w-3.5" />
                      )}
                      {copied ? t.copied : t.copy}
                    </m.span>
                  </AnimatePresence>
                </button>
              </li>

              <LinkRow label="GitHub" value={`@${profile.githubUser}`} href={profile.github} />
              <LinkRow
                label="LinkedIn"
                value={`/in/${profile.linkedinUser}`}
                href={profile.linkedin}
              />
              <LinkRow label={ui.cv.label} value={ui.cv.value} href={cvUrl} download />

              <li className="py-5">
                <p className="label text-ash">{t.location}</p>
                <p className="mt-1.5 font-display text-lg font-medium text-bone">
                  {profile.location}
                </p>
              </li>
            </m.ul>
          </m.div>

          {/* ============ Columna derecha: formulario ============ */}
          <m.form
            onSubmit={handleSubmit}
            noValidate
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="relative border border-bone/15 bg-coal p-7 sm:p-10"
          >
            <p className="label text-ash">{t.formTitle}</p>

            <div className="mt-8 grid gap-7 sm:grid-cols-2">
              <Field
                name="name"
                label={t.name}
                autoComplete="name"
                placeholder={t.namePh}
                value={data.name}
                error={errors.name && t.errors.name}
                onChange={update}
              />
              <Field
                name="email"
                type="email"
                label={t.yourEmail}
                autoComplete="email"
                placeholder={t.emailPh}
                value={data.email}
                error={errors.email && t.errors.email}
                onChange={update}
              />
              <Field
                className="sm:col-span-2"
                name="subject"
                label={t.subject}
                placeholder={t.subjectPh}
                value={data.subject}
                error={errors.subject && t.errors.subject}
                onChange={update}
              />
              <Field
                className="sm:col-span-2"
                as="textarea"
                name="message"
                label={t.message}
                placeholder={t.messagePh}
                value={data.message}
                error={errors.message && t.errors.message}
                onChange={update}
              />
            </div>

            {/* Trampa anti-bots: invisible y fuera del orden de tabulación. */}
            <input
              type="checkbox"
              name="botcheck"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute h-0 w-0 opacity-0"
            />

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-accent px-8 py-4 font-display text-sm font-semibold text-accent transition-colors duration-500 hover:text-ink active:scale-[0.97] disabled:cursor-wait disabled:opacity-60"
              >
                {/* Relleno que sube al hover */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
                />
                <span className="relative">
                  {status === 'sending' ? t.sending : t.send}
                </span>
                <Icons.send className="relative h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1" />
              </button>

              <p className="max-w-[26ch] text-xs leading-relaxed text-ash">
                {ACCESS_KEY
                  ? t.noteDirect
                  : t.noteMailto}
              </p>
            </div>

            {/* Estado del envío. aria-live lo anuncia a lectores de pantalla. */}
            <div aria-live="polite" className="mt-6 min-h-[1.5rem]">
              <AnimatePresence mode="wait">
                {status === 'sent' && (
                  <Status key="sent" tone="ok">
                    {t.sent}
                  </Status>
                )}
                {status === 'opened' && (
                  <Status key="opened" tone="ok">
                    {t.opened}{' '}
                    {profile.email}.
                  </Status>
                )}
                {status === 'error' && (
                  <Status key="error" tone="error">
                    {t.failed}{' '}
                    <a href={directMail} className="underline">
                      {profile.email}
                    </a>
                    .
                  </Status>
                )}
              </AnimatePresence>
            </div>
          </m.form>
        </div>
      </div>
    </section>
  )
}

function LinkRow({ label, value, href, download = false }) {
  const Arrow = download ? Icons.download : Icons.arrowUpRight
  return (
    <li className="border-b border-bone/15">
      <a
        href={href}
        {...(download ? { download: true } : { target: '_blank', rel: 'noreferrer noopener' })}
        className="group flex items-center justify-between gap-4 py-5"
      >
        <div>
          <p className="label text-ash">{label}</p>
          <p className="mt-1.5 font-display text-lg font-medium text-bone transition-colors duration-300 group-hover:text-accent">
            {value}
          </p>
        </div>
        <Arrow className="h-5 w-5 text-ash transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" />
      </a>
    </li>
  )
}

/**
 * Campo minimalista: sin caja, solo una línea inferior. Al enfocar, una línea
 * de acento crece de izquierda a derecha; con error, la línea se pone roja.
 */
function Field({ as = 'input', name, label, error, className = '', ...rest }) {
  const Tag = as
  const errorId = `${name}-error`

  return (
    <div className={`relative ${className}`}>
      <label htmlFor={name} className="label text-ash">
        {label}
      </label>
      <div className="relative">
        <Tag
          id={name}
          name={name}
          rows={as === 'textarea' ? 4 : undefined}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? errorId : undefined}
          className={`peer w-full resize-none border-0 border-b bg-transparent px-0 py-3 text-base text-bone placeholder:text-bone/55 focus:outline-none ${
            error ? 'border-red-400/70' : 'border-bone/45'
          }`}
          {...rest}
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out peer-focus:scale-x-100"
        />
      </div>
      <AnimatePresence>
        {error && (
          <m.p
            id={errorId}
            initial={{ opacity: 0, transform: 'translateY(-4px)' }}
            animate={{ opacity: 1, transform: 'translateY(0px)' }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="mt-2 text-xs text-red-400"
          >
            {error}
          </m.p>
        )}
      </AnimatePresence>
    </div>
  )
}

function Status({ children, tone }) {
  return (
    <m.p
      initial={{ opacity: 0, transform: 'translateY(8px)' }}
      animate={{ opacity: 1, transform: 'translateY(0px)' }}
      exit={{ opacity: 0, transform: 'translateY(-8px)' }}
      transition={{ duration: 0.4, ease: EASE }}
      className={`flex items-start gap-2.5 text-sm leading-relaxed ${
        tone === 'ok' ? 'text-accent' : 'text-red-400'
      }`}
    >
      {tone === 'ok' && <Icons.check className="mt-0.5 h-4 w-4 shrink-0" />}
      <span>{children}</span>
    </m.p>
  )
}
