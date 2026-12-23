/**
 * CONTENIDO COMPARTIDO — lo que es igual en inglés y en español.
 * -----------------------------------------------------------------------------
 * Enlaces, nombres propios, URLs de repositorios y logos. Los textos que se
 * traducen viven en content.en.js y content.es.js.
 *
 * Los proyectos se unen por `id`: el archivo de idioma pone los textos y este
 * archivo pone `repo` y `link`, para no duplicar URLs.
 */

export const profile = {
  name: 'Daniel Rodríguez Carreón',
  nameLines: ['Daniel', 'Rodríguez', 'Carreón'],
  initials: 'DRC',
  email: 'danieeelrc@gmail.com',
  github: 'https://github.com/DanieelRC',
  githubUser: 'DanieelRC',
  linkedin: 'https://linkedin.com/in/danieeelrc',
  linkedinUser: 'danieeelrc',
}

export const githubUrl = 'https://github.com/DanieelRC'

/**
 * Imagen responsiva: `src/assets/work/<nombre>-800.webp` y `-1600.webp`.
 * El orden debe coincidir con `shots` (texto alternativo) de cada idioma.
 */
const files = import.meta.glob('../assets/work/*.webp', { eager: true, import: 'default' })
const shot = (name, height = 1000) => ({
  src: files[`../assets/work/${name}-1600.webp`],
  small: files[`../assets/work/${name}-800.webp`],
  width: 1600,
  height,
})

/** Proyectos destacados: enlaces e imágenes, por `id`. La primera es la portada. */
export const projectLinks = {
  articulia: {
    repo: 'https://github.com/DanieelRC/ArticulIA',
    media: [shot('articulia-cita'), shot('articulia-abstencion'), shot('articulia-inicio')],
  },
  pos: {
    media: [shot('pos-venta'), shot('pos-armador'), shot('pos-cobro', 724)],
  },
  // Sin capturas: usa el diagrama de ui/VideoDiagram.jsx.
  'busqueda-video': {},
  legislabot: {
    repo: 'https://github.com/DanieelRC/LegislaBot',
    link: { href: 'https://legisla-bot.vercel.app/', label: 'legisla-bot.vercel.app' },
    media: [shot('legislabot-ejemplo'), shot('legislabot-inicio')],
  },
}

/** Enlaces de "Más en GitHub", por `id`. Sin `repo`, la tarjeta no enlaza. */
export const moreProjectLinks = {
  'comunidad-viva': { repo: 'https://github.com/DanieelRC/Comunidad-Viva' },
  ecommerce: {},
  'gestor-escolar': { repo: 'https://github.com/DanieelRC/SAES-R' },
  clearstreets: { repo: 'https://github.com/DanieelRC/ClearStreets' },
  'clonacion-voz': { repo: 'https://github.com/DanieelRC/Proyecto-ClonacionVoz' },
  // Hay demo en semana-en-juego.vercel.app, pero pide un PIN de sala.
  'semana-en-juego': { repo: 'https://github.com/DanieelRC/DHA-GestionTiempo' },
  'dynamic-learning': { repo: 'https://github.com/DanieelRC/dynamic-learning-skill' },
  'bha-pso': { repo: 'https://github.com/DanieelRC/BHA-PSO-OptimizacionViga' },
}

/**
 * Carrusel de logos.
 *  • `brand` -> logo oficial (simple-icons). Ver BRANDS en ui/TechLogos.jsx.
 *  • `glyph` -> icono propio para lo que no tiene logo en el paquete.
 */
export const logoMarquee = [
  { name: 'Python', brand: 'python' },
  { name: 'TypeScript', brand: 'typescript' },
  { name: 'JavaScript', brand: 'javascript' },
  { name: 'React', brand: 'react' },
  { name: 'Node.js', brand: 'node' },
  { name: 'PostgreSQL', brand: 'postgresql' },
  { name: 'Supabase', brand: 'supabase' },
  { name: 'Stripe', brand: 'stripe' },
  { name: 'Gemini', brand: 'gemini' },
  { name: 'Vercel', brand: 'vercel' },
  { name: 'Hostinger', brand: 'hostinger' },
  { name: 'Azure', glyph: 'cloud' },
  { name: 'Google Cloud', brand: 'googlecloud' },
  { name: 'Docker', brand: 'docker' },
  { name: 'MySQL', brand: 'mysql' },
  { name: 'Tailwind CSS', brand: 'tailwind' },
  { name: 'Git', brand: 'git' },
  { name: 'GitHub', brand: 'github' },
  { name: 'Claude Code', brand: 'claude' },
  { name: 'Linux', brand: 'linux' },
  { name: 'Java', brand: 'java' },
  { name: 'MATLAB', glyph: 'matlab' },
]

/** CV descargable por idioma (archivos en public/cv/). */
export const cv = {
  en: '/cv/Daniel-Rodriguez-Carreon-CV-EN.pdf',
  es: '/cv/Daniel-Rodriguez-Carreon-CV-ES.pdf',
}
