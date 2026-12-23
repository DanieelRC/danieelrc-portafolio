# Portafolio — Daniel Rodríguez Carreón

Portafolio personal de estilo cinemático oscuro: tipografía gigante, secciones
fijadas al scroll, proyectos en desplazamiento horizontal y un solo color de
acento.

**Stack:** React 19 · Vite 7 · Tailwind CSS 4 · Framer Motion 12 · simple-icons

## Arranque

```bash
npm install
```

```bash
npm run dev
```

Abre `http://localhost:5173` (inglés) o `http://localhost:5173/es/` (español).
Producción: `npm run build` y `npm run preview`.

`npm run build` compila el sitio y después `scripts/prerender.mjs` escribe el
HTML completo de cada idioma: `dist/index.html` y `dist/es/index.html`.

## Estructura

```
api/contact.js                 Envío del formulario desde tu Gmail (Vercel)
scripts/prerender.mjs          Escribe el HTML de cada idioma tras el build
vercel.json                    Caché y redirección de /?lang=es a /es/
public/                        Íconos, tipografías, og-image, 404, sitemap y CVs
src/
├── App.jsx                    Orden de las secciones
├── main.jsx                   Arranque en el navegador
├── entry-server.jsx           Arranque para el prerender
├── index.css                  ★ TEMA y animaciones ligadas al scroll
├── assets/work/               Capturas de proyectos (800 y 1600 px, WebP)
├── data/
│   ├── content.en.js          ★ TEXTO EN INGLÉS (idioma por defecto)
│   ├── content.es.js          ★ TEXTO EN ESPAÑOL (misma forma que el inglés)
│   ├── content.shared.js      Enlaces, capturas y logos (no se traducen)
│   └── articulia-runs.js      Ejecuciones reales de ArticulIA que se repiten
├── i18n/                      Idiomas, rutas, useContent() y useLanguage()
├── lib/
│   ├── motion.js              ★ Curvas, duraciones y variantes compartidas
│   ├── device.js              Detecta equipos lentos y activa el modo ligero
│   ├── prefs.js               Preferencias guardadas: sonido y movimiento
│   ├── sound.js               Notas sintetizadas (apagado por defecto)
│   └── viewTransition.js      Transiciones entre estados
└── components/
    ├── Navbar.jsx             Se oculta al bajar; menú móvil a pantalla completa
    ├── Hero.jsx               Nombre gigante, propuesta y botones
    ├── NeuralBackground.jsx   Canvas: consulta → artículos cercanos → cita
    ├── About.jsx              Párrafo fijado que se ilumina con el scroll + cifras
    ├── VelocityMarquee.jsx    Cinta gigante que reacciona a la velocidad del scroll
    ├── Projects.jsx           Scroll horizontal fijado (vertical en móvil)
    ├── CaseStudy.jsx          Ventana con el detalle de cada proyecto (?work=id)
    ├── ArticuliaReplay.jsx    Repetición interactiva de ArticulIA
    ├── OpenSource.jsx         Más proyectos y GitHub
    ├── Skills.jsx             Índice de filas + carrusel de logos
    ├── Journey.jsx            Línea de tiempo que se dibuja con el scroll
    ├── Contact.jsx            Contacto directo + formulario de correo
    ├── Footer.jsx
    └── ui/                    Piezas pequeñas (textos animados, botones, íconos…)
```

★ = los tres archivos que cubren casi cualquier personalización.

## Idiomas (inglés / español)

Cada idioma tiene su propia dirección: **`/` en inglés** y **`/es/` en español**.
El selector `EN | ES` cambia el texto y la dirección al instante, sin recargar.

- **Enlace directo en español:** comparte `https://danieelrc-portafolio.vercel.app/es/`.
  Los enlaces viejos con `?lang=es` redirigen ahí.
- **Visitas siguientes:** quien eligió español y entra a `/` pasa a `/es/`.
- **Editar textos:** `src/data/content.en.js` y `src/data/content.es.js`.
  Los dos archivos deben tener **la misma forma** (mismas claves, mismos `id`,
  mismo orden); si agregas un proyecto en uno, agrégalo en el otro. El bloque
  `ui` contiene botones, etiquetas, mensajes del formulario y textos de
  accesibilidad.
- **Enlaces:** las URLs de repositorios y demos van una sola vez en
  `content.shared.js`, unidas a cada proyecto por su `id`.
- **Metadatos:** el prerender toma `meta` de cada archivo de contenido.
- Los correos del formulario te llegan en español e indican en qué idioma
  escribió el visitante.

## Formulario de contacto (envío de correo)

El formulario intenta tres vías, en orden:

| Vía | Cuándo | Qué hace |
| --- | ------ | -------- |
| **Gmail propio** (`api/contact.js`) | En Vercel, con `GMAIL_USER` y `GMAIL_APP_PASSWORD` | Función de Vercel que envía el mensaje desde tu Gmail hacia tu Gmail con una plantilla HTML (nombre, correo, asunto, idioma, fecha y mensaje). Al venir de tu propia cuenta pasa SPF/DKIM/DMARC y **no cae en spam**. "Responder" le contesta al visitante. |
| **Web3Forms** | Si lo anterior no está configurado y existe `VITE_WEB3FORMS_KEY` | Respaldo: envía con Web3Forms (puede caer en spam: sale de su dominio). |
| **Aplicación de correo** | Sin nada configurado | Abre el cliente de correo del visitante con el mensaje escrito (`mailto:`). |

### Activar el envío con Gmail (evita el spam)

