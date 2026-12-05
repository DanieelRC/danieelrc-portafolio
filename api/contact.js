import nodemailer from 'nodemailer'

/**
 * FUNCIÓN DE VERCEL: POST /api/contact
 * -----------------------------------------------------------------------------
 * Envía el mensaje del formulario DESDE tu propia cuenta de Gmail HACIA tu
 * correo. Como el remitente es tu Gmail, el correo pasa SPF, DKIM y DMARC de
 * Google y llega a la bandeja principal en vez de a spam. "Responder" contesta
 * directamente al visitante (Reply-To).
 *
 * Variables de entorno (Vercel → Settings → Environment Variables):
 *   GMAIL_USER          tu dirección de Gmail
 *   GMAIL_APP_PASSWORD  contraseña de aplicación de 16 caracteres (no tu contraseña)
 *   CONTACT_TO          opcional: destinatario si es distinto de GMAIL_USER
 *
 * Sin esas variables responde 501 y el navegador usa Web3Forms como respaldo.
 */

const MAX = { name: 100, email: 200, subject: 150, message: 5000 }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Límite sencillo por IP (por instancia): 5 envíos cada 10 minutos.
const WINDOW_MS = 10 * 60 * 1000
const LIMIT = 5
const hits = new Map()
function rateLimited(ip) {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > LIMIT
}

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

// Quita saltos de línea de lo que va en encabezados (evita inyección de cabeceras).
const oneLine = (s) => String(s).replace(/[\r\n]+/g, ' ').trim()

export function renderText({ name, email, subject, message, lang, date }) {
  return [
    'Nuevo mensaje desde tu portafolio',
    '',
    `Nombre:  ${name}`,
    `Correo:  ${email}`,
    `Asunto:  ${subject}`,
    `Idioma:  ${lang}`,
    `Fecha:   ${date}`,
    '',
    'Mensaje:',
    message,
    '',
    '—',
    'Responde a este correo para contestarle directamente.',
  ].join('\n')
}

export function renderHtml({ name, email, subject, message, lang, date }) {
  const row = (k, v) => `
    <tr>
      <td style="padding:10px 0;width:90px;vertical-align:top;font:600 11px/1.4 Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#6b6b66;">${k}</td>
      <td style="padding:10px 0;font:15px/1.5 Arial,sans-serif;color:#141414;">${v}</td>
    </tr>`
  return `<!doctype html>
<html lang="es">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(subject)}</title></head>
<body style="margin:0;padding:0;background:#f4f4f2;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f2;padding:32px 16px;">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e4e4e0;">
        <tr><td style="background:#0a0a0a;padding:22px 28px;">
          <span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#27bef5;margin-right:10px;vertical-align:middle;"></span>
          <span style="font:600 13px/1 Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#ededea;vertical-align:middle;">Nuevo mensaje · Portafolio</span>
        </td></tr>
        <tr><td style="padding:28px 28px 8px;">
          <h1 style="margin:0 0 18px;font:700 22px/1.3 Arial,sans-serif;color:#0a0a0a;">${esc(subject)}</h1>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #ececea;border-bottom:1px solid #ececea;">
            ${row('Nombre', esc(name))}
            ${row('Correo', `<a href="mailto:${esc(email)}" style="color:#0b7fae;text-decoration:none;">${esc(email)}</a>`)}
            ${row('Idioma', esc(lang))}
            ${row('Fecha', esc(date))}
          </table>
        </td></tr>
        <tr><td style="padding:20px 28px 28px;">
          <div style="font:600 11px/1.4 Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#6b6b66;margin-bottom:10px;">Mensaje</div>
          <div style="font:15px/1.65 Arial,sans-serif;color:#141414;white-space:pre-wrap;border-left:3px solid #27bef5;padding:4px 0 4px 16px;">${esc(message)}</div>
        </td></tr>
        <tr><td style="padding:18px 28px;background:#fafaf8;border-top:1px solid #ececea;font:13px/1.5 Arial,sans-serif;color:#6b6b66;">
          Responde a este correo para contestarle directamente a ${esc(name)}.
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ success: false, error: 'method' })
  }

  const { GMAIL_USER, GMAIL_APP_PASSWORD, CONTACT_TO } = process.env
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
    return res.status(501).json({ success: false, error: 'not_configured' })
  }

  const body = typeof req.body === 'string' ? safeJson(req.body) : req.body || {}

  // Campo trampa: si viene lleno, fingimos éxito y no enviamos nada.
  if (body.botcheck) return res.status(200).json({ success: true })

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown'
  if (rateLimited(ip)) return res.status(429).json({ success: false, error: 'rate_limited' })

  const data = {
    name: oneLine(body.name || '').slice(0, MAX.name),
    email: oneLine(body.email || '').slice(0, MAX.email),
    subject: oneLine(body.subject || '').slice(0, MAX.subject),
    message: String(body.message || '').trim().slice(0, MAX.message),
  }
  if (!data.name || !EMAIL_RE.test(data.email) || !data.subject || data.message.length < 10) {
    return res.status(400).json({ success: false, error: 'invalid' })
  }

  const view = {
    ...data,
    lang: body.lang === 'en' ? 'Inglés' : 'Español',
    date: new Date().toLocaleString('es-MX', { timeZone: 'America/Mexico_City', dateStyle: 'long', timeStyle: 'short' }),
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD.replace(/\s+/g, '') },
    })
    await transporter.sendMail({
      from: { name: 'Portafolio · Contacto', address: GMAIL_USER },
      to: CONTACT_TO || GMAIL_USER,
      replyTo: { name: data.name, address: data.email },
      subject: `Mensaje de ${data.name}: ${data.subject}`,
      text: renderText(view),
      html: renderHtml(view),
    })
    return res.status(200).json({ success: true })
  } catch (err) {
    console.error('contact: send failed', err?.code || err?.message)
    return res.status(502).json({ success: false, error: 'send_failed' })
  }
}

function safeJson(s) {
  try {
    return JSON.parse(s)
  } catch {
    return {}
  }
}
