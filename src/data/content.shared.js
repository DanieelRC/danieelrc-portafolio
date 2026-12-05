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

/** Enlaces de los proyectos destacados, por `id`. */
export const projectLinks = {
  articulia: { repo: 'https://github.com/DanieelRC/ArticulIA' },
  ecommerce: {},
  pos: {},
  'comunidad-viva': { repo: 'https://github.com/DanieelRC/Comunidad-Viva' },
  'gestor-escolar': { repo: 'https://github.com/DanieelRC/SAES-R' },
  legislabot: {
    repo: 'https://github.com/DanieelRC/LegislaBot',
    link: { href: 'https://legisla-bot.vercel.app/', label: 'legisla-bot.vercel.app' },
  },
}

/** Enlaces de "Más en GitHub", por `id`. `repo` obligatorio, `link` opcional. */
export const moreProjectLinks = {
  clearstreets: { repo: 'https://github.com/DanieelRC/ClearStreets' },
  'clonacion-voz': { repo: 'https://github.com/DanieelRC/Proyecto-ClonacionVoz' },
  'semana-en-juego': {
    repo: 'https://github.com/DanieelRC/DHA-GestionTiempo',
    link: 'https://semana-en-juego.vercel.app',
  },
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