1. Activa la verificación en 2 pasos en tu cuenta de Google.
2. Crea una contraseña de aplicación en <https://myaccount.google.com/apppasswords> (nombre: "Portafolio").
3. En Vercel → *Settings → Environment Variables* agrega `GMAIL_USER` (tu Gmail) y `GMAIL_APP_PASSWORD` (los 16 caracteres) y vuelve a desplegar.
4. Envíate un mensaje de prueba desde el sitio publicado.

La función valida los campos, ignora a los bots (campo trampa), limita a 5 envíos
cada 10 minutos por IP y escapa el HTML del mensaje. `/api` no existe en
`npm run dev`: en local el formulario usa directamente el respaldo.

Si aún tienes correos viejos de Web3Forms en spam: márcalos como "No es spam" y
crea un filtro `from:(notify@web3forms.com)` → "Nunca enviar a spam".

## SEO, íconos y vista previa al compartir

- **Íconos:** `public/favicon.svg` (fuente) y los PNG derivados
  (`favicon-32`, `apple-touch-icon`, `icon-192/512`, `icon-maskable-512`), más
  `public/site.webmanifest`.
- **Vista previa** (LinkedIn, WhatsApp, X…): `public/og-image.png` y
  `og-image-es.png` (1200×630).
- **Metadatos** en `index.html`: descripción, canonical, `hreflang` en/es,
  Open Graph, Twitter Card y datos estructurados JSON-LD (`Person` + `WebSite`).
  `scripts/prerender.mjs` los traduce para `/es/`.
- **Rastreo:** `public/robots.txt` y `public/sitemap.xml`.
- **Dominio:** la URL `https://danieelrc-portafolio.vercel.app` está escrita en
  `index.html`, `src/i18n/lang.js`, `robots.txt` y `sitemap.xml`; si usas dominio propio,
  cámbiala en los cuatro.
- **CV:** `public/cv/*-EN.pdf` y `*-ES.pdf`; el botón "Download CV" da el del idioma activo
  (rutas en `cv` de `content.shared.js`). Al reemplazarlos, revisa que no incluyan tu teléfono.

**Tras cada despliegue importante:** en [Google Search Console](https://search.google.com/search-console)
agrega la propiedad del sitio (verificación por etiqueta HTML), envía
`sitemap.xml` y pide la indexación de la URL principal.

## Dónde ajustar cada cosa

| Qué | Dónde |
| --- | ----- |
| Textos, proyectos, habilidades, trayectoria | `src/data/content.en.js` y `content.es.js` |
| Enlaces, repos y demos | `src/data/content.shared.js` |
| Color de acento (repinta todo, incluido el canvas) | `--color-accent` en `src/index.css` |
| Tipografías | `--font-*` y `@font-face` en `src/index.css`; archivos en `public/fonts/` |
| Ritmo global de las entradas | `DURATION` y `EASE` en `src/lib/motion.js` |
| Cuánto scroll tarda en leerse el párrafo de Perfil | `height` de `.about-pin` en `src/index.css` |
| Velocidad de la cinta gigante | `--animate-marquee-big` en `src/index.css` |
| Cuándo Proyectos es horizontal | `@custom-variant horiz` en `src/index.css` **y** `HORIZONTAL` en `Projects.jsx` |
| Velocidad del carrusel de logos | `--animate-marquee` en `src/index.css` |
| Consultas y citas del fondo del Hero | `hero.queries` en los archivos de contenido |
| Nodos del fondo | objeto `CONFIG` en `NeuralBackground.jsx` |

Énfasis en el párrafo de Perfil: lo que va entre `*asteriscos*` en
`about.statement` se pinta en itálica con el color de acento.

Añadir una captura: guarda dos versiones WebP en `src/assets/work/`
(`nombre-1600.webp` y `nombre-800.webp`), agrégala a `media` del proyecto en
`content.shared.js` y escribe su texto alternativo en `shots`, en los dos idiomas.

Añadir un logo al carrusel: importa la marca de `simple-icons` en
`ui/TechLogos.jsx`, regístrala en `BRANDS` y añade `{ name, brand }` a
`logoMarquee` en `content.shared.js`. Lo que no existe en el paquete (Azure, MATLAB)
usa un glifo propio de `GLYPHS`.

## Rendimiento

- **Lo ligado al scroll va en CSS** (`animation-timeline`), sin JavaScript por
  cuadro. Sin soporte del navegador todo queda visible y estático; Proyectos
  tiene un respaldo en JavaScript.
- **En Motion escribe `transform` como cadena** (`'translateY(20px)'`), no los
  atajos `x`, `y` o `scale`: solo la cadena la anima la GPU.
- Los componentes usan `m` de `framer-motion/m` (no `motion`): `<LazyMotion>`
  carga solo lo necesario y falla a propósito si se mezclan.
- **Modo ligero** (`data-lite`): se activa con ahorro de datos, 2 GB de memoria
  o menos, o si el navegador no sostiene los cuadros. Detiene el canvas y las
  cintas, y quita el grano y la luz de cursor. "Pausar movimiento" lo activa a mano.
- El canvas del Hero se detiene fuera de pantalla y en segundo plano, y va a
  30 fps en pantallas táctiles.
- Tipografías propias en WOFF2; archivos con hash en caché por un año.

## Accesibilidad

- Con `prefers-reduced-motion` no hay secciones fijadas, desplazamientos ni
  transiciones: todo el contenido queda visible.
- El sonido está **siempre apagado en la primera visita**.
- En el scroll horizontal, Tab lleva la pantalla a la tarjeta enfocada.
- Los textos partidos en letras incluyen el texto completo para lectores de pantalla.
- Menú móvil y casos de estudio se cierran con Escape y devuelven el foco.
- El formulario asocia cada error a su campo (`aria-describedby`) y anuncia el
  resultado del envío (`aria-live`).
- `overflow-x: clip` en `body` evita el scroll horizontal sin romper
  `position: sticky`.
