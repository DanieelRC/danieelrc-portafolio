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

Abre `http://localhost:5173`. Producción: `npm run build` y `npm run preview`.

## Estructura

```
api/contact.js                 Envío del formulario desde tu Gmail (Vercel)
public/                        Íconos, og-image, robots, sitemap y CVs
src/
├── App.jsx                    Orden de las secciones + preloader
├── index.css                  ★ TEMA: colores, tipografías, utilidades
├── data/
│   ├── content.en.js          ★ TEXTO EN INGLÉS (idioma por defecto)
│   ├── content.es.js          ★ TEXTO EN ESPAÑOL (misma forma que el inglés)
│   └── content.shared.js      Enlaces, URLs de repos y logos (no se traducen)
├── i18n/LanguageProvider.jsx  Idioma activo, useContent() y useLanguage()
├── lib/motion.js              ★ Curvas, duraciones y variantes compartidas
└── components/
    ├── Preloader.jsx          Contador 0→100 y telón (una vez por sesión)
    ├── Navbar.jsx             Se oculta al bajar; menú móvil a pantalla completa
    ├── Hero.jsx               Nombre gigante letra por letra + salida con parallax
    ├── NeuralBackground.jsx   Canvas de nodos (se pausa fuera de pantalla)
    ├── About.jsx              Párrafo fijado que se ilumina con el scroll + cifras
    ├── VelocityMarquee.jsx    Cinta gigante que reacciona a la velocidad del scroll
    ├── Projects.jsx           Scroll horizontal fijado (vertical en móvil)
    ├── Skills.jsx             Índice de filas + carrusel de logos
    ├── Journey.jsx            Línea de tiempo que se dibuja con el scroll
    ├── Contact.jsx            Contacto directo + formulario de correo
    ├── Footer.jsx
    └── ui/
        ├── SplitText.jsx          Texto que sube desde una máscara (palabra/letra)
        ├── ScrollRevealText.jsx   Opacidad por palabra ligada al scroll
        ├── Counter.jsx            Contador animado
        ├── Magnetic.jsx           Botón atraído por el cursor
        ├── Cursor.jsx             Punto que sigue al cursor (solo con ratón)
        ├── SectionLabel.jsx       "02 — Proyectos" + línea que se dibuja
        ├── TechLogos.jsx          Logos de marca y glifos propios
        └── Icons.jsx
```

★ = los tres archivos que cubren casi cualquier personalización.

## Idiomas (inglés / español)

El sitio abre en **inglés** y el selector `EN | ES` de la barra superior (o del
menú en móvil) cambia todo el texto al instante, sin recargar.

- **Idioma inicial:** `?lang=es` / `?lang=en` en la URL → la última elección
  del visitante (se guarda en su navegador) → inglés.
- **Enlace directo en español:** comparte `https://danieelrc-portafolio.vercel.app/?lang=es`.
- **Editar textos:** `src/data/content.en.js` y `src/data/content.es.js`.
  Los dos archivos deben tener **la misma forma** (mismas claves, mismos `id`,
  mismo orden); si agregas un proyecto en uno, agrégalo en el otro. El bloque
  `ui` contiene botones, etiquetas, mensajes del formulario y textos de
  accesibilidad.
- **Enlaces:** las URLs de repositorios y demos van una sola vez en
  `content.shared.js`, unidas a cada proyecto por su `id`.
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
- **Vista previa** (LinkedIn, WhatsApp, X…): `public/og-image.png` (1200×630).
- **Metadatos** en `index.html`: descripción, canonical, `hreflang` en/es,
  Open Graph, Twitter Card y datos estructurados JSON-LD (`Person` + `WebSite`).
  Al cambiar de idioma se actualizan título, descripción y `og:*`.
- **Rastreo:** `public/robots.txt` y `public/sitemap.xml`.
- **Dominio:** la URL `https://danieelrc-portafolio.vercel.app` está escrita en
  `index.html`, `robots.txt` y `sitemap.xml`; si usas dominio propio, cámbiala en los tres.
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
| Tipografías | `--font-*` en `src/index.css` + enlace de Google Fonts en `index.html` |
| Ritmo global de las entradas | `DURATION` y `EASE` en `src/lib/motion.js` |
| Duración del preloader | `COUNT_TIME` en `Preloader.jsx` |
| Cuánto scroll tarda en leerse el párrafo de Perfil | `PIN_HEIGHT` en `About.jsx` |
| Velocidad de la cinta gigante | `speed` de cada `<Row>` en `VelocityMarquee.jsx` |
| "Peso" del scroll horizontal de proyectos | spring `smooth` en `Projects.jsx` |
| Velocidad del carrusel de logos | `--animate-marquee` en `src/index.css` |
| Nodos del fondo | objeto `CONFIG` en `NeuralBackground.jsx` |

Énfasis en el párrafo de Perfil: lo que va entre `*asteriscos*` en
`about.statement` se pinta en itálica con el color de acento.

Añadir un logo al carrusel: importa la marca de `simple-icons` en
`ui/TechLogos.jsx`, regístrala en `BRANDS` y añade `{ name, brand }` a
`logoMarquee` en `content.shared.js`. Lo que no existe en el paquete (Azure, MATLAB)
usa un glifo propio de `GLYPHS`.

## Rendimiento

- Las animaciones ligadas al scroll solo tocan `transform` y `opacity`.
- Sin `backdrop-filter` ni desenfoques en elementos que se mueven; sin
  `background-attachment: fixed`.
- El canvas del Hero y la cinta gigante dejan de calcular cuando salen de
  pantalla; el canvas también se pausa con la pestaña en segundo plano.
- El scroll es nativo (no se secuestra): el suavizado se hace con springs.
- El scroll horizontal fijado y el cursor propio se desactivan en móvil/táctil.

## Accesibilidad

- Con `prefers-reduced-motion` no hay preloader, ni secciones fijadas, ni
  parallax: todo el contenido queda visible y estático.
- Los textos partidos en letras exponen el texto completo con `aria-label`.
- El formulario asocia cada error a su campo (`aria-describedby`) y anuncia el
  resultado del envío (`aria-live`).
- `overflow-x: clip` en `body` evita el scroll horizontal sin romper
  `position: sticky`.
