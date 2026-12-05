/**
 * CONTENIDO EN ESPAÑOL
 * -----------------------------------------------------------------------------
 * Debe tener EXACTAMENTE la misma forma que content.en.js (mismas claves,
 * mismos `id`, mismo orden). Si agregas algo aquí, agrégalo también allá.
 * Enlaces y URLs van en content.shared.js.
 */

export default {
  meta: {
    title: 'Daniel Rodríguez Carreón — Full-Stack AI Engineer',
    description:
      'Portafolio de Daniel Rodríguez Carreón, Full-Stack AI Engineer: soluciones completas de IA, del modelo y los datos al backend y la interfaz. Proyectos, experiencia y contacto.',
  },

  profile: {
    role: 'Full-Stack AI Engineer',
    focus: 'Soluciones de IA de punta a punta',
    location: 'Ciudad de México, México',
  },

  nav: [
    { href: '#perfil', label: 'Perfil' },
    { href: '#proyectos', label: 'Proyectos' },
    { href: '#habilidades', label: 'Habilidades' },
    { href: '#trayectoria', label: 'Trayectoria' },
    { href: '#contacto', label: 'Contacto' },
  ],

  hero: {
    eyebrow: 'Portafolio',
    status: 'Disponible para nuevos proyectos',
    tagline:
      'Entrego soluciones completas de IA: del modelo y los datos al backend y la interfaz, probadas y listas para producción.',
    cta: 'Ver proyectos',
    ctaSecondary: 'Escríbeme',
  },

  /** Lo que va entre *asteriscos* se pinta en itálica con el color de acento. */
  about: {
    label: 'Perfil',
    statement:
      'Soy *Full-Stack AI Engineer*: entrego *soluciones completas de IA,* desde el modelo hasta la interfaz que usa la gente. Estudio Ingeniería en Inteligencia Artificial en ESCOM IPN, con enfoque en *modelos de lenguaje.* Mi base es el software —TypeScript, Python, React y Node.js— con proyectos desplegados en Vercel, Hostinger y Azure. Me interesa construir *soluciones prácticas* y explicar las decisiones técnicas a personas no técnicas.',
    // `value` numérico -> contador animado. `text` -> se muestra tal cual.
    stats: [
      { value: 11, label: 'proyectos entre producción, investigación y código abierto' },
      { value: 3, label: 'plataformas de despliegue: Vercel, Hostinger y Azure' },
      { value: 1, label: 'app móvil en producción para el negocio de un cliente' },
      {
        text: 'meses → semanas',
        label: 'potencial de reducción al formular proyectos de ley con LegislaBot',
      },
    ],
    facts: [
      { k: 'Base', v: 'Ciudad de México' },
      { k: 'Idiomas', v: 'Español · Inglés B2' },
      { k: 'Enfoque', v: 'IA full-stack' },
      { k: 'Formación', v: 'ESCOM IPN' },
    ],
  },

  bigMarquee: [
    'Inteligencia Artificial',
    'Full-Stack',
    'LLMs',
    'RAG',
    'React',
    'Node.js',
    'Python',
    'TypeScript',
  ],

  /** Proyectos destacados. `repo`/`link` se agregan desde content.shared.js. */
  projects: [
    {
      id: 'articulia',
      name: 'ArticulIA',
      kind: 'Agente que responde dudas legales citando el artículo exacto',
      role: 'Diseño, desarrollo y evaluación · proyecto propio',
      period: 'Nov 2026 — En desarrollo',
      highlight: '100% de citas válidas',
      bullets: [
        'Agente con LangGraph sobre seis leyes federales mexicanas (5,089 artículos): búsqueda híbrida de texto completo y embeddings bge-m3 en PostgreSQL con pgvector, más reranker.',
        'Un verificador rechaza cualquier respuesta sin respaldo: cada cita se coteja contra los artículos recuperados y, si no hay evidencia, el sistema se abstiene en lugar de inventar.',
        'Evaluado con un dataset propio de 60 preguntas: citas válidas 1.00, abstención correcta 1.00 y fidelidad Ragas 0.90. API FastAPI con streaming SSE, servidor MCP, control de gasto y despliegue con Docker.',
      ],
      stack: ['LangGraph', 'RAG híbrido', 'pgvector', 'FastAPI', 'Ragas', 'React', 'Docker'],
    },
    {
      id: 'ecommerce',
      name: 'E-commerce con IA',
      kind: 'Recomendaciones por IA y dropshipping automatizado',
      role: 'Full Stack Engineer · CID',
      period: 'Mar 2026 — Presente',
      highlight: 'RAG sobre el catálogo',
      bullets: [
        'Plataforma de e-commerce con pasarela de pagos en Stripe y cumplimiento automatizado de pedidos mediante la API de CJDropshipping.',
        'Chatbot de recomendación de compras con la API de Grok (xAI), aplicando RAG sobre una base de datos vectorial en PostgreSQL con el catálogo de productos.',
        'Arquitectura de búsqueda semántica que habilita recomendaciones personalizadas en tiempo real a partir de las consultas de los usuarios.',
      ],
      stack: ['Stripe', 'Grok (xAI)', 'RAG', 'PostgreSQL vectorial', 'CJDropshipping API'],
    },
    {
      id: 'pos',
      name: 'POS Móvil',
      kind: 'Punto de venta Android para una paletería',
      role: 'Desarrollo completo · cliente real',
      period: 'Abr 2026 — Ago 2026',
      highlight: 'En producción',
      bullets: [
        'Aplicación de punto de venta para Android con React Native, comercializada e implementada en producción para el negocio de un cliente.',
        'Backend integrado con una base de datos en Supabase para gestionar inventario, ventas y control de caja en tiempo real.',
      ],
      stack: ['React Native', 'Android', 'Supabase', 'Tiempo real'],
    },
    {
      id: 'comunidad-viva',
      name: 'Comunidad Viva',
      kind: 'Gestión urbana y participación ciudadana',
      role: 'Coordinación del equipo · Hackatón Genius Arena 2026',
      period: 'Feb 2026 — Abr 2026',
      highlight: 'Hackatón Genius Arena',
      bullets: [
        'Coordiné al equipo de desarrollo para diseñar una plataforma tipo red social orientada a la organización ciudadana y la priorización de infraestructura pública.',
        'Modelos de Gemini e IBM Watson para simular visualmente el impacto de las obras, y Google Maps Platform para el mapeo georreferenciado de las propuestas.',
        'Sistema de toma de decisiones con cálculo presupuestario automatizado y priorización democrática de las necesidades vecinales.',
      ],
      stack: ['Gemini', 'IBM Watson', 'Google Maps Platform', 'Liderazgo técnico'],
    },
    {
      id: 'gestor-escolar',
      name: 'Gestión Escolar + Asistente',
      kind: 'Sistema de gestión escolar potenciado con un asistente de normativa académica',
      role: 'Desarrollo full-stack e IA',
      period: 'Ago 2025 — Dic 2025',
      highlight: 'LLM local en CPU',
      bullets: [
        'Sistema de gestión escolar con React, Node.js y una base de datos SQL interna.',
        'Dos versiones del chatbot de normativa: una sobre la API de un LLM externo y otra con un modelo Phi de Microsoft cuantizado, ejecutado localmente en CPU.',
        'Lógica para resolver dudas de normativa y situaciones escolares: riesgo de reprobación, dictaminado, alumno regular o irregular.',
      ],
      stack: ['React', 'Node.js', 'SQL', 'Phi cuantizado', 'LLM API'],
    },
    {
      id: 'legislabot',
      name: 'LegislaBot',
      kind: 'Asistencia en la formulación de proyectos de ley',
      role: 'Diseño e implementación · SCRUM',
      period: 'Ene 2025 — Jul 2025',
      highlight: 'Reconocido por el Senado',
      bullets: [
        'Aplicación web completa con TypeScript, React y Node.js bajo metodología ágil SCRUM.',
        'Tecnologías de PLN para automatizar la estructuración y redacción de borradores de proyectos de ley para legisladores estatales.',
        'Demostró el potencial de reducir la formulación de 1-3 meses a 1-3 semanas, logro reconocido de manera no publica por el Senado de la República.',
      ],
      stack: ['TypeScript', 'React', 'Node.js', 'PLN', 'Vercel'],
    },
  ],

  /** "Más en GitHub". `repo`/`link` se agregan desde content.shared.js. */
  moreProjects: [
    {
      id: 'clearstreets',
      name: 'ClearStreets',
      kind: 'App Android que detecta baches y basura en la vía pública',
      year: '2026',
      tag: 'Visión por computadora',
      summary:
        'Detección en vivo con YOLO ejecutado en el teléfono (TFLite), geolocalización, anonimización de rostros y placas, cola sin conexión y agrupación de incidencias por cercanía en PostGIS. Modo ciudadano con mapa, alertas y rutas.',
      stack: ['React Native', 'Expo', 'TFLite', 'Supabase', 'PostGIS', 'Mapbox'],
    },
    {
      id: 'clonacion-voz',
      name: 'Clonación de voz explicable',
      kind: 'XTTS-v2 desarmado etapa por etapa',
      year: '2026',
      tag: 'Audio · Deep learning',
      summary:
        'Recorre las seis etapas de un sistema de clonación de voz —espectrogramas, Perceiver, GPT-2 autoregresivo, DVAE y HiFi-GAN— con visualizaciones de cada paso y una aplicación web para grabar y procesar audio.',
      stack: ['Python', 'PyTorch', 'XTTS-v2', 'Flask'],
    },
    {
      id: 'semana-en-juego',
      name: 'La semana en juego',
      kind: 'Dinámica de clase en tiempo real',
      year: '2026',
      tag: 'Web en tiempo real',
      summary:
        'App para 30-40 participantes simultáneos desde el celular: sala con PIN y QR, votaciones, cronómetros, vista de proyector y panel de administración. Las reglas del juego viven en un motor probado.',
      stack: ['Next.js 15', 'Supabase Realtime', 'Tailwind', 'Vercel'],
    },
    {
      id: 'dynamic-learning',
      name: 'Dynamic Learning',
      kind: 'Skill de Claude Code para entrevistas técnicas',
      year: '2026',
      tag: 'Herramientas de IA',
      summary:
        'A partir de un problema de LeetCode genera presentaciones HTML animadas: el diagrama se mueve mientras se resalta la línea de código en ejecución. Incluye modo práctica con pistas progresivas y exportación a video.',
      stack: ['Claude Code', 'JavaScript', 'HTML animado'],
    },
    {
      id: 'bha-pso',
      name: 'BHA-PSO',
      kind: 'Optimización bioinspirada de una viga soldada',
      year: '2025',
      tag: 'Algoritmos bioinspirados',
      summary:
        'Algoritmo híbrido Black Hole + Particle Swarm Optimization con manejo de restricciones por Stochastic Ranking y análisis ANOVA para ajustar parámetros. Incluye una versión didáctica del BHA en MATLAB con animación.',
      stack: ['Python', 'NumPy', 'MATLAB', 'ANOVA'],
    },
  ],

  skillGroups: [
    {
      title: 'Lenguajes',
      items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'C', 'MATLAB', 'SQL', 'HTML', 'CSS'],
    },
    {
      title: 'IA & LLMs',
      items: [
        'Integración de LLMs',
        'RAG',
        'Búsqueda semántica',
        'Bases vectoriales',
        'PLN',
        'Agentes con LangGraph',
        'Evaluación con Ragas',
        'Visión por computadora (YOLO)',
        'PyTorch',
        'Modelos cuantizados en CPU',
        'Modelos predictivos',
        'Algoritmos bioinspirados',
      ],
    },
    {
      title: 'Frontend & Móvil',
      items: ['React', 'Next.js', 'React Native', 'Expo', 'Vite', 'Tailwind CSS'],
    },
    {
      title: 'Backend & Datos',
      items: ['Node.js', 'FastAPI', 'Flask', 'PostgreSQL', 'pgvector', 'PostGIS', 'Supabase', 'MySQL', 'SQLite', 'Docker', 'Stripe API'],
    },
    {
      title: 'Cloud & Deploy',
      items: ['Vercel', 'Hostinger', 'Azure', 'Google Cloud'],
    },
    {
      title: 'Herramientas',
      items: ['Git', 'GitHub', 'Claude Code', 'Linux', 'SCRUM'],
    },
  ],

  journey: [
    {
      when: 'Jul 2026 — Actualidad',
      tag: 'Experiencia',
      title: 'Full Stack Engineer',
      org: 'CIDETEC · Instituto Politécnico Nacional · Servicio social',
      points: [
        'Desarrollo una plataforma colaborativa de gestión de etiquetado de datos con Next.js, TypeScript y PostgreSQL (Supabase), desplegada en Vercel y en pruebas de usabilidad.',
        'Levanto requerimientos con usuarios del dominio, diseño la UI/UX con mockups y mantengo un documento vivo de requerimientos refinado en revisiones iterativas.',
        'Presento avances y decisiones de diseño a personas no técnicas.',
      ],
    },
    {
      when: 'Nov 2026',
      tag: 'Capacitación',
      title: 'Bootcamp de Ciberseguridad',
      org: 'Deloitte Impact Makers 2026',
      points: [
        'Áreas de Cyber de Deloitte: gobierno y estrategia, privacidad y protección de datos, seguridad en la nube, resiliencia, detección y respuesta, e identidades.',
        'Simulación de crisis por ransomware en una empresa financiera ficticia: identificación, contención, comunicación, cumplimiento legal y recuperación.',
        'Impacto de la IA en ciberseguridad y riesgos de la computación cuántica para la criptografía.',
      ],
    },
    {
      when: 'Feb 2023 — Actualidad',
      tag: 'Educación',
      title: 'Ingeniería en Inteligencia Artificial',
      org: 'ESCOM · Instituto Politécnico Nacional',
      points: [
        'Créditos concluidos; egreso previsto en julio de 2027. Enfoque en el diseño y construcción de sistemas de IA, del modelado al despliegue.',
      ],
    },
    {
      when: 'Ago 2019 — Jul 2022',
      tag: 'Educación',
      title: 'Carrera Técnica en Programación',
      org: 'CECyT 9 · Instituto Politécnico Nacional',
      points: [
        'Programación en Java, desarrollo de interfaces gráficas y aplicaciones web con Servlets.',
      ],
    },
    {
      when: 'Certificación',
      tag: 'Cloud',
      title: 'Google Cloud Computing Foundations Certificate',
      org: 'Google Cloud',
      points: [],
    },
    {
      when: 'Certificación',
      tag: 'Idiomas',
      title: 'Inglés B2',
      org: 'TOEFL ITP',
      points: [],
    },
  ],

  contact: {
    label: 'Contacto',
    title: 'Hablemos',
    blurb:
      '¿Tienes un proyecto, una vacante o una idea que quieras aterrizar con IA? Mándame un correo y te respondo lo antes posible.',
    mailSubject: 'Contacto desde tu portafolio',
  },

  /** Textos de la interfaz (botones, etiquetas, formulario, accesibilidad). */
  ui: {
    language: 'Idioma',
    menuOpen: 'Menú',
    menuClose: 'Cerrar',
    goHome: 'Ir al inicio',
    loading: 'Cargando',
    portfolio: 'Portafolio',
    workAreas: 'Áreas de trabajo',
    sections: { projects: 'Proyectos', skills: 'Habilidades', journey: 'Trayectoria' },
    projects: {
      title: 'Trabajo seleccionado',
      intro:
        'Los proyectos más completos: producto, backend, datos e integración de modelos de lenguaje, de principio a fin.',
      keepScrolling: 'Sigue bajando',
      outroLead: '¿El siguiente es',
      outroAccent: 'el tuyo?',
      writeMe: 'Escríbeme',
      code: 'Código en GitHub',
    },
    openSource: {
      label: 'Más en GitHub',
      title: 'Laboratorio y código abierto',
      intro:
        'Visión por computadora, audio, optimización bioinspirada y herramientas: proyectos donde experimento y llevo los modelos más allá del aula.',
      srTitle: 'Más proyectos en GitHub',
      repository: 'Repositorio',
      live: 'Ver en vivo',
      all: 'Ver todo mi GitHub',
    },
    skills: {
      title: 'Del modelo a producción',
      intro:
        'Las herramientas con las que construyo: del lenguaje y el modelo, al backend, el despliegue y la interfaz que la gente termina usando.',
    },
    journey: {
      title: 'Experiencia y formación',
      intro:
        'Experiencia práctica de ingeniería, formación politécnica en programación e inteligencia artificial, y capacitación en ciberseguridad y cómputo en la nube.',
    },
    contact: {
      writeMe: 'Escríbeme un correo',
      email: 'Correo',
      location: 'Ubicación',
      copy: 'Copiar',
      copied: 'Copiado',
      copyAria: 'Copiar correo al portapapeles',
      formTitle: 'Envíame un mensaje',
      name: 'Nombre',
      namePh: 'Tu nombre',
      yourEmail: 'Tu correo',
      emailPh: 'tu@correo.com',
      subject: 'Asunto',
      subjectPh: '¿De qué se trata?',
      message: 'Mensaje',
      messagePh: 'Cuéntame sobre el proyecto, la vacante o la idea…',
      send: 'Enviar correo',
      sending: 'Enviando…',
      noteDirect: 'Tu mensaje llega directo a mi bandeja de entrada.',
      noteMailto: 'Se abrirá tu aplicación de correo con el mensaje listo para enviar.',
      sent: 'Mensaje enviado. Gracias por escribir, te respondo pronto.',
      opened: 'Abrí tu aplicación de correo. Si no pasó nada, escríbeme a',
      failed: 'No se pudo enviar. Escríbeme directo a',
      errors: {
        name: 'Escribe tu nombre.',
        email: 'Escribe un correo válido.',
        subject: 'Agrega un asunto.',
        message: 'Cuéntame un poco más (mínimo 10 caracteres).',
      },
    },
    cv: { download: 'Descargar CV', label: 'Currículum', value: 'PDF · Español' },
    footer: { backToTop: 'Volver arriba', email: 'Correo' },
  },
}
