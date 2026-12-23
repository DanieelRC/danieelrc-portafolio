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
      'Portafolio de Daniel Rodríguez Carreón, Full-Stack AI Engineer en Ciudad de México, disponible tiempo completo. Aplicaciones con LLMs que citan sus fuentes: RAG, agentes, React y Python.',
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
    status: 'Disponible tiempo completo',
    tagline:
      'Construyo aplicaciones con LLMs que citan sus fuentes y aguantan producción: un agente legal con 100% de citas válidas en 60 preguntas y un punto de venta que registra más de 500 ventas al día.',
    cta: 'Ver proyectos',
    ctaSecondary: 'Escríbeme',
    /** Se muestran sobre el canvas del Hero; vienen de ejecuciones reales de ArticulIA. */
    queries: [
      { q: '¿Cuántos días de vacaciones me tocan?', a: 'LFT 76' },
      { q: '¿Cuánto ISR me retienen?', a: null },
    ],
    noEvidence: 'Sin evidencia',
  },

  /** Lo que va entre *asteriscos* se pinta en itálica con el color de acento. */
  about: {
    label: 'Perfil',
    photoAlt: 'Retrato de Daniel Rodríguez Carreón',
    statement:
      'Soy *Full-Stack AI Engineer*: llevo modelos de lenguaje del prototipo a *herramientas que la gente usa a diario*. Concluí los créditos de Ingeniería en Inteligencia Artificial en ESCOM IPN y construyo con TypeScript, Python, React y Node.js. Me importan las *respuestas que se pueden comprobar* y explicar las decisiones técnicas a personas no técnicas.',
    /** `value` sube desde 0; `prefix`, `suffix` y `decimals` son opcionales. */
    stats: [
      { value: 500, suffix: '+', label: 'ventas al día registra mi punto de venta en el negocio de un cliente' },
      { value: 2.5, decimals: 1, suffix: '×', label: 'más rápida la búsqueda de ArticulIA: de 12.2 s a 4.9 s' },
      { value: 100, suffix: '+', label: 'pruebas automatizadas en la integración continua de ArticulIA' },
      { value: 10, prefix: 'Top ', label: 'finalista del Hackatón Genius Arena 2026, coordinando al equipo' },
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

  /**
   * PROYECTOS DESTACADOS. Enlaces e imágenes van en content.shared.js.
   *  problem / solution / result -> en la tarjeta y en el caso de estudio
   *  details                     -> solo en el caso de estudio
   *  shots                       -> texto alternativo, uno por imagen de `media`
   */
  projects: [
    {
      id: 'articulia',
      name: 'ArticulIA',
      kind: 'Agente legal que cita el artículo exacto',
      role: 'Diseño, desarrollo y evaluación · proyecto propio',
      period: 'Nov 2026 — En desarrollo',
      problem:
        'Los chatbots generales responden dudas legales con seguridad y a veces citan artículos que no existen.',
      solution:
        'Un agente que busca en seis leyes federales mexicanas y bloquea toda respuesta sin un artículo que la respalde. Si no hay evidencia, lo dice.',
      result: [
        { value: '100%', label: 'de citas válidas en 60 preguntas' },
        { value: '2.5×', label: 'más rápida la búsqueda: de 12.2 s a 4.9 s' },
        { value: '100+', label: 'pruebas automatizadas en CI' },
      ],
      details: [
        'Agente con LangGraph sobre 5,089 artículos: búsqueda híbrida de texto completo y embeddings bge-m3 en PostgreSQL con pgvector, más un reranker en cascada de dos modelos.',
        'Un nodo verificador coteja cada cita contra los artículos recuperados antes de entregar la respuesta.',
        'Evaluado con un dataset propio de 60 preguntas: citas válidas 1.00, abstención correcta 1.00 y fidelidad Ragas 0.90.',
        'FastAPI con streaming SSE, interfaz en React/TypeScript, servidor MCP, control de gasto y Docker Compose.',
      ],
      stack: ['LangGraph', 'RAG híbrido', 'pgvector', 'FastAPI', 'Ragas', 'React', 'Docker'],
      shots: [
        'ArticulIA responde sobre días de vacaciones con tres citas cotejadas y el texto del artículo 76 abierto a un lado',
        'ArticulIA se abstiene de responder una duda de impuestos porque el corpus no tiene evidencia',
        'Portada de ArticulIA: ninguna respuesta sin su artículo',
      ],
    },
    {
      id: 'pos',
      name: 'POS Móvil',
      kind: 'Punto de venta Android para una paletería',
      role: 'Desarrollo completo · freelance',
      period: 'Abr 2026 — Ago 2026',
      problem:
        'Una paletería vende productos con tamaños, sabores y extras, y su dueño necesitaba saber qué se vendió y qué queda.',
      solution:
        'Una app Android que arma cada pedido, lo cobra, calcula el cambio y actualiza inventario y caja en tiempo real.',
      result: [
        { value: '500+', label: 'ventas registradas al día' },
        { value: 'En uso', label: 'vendida y funcionando en el negocio del cliente' },
      ],
      details: [
        'App en React Native pensada para una tableta en el mostrador, con botones grandes y temas claro y oscuro.',
        'Armador de helados con tamaño, recipiente, sabores y extras; el precio cambia con cada elección.',
        'Backend en Supabase (PostgreSQL) para ventas, inventario y caja en tiempo real, con visibilidad diaria para el dueño.',
      ],
      stack: ['React Native', 'Android', 'Supabase', 'PostgreSQL', 'Tiempo real'],
      shots: [
        'Punto de venta en tema oscuro: productos con existencias y carrito abierto',
        'Armador de helados con tamaño, recipiente, sabores y extras',
        'Pantalla de cobro con efectivo recibido y cambio calculado',
      ],
    },
    {
      id: 'busqueda-video',
      name: 'Búsqueda en video para Alerta Amber',
      kind: 'Encontrar personas en videovigilancia a partir de una descripción',
      role: 'Integración, evaluación y despliegue · tesis',
      period: 'Feb 2026 — En desarrollo',
      problem: 'Una Alerta Amber describe la ropa con palabras. Alguien tiene que compararla con horas de videovigilancia.',
      solution:
        'Un sistema que lee la alerta, detecta y sigue a cada persona del video y busca coincidencias en lenguaje natural.',
      result: [
        { value: '2', label: 'etapas: detectar y seguir, luego comparar' },
        { value: '3', label: 'personas en el equipo; coordino la integración' },
      ],
      details: [
        'Un OCR extrae la descripción de la ropa del documento de la alerta.',
        'YOLO26 detecta y sigue a cada persona, lo que acota lo que debe revisar el modelo de visión y lenguaje.',
        'FastVLM, de Apple, compara a cada persona con la descripción mediante consultas en lenguaje natural.',
      ],
      stack: ['YOLO26', 'FastVLM', 'OCR', 'Visión por computadora'],
    },
    {
      id: 'legislabot',
      name: 'LegislaBot',
      kind: 'Redacción asistida de proyectos de ley',
      role: 'Diseño e implementación · SCRUM',
      period: 'Ene 2025 — Jul 2025',
      problem: 'Formular un proyecto de ley toma de uno a tres meses de investigación, estructura y redacción.',
      solution:
        'Una aplicación web que investiga el tema, propone títulos y capítulos, y redacta la iniciativa sección por sección en el formato oficial.',
      result: [
        { value: '1–3 sem', label: 'de redacción, antes 1–3 meses (piloto con un usuario)' },
        { value: 'En línea', label: 'demo pública, sin crear cuenta' },
      ],
      details: [
        'Aplicación web completa con TypeScript, React y Node.js bajo SCRUM.',
        'PLN para estructurar y redactar iniciativas para legisladores estatales, con el texto a la vista mientras se escribe.',
        'Validación de formato y exportación a PDF o Word.',
      ],
      stack: ['TypeScript', 'React', 'Node.js', 'PLN', 'Vercel'],
      shots: [
        'LegislaBot muestra una iniciativa de ejemplo terminada, con índice y revisión de formato',
        'Inicio de LegislaBot: pregunta qué se quiere regular',
      ],
    },
  ],

  /** "Más en GitHub". `repo` se agrega desde content.shared.js. */
  moreProjects: [
    {
      id: 'comunidad-viva',
      name: 'Comunidad Viva',
      kind: 'La ciudadanía propone obras sobre un mapa',
      year: '2026',
      tag: 'Top 10 · Genius Arena',
      summary:
        'Coordiné al equipo que llegó a los 10 finalistas del Hackatón Genius Arena 2026. Gemini e IBM Watson simulan cómo se vería cada obra, con presupuesto estimado y prioridades vecinales.',
      stack: ['Gemini', 'IBM Watson', 'Google Maps Platform', 'React'],
    },
    {
      id: 'ecommerce',
      name: 'E-commerce con IA',
      kind: 'Asistente de compras y dropshipping automatizado',
      year: '2026',
      tag: 'En desarrollo',
      summary:
        'Chatbot de recomendación con la API de Grok (xAI), RAG y búsqueda semántica sobre un catálogo vectorial en PostgreSQL. Los pagos con Stripe y los pedidos con CJDropshipping están en integración.',
      stack: ['Grok (xAI)', 'RAG', 'PostgreSQL', 'Stripe'],
    },
    {
      id: 'gestor-escolar',
      name: 'Gestión escolar + asistente',
      kind: 'El mismo chatbot, en la nube y en un CPU',
      year: '2025',
      tag: 'LLM local',
      summary:
        'Sistema escolar con un asistente de normativa construido dos veces: con la API de un LLM externo (unos 7 s por respuesta) y con Phi de Microsoft cuantizado en CPU (alrededor de 1 min).',
      stack: ['React', 'Node.js', 'SQL', 'Phi cuantizado'],
    },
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
      when: 'Abr 2026 — Ago 2026',
      tag: 'Experiencia',
      title: 'Desarrollo móvil freelance',
      org: 'Punto de venta para una paletería',
      points: [
        'Desarrollé y vendí un punto de venta Android con React Native, en uso en el negocio del cliente, que registra más de 500 ventas al día.',
        'Integré un backend en Supabase para ventas, inventario y control de caja en tiempo real.',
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
    workAreas: 'Áreas de trabajo',
    sections: { projects: 'Proyectos', skills: 'Habilidades', journey: 'Trayectoria' },
    projects: {
      title: 'Trabajo seleccionado',
      intro: 'Cuatro proyectos, cada uno con su problema, lo que construí y lo que resultó.',
      keepScrolling: 'Sigue bajando',
      outroLead: '¿El siguiente es',
      outroAccent: 'el tuyo?',
      writeMe: 'Escríbeme',
      code: 'Código en GitHub',
      problem: 'Problema',
      solution: 'Solución',
      result: 'Resultado',
      details: 'Cómo funciona',
      stack: 'Stack',
      open: 'Ver caso completo',
      close: 'Cerrar',
      gallery: 'Pantallas',
      diagram: {
        alert: 'Alerta Amber',
        text: 'Descripción de ropa',
        video: 'Videovigilancia',
        people: 'Personas seguidas',
        matches: 'Coincidencias',
        alt: 'Diagrama: un OCR lee la descripción de la ropa en la Alerta Amber mientras YOLO26 detecta y sigue personas en el video. FastVLM compara ambas y devuelve coincidencias por revisar.',
      },
    },
    replay: {
      title: 'Míralo responder',
      badge: 'Ejecución grabada',
      intro: 'Dos ejecuciones reales, reproducidas aquí.',
      ask: 'Elige una pregunta',
      steps: ['Busca', 'Reordena', 'Verifica'],
      verified: 'Cotejado',
      citations: 'citas',
      abstained: 'Sin evidencia',
      article: 'Texto del artículo',
    },
    motion: { pause: 'Pausar movimiento', play: 'Reanudar movimiento' },
    sound: { on: 'Activar sonido', off: 'Silenciar sonido' },
    skipToContent: 'Saltar al contenido',
    openSource: {
      label: 'Más en GitHub',
      title: 'Laboratorio y código abierto',
      intro:
        'Visión por computadora, audio, optimización bioinspirada y herramientas: proyectos donde experimento y llevo los modelos más allá del aula.',
      srTitle: 'Más proyectos en GitHub',
      repository: 'Repositorio',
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
