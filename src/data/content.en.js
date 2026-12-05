/**
 * CONTENIDO EN INGLÉS (idioma por defecto)
 * -----------------------------------------------------------------------------
 * Debe tener EXACTAMENTE la misma forma que content.es.js (mismas claves,
 * mismos `id`, mismo orden). Si agregas algo aquí, agrégalo también allá.
 * Enlaces y URLs van en content.shared.js.
 */

export default {
  meta: {
    title: 'Daniel Rodríguez Carreón — Full-Stack AI Engineer',
    description:
      'Portfolio of Daniel Rodríguez Carreón, Full-Stack AI Engineer: complete AI solutions, from the model and the data to the backend and the interface. Projects, experience and contact.',
  },

  profile: {
    role: 'Full-Stack AI Engineer',
    focus: 'End-to-end AI solutions',
    location: 'Mexico City, Mexico',
  },

  nav: [
    { href: '#perfil', label: 'About' },
    { href: '#proyectos', label: 'Work' },
    { href: '#habilidades', label: 'Skills' },
    { href: '#trayectoria', label: 'Background' },
    { href: '#contacto', label: 'Contact' },
  ],

  hero: {
    eyebrow: 'Portfolio',
    status: 'Available for new projects',
    tagline:
      'I deliver complete AI solutions: from the model and the data to the backend and the interface, tested and ready for production.',
    cta: 'View work',
    ctaSecondary: 'Get in touch',
  },

  /** Words between *asterisks* are rendered in italics with the accent color. */
  about: {
    label: 'About',
    statement:
      "I'm a *Full-Stack AI Engineer*: I deliver *complete AI solutions*, from the model to the interface people use. Artificial Intelligence Engineering student at ESCOM IPN, with a focus on *language models*. My foundation is software —TypeScript, Python, React and Node.js— with projects deployed on Vercel, Hostinger and Azure. I care about building *practical solutions* and explaining technical decisions to non-technical people.",
    stats: [
      { value: 11, label: 'projects across production, research and open source' },
      { value: 3, label: 'deployment platforms: Vercel, Hostinger and Azure' },
      { value: 1, label: "mobile app in production for a client's business" },
      {
        text: 'months → weeks',
        label: 'potential time cut in drafting bills with LegislaBot',
      },
    ],
    facts: [
      { k: 'Based in', v: 'Mexico City' },
      { k: 'Languages', v: 'Spanish · English B2' },
      { k: 'Focus', v: 'Full-stack AI' },
      { k: 'Education', v: 'ESCOM IPN' },
    ],
  },

  bigMarquee: [
    'Artificial Intelligence',
    'Full-Stack',
    'LLMs',
    'RAG',
    'React',
    'Node.js',
    'Python',
    'TypeScript',
  ],

  projects: [
    {
      id: 'articulia',
      name: 'ArticulIA',
      kind: 'An agent that answers legal questions citing the exact article',
      role: 'Design, development and evaluation · personal project',
      period: 'Nov 2026 — In progress',
      highlight: '100% valid citations',
      bullets: [
        'LangGraph agent over six Mexican federal laws (5,089 articles): hybrid full-text and bge-m3 embedding search in PostgreSQL with pgvector, plus a reranker.',
        'A verifier rejects any unsupported answer: every citation is checked against the retrieved articles, and when there is no evidence the system abstains instead of making things up.',
        'Evaluated on a custom 60-question dataset: valid citations 1.00, correct abstention 1.00 and Ragas faithfulness 0.90. FastAPI with SSE streaming, an MCP server, spend controls and Docker deployment.',
      ],
      stack: ['LangGraph', 'Hybrid RAG', 'pgvector', 'FastAPI', 'Ragas', 'React', 'Docker'],
    },
    {
      id: 'ecommerce',
      name: 'AI-powered E-commerce',
      kind: 'AI recommendations and automated dropshipping',
      role: 'Full Stack Engineer · CID',
      period: 'Mar 2026 — Present',
      highlight: 'RAG over the catalog',
      bullets: [
        'E-commerce platform with Stripe payments and automated order fulfillment through the CJDropshipping API.',
        'Shopping recommendation chatbot built on the Grok (xAI) API, using RAG over a PostgreSQL vector database of the product catalog.',
        'Semantic search architecture that delivers personalized, real-time recommendations from user queries.',
      ],
      stack: ['Stripe', 'Grok (xAI)', 'RAG', 'PostgreSQL vector DB', 'CJDropshipping API'],
    },
    {
      id: 'pos',
      name: 'Mobile POS',
      kind: 'Android point of sale for an ice cream shop',
      role: 'End-to-end development · real client',
      period: 'Apr 2026 — Aug 2026',
      highlight: 'In production',
      bullets: [
        "Android point-of-sale app built with React Native, sold to and deployed in production for a client's business.",
        'Backend integrated with a Supabase database to manage inventory, sales and cash register control in real time.',
      ],
      stack: ['React Native', 'Android', 'Supabase', 'Real time'],
    },
    {
      id: 'comunidad-viva',
      name: 'Comunidad Viva',
      kind: 'Urban management and civic participation',
      role: 'Team lead · Genius Arena Hackathon 2026',
      period: 'Feb 2026 — Apr 2026',
      highlight: 'Genius Arena Hackathon',
      bullets: [
        'Led the development team to design a social-network-style platform for organizing citizens and prioritizing public infrastructure.',
        'Gemini and IBM Watson models to visually simulate the impact of public works, and Google Maps Platform to map proposals geographically.',
        'Decision system with automated budget estimation and democratic prioritization of neighborhood needs.',
      ],
      stack: ['Gemini', 'IBM Watson', 'Google Maps Platform', 'Technical leadership'],
    },
    {
      id: 'gestor-escolar',
      name: 'School Management + Assistant',
      kind: 'School management system powered by an academic regulations assistant',
      role: 'Full-stack and AI development',
      period: 'Aug 2025 — Dec 2025',
      highlight: 'Local LLM on CPU',
      bullets: [
        'School management system built with React, Node.js and an internal SQL database.',
        "Two versions of the regulations chatbot: one on an external LLM API and one running Microsoft's quantized Phi model locally on CPU.",
        'Logic to answer questions on academic rules and student situations: risk of failing, academic review, regular or irregular standing.',
      ],
      stack: ['React', 'Node.js', 'SQL', 'Quantized Phi', 'LLM API'],
    },
    {
      id: 'legislabot',
      name: 'LegislaBot',
      kind: 'Assistance for drafting legislative bills',
      role: 'Design and implementation · SCRUM',
      period: 'Jan 2025 — Jul 2025',
      highlight: 'Recognized by the Senate',
      bullets: [
        'Full web application built with TypeScript, React and Node.js following the SCRUM agile methodology.',
        'NLP techniques to automate the structuring and drafting of bills for state legislators.',
        'Showed the potential to cut drafting time from 1-3 months to 1-3 weeks, an achievement privately recognized by the Mexican Senate.',
      ],
      stack: ['TypeScript', 'React', 'Node.js', 'NLP', 'Vercel'],
    },
  ],

  moreProjects: [
    {
      id: 'clearstreets',
      name: 'ClearStreets',
      kind: 'Android app that detects potholes and litter on public roads',
      year: '2026',
      tag: 'Computer vision',
      summary:
        'Live detection with YOLO running on the phone (TFLite), geolocation, face and license plate anonymization, an offline queue and proximity-based incident grouping in PostGIS. Citizen mode with map, alerts and routes.',
      stack: ['React Native', 'Expo', 'TFLite', 'Supabase', 'PostGIS', 'Mapbox'],
    },
    {
      id: 'clonacion-voz',
      name: 'Explainable voice cloning',
      kind: 'XTTS-v2 taken apart stage by stage',
      year: '2026',
      tag: 'Audio · Deep learning',
      summary:
        'Walks through the six stages of a voice cloning system —spectrograms, Perceiver, autoregressive GPT-2, DVAE and HiFi-GAN— with visualizations of every step and a web app to record and process audio.',
      stack: ['Python', 'PyTorch', 'XTTS-v2', 'Flask'],
    },
    {
      id: 'semana-en-juego',
      name: 'La semana en juego',
      kind: 'Real-time classroom game',
      year: '2026',
      tag: 'Real-time web',
      summary:
        'App for 30-40 simultaneous participants on their phones: PIN and QR lobby, voting, timers, a projector view and an admin panel. The game rules live in a tested engine.',
      stack: ['Next.js 15', 'Supabase Realtime', 'Tailwind', 'Vercel'],
    },
    {
      id: 'dynamic-learning',
      name: 'Dynamic Learning',
      kind: 'Claude Code skill for technical interviews',
      year: '2026',
      tag: 'AI tooling',
      summary:
        'Turns a LeetCode problem into animated HTML slides: the diagram moves while the running line of code is highlighted. Includes a practice mode with progressive hints and video export.',
      stack: ['Claude Code', 'JavaScript', 'Animated HTML'],
    },
    {
      id: 'bha-pso',
      name: 'BHA-PSO',
      kind: 'Bio-inspired optimization of a welded beam',
      year: '2025',
      tag: 'Bio-inspired algorithms',
      summary:
        'Hybrid Black Hole + Particle Swarm Optimization algorithm with Stochastic Ranking constraint handling and ANOVA analysis for parameter tuning. Includes a teaching version of BHA in MATLAB with animation.',
      stack: ['Python', 'NumPy', 'MATLAB', 'ANOVA'],
    },
  ],

  skillGroups: [
    {
      title: 'Languages',
      items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'C', 'MATLAB', 'SQL', 'HTML', 'CSS'],
    },
    {
      title: 'AI & LLMs',
      items: [
        'LLM integration',
        'RAG',
        'Semantic search',
        'Vector databases',
        'NLP',
        'LangGraph agents',
        'Evaluation with Ragas',
        'Computer vision (YOLO)',
        'PyTorch',
        'Quantized models on CPU',
        'Predictive models',
        'Bio-inspired algorithms',
      ],
    },
    {
      title: 'Frontend & Mobile',
      items: ['React', 'Next.js', 'React Native', 'Expo', 'Vite', 'Tailwind CSS'],
    },
    {
      title: 'Backend & Data',
      items: ['Node.js', 'FastAPI', 'Flask', 'PostgreSQL', 'pgvector', 'PostGIS', 'Supabase', 'MySQL', 'SQLite', 'Docker', 'Stripe API'],
    },
    {
      title: 'Cloud & Deploy',
      items: ['Vercel', 'Hostinger', 'Azure', 'Google Cloud'],
    },
    {
      title: 'Tools',
      items: ['Git', 'GitHub', 'Claude Code', 'Linux', 'SCRUM'],
    },
  ],

  journey: [
    {
      when: 'Jul 2026 — Present',
      tag: 'Experience',
      title: 'Full Stack Engineer',
      org: 'CIDETEC · National Polytechnic Institute (IPN) · Social service',
      points: [
        'Building a collaborative data labeling management platform with Next.js, TypeScript and PostgreSQL (Supabase), deployed on Vercel and currently in usability testing.',
        'Gathering requirements from domain users, designing the UI/UX with mockups and keeping a living requirements document refined through iterative reviews.',
        'Presenting progress and design decisions to non-technical stakeholders.',
      ],
    },
    {
      when: 'Nov 2026',
      tag: 'Training',
      title: 'Cybersecurity Bootcamp',
      org: 'Deloitte Impact Makers 2026',
      points: [
        "Deloitte's Cyber practice areas: governance and strategy, privacy and data protection, cloud security, resilience, detection and response, and identity.",
        'Ransomware crisis simulation at a fictional financial firm: identification, containment, communication, legal compliance and recovery.',
        'The impact of AI on cybersecurity and the risks quantum computing poses to cryptography.',
      ],
    },
    {
      when: 'Feb 2023 — Present',
      tag: 'Education',
      title: 'B.Eng. in Artificial Intelligence',
      org: 'ESCOM · National Polytechnic Institute (IPN)',
      points: [
        'Coursework completed; expected graduation in July 2027. Focus on designing and building AI systems, from modeling to deployment.',
      ],
    },
    {
      when: 'Aug 2019 — Jul 2022',
      tag: 'Education',
      title: 'Technical Degree in Programming',
      org: 'CECyT 9 · National Polytechnic Institute (IPN)',
      points: [
        'Java programming, graphical user interfaces and web applications with Servlets.',
      ],
    },
    {
      when: 'Certification',
      tag: 'Cloud',
      title: 'Google Cloud Computing Foundations Certificate',
      org: 'Google Cloud',
      points: [],
    },
    {
      when: 'Certification',
      tag: 'Languages',
      title: 'English B2',
      org: 'TOEFL ITP',
      points: [],
    },
  ],

  contact: {
    label: 'Contact',
    title: "Let's talk",
    blurb:
      'Have a project, a role or an idea you want to bring to life with AI? Send me an email and I will get back to you as soon as I can.',
    mailSubject: 'Hello from your portfolio',
  },

  ui: {
    language: 'Language',
    menuOpen: 'Menu',
    menuClose: 'Close',
    goHome: 'Back to top',
    loading: 'Loading',
    portfolio: 'Portfolio',
    workAreas: 'Areas of work',
    sections: { projects: 'Work', skills: 'Skills', journey: 'Background' },
    projects: {
      title: 'Selected work',
      intro:
        'My most complete projects: product, backend, data and language model integration, end to end.',
      keepScrolling: 'Keep scrolling',
      outroLead: 'Is the next one',
      outroAccent: 'yours?',
      writeMe: 'Get in touch',
      code: 'Code on GitHub',
    },
    openSource: {
      label: 'More on GitHub',
      title: 'Lab and open source',
      intro:
        'Computer vision, audio, bio-inspired optimization and tooling: projects where I experiment and take models beyond the classroom.',
      srTitle: 'More projects on GitHub',
      repository: 'Repository',
      live: 'View live',
      all: 'See all my GitHub',
    },
    skills: {
      title: 'From model to production',
      intro:
        'The tools I build with: from the language and the model to the backend, the deployment and the interface people end up using.',
    },
    journey: {
      title: 'Experience and education',
      intro:
        'Hands-on engineering work, a polytechnic education in programming and artificial intelligence, and training in cybersecurity and cloud computing.',
    },
    contact: {
      writeMe: 'Send me an email',
      email: 'Email',
      location: 'Location',
      copy: 'Copy',
      copied: 'Copied',
      copyAria: 'Copy email to clipboard',
      formTitle: 'Send me a message',
      name: 'Name',
      namePh: 'Your name',
      yourEmail: 'Your email',
      emailPh: 'you@email.com',
      subject: 'Subject',
      subjectPh: 'What is it about?',
      message: 'Message',
      messagePh: 'Tell me about the project, the role or the idea…',
      send: 'Send email',
      sending: 'Sending…',
      noteDirect: 'Your message goes straight to my inbox.',
      noteMailto: 'Your email app will open with the message ready to send.',
      sent: 'Message sent. Thanks for reaching out, I will reply soon.',
      opened: 'I opened your email app. If nothing happened, write to me at',
      failed: "It couldn't be sent. Write to me directly at",
      errors: {
        name: 'Enter your name.',
        email: 'Enter a valid email.',
        subject: 'Add a subject.',
        message: 'Tell me a bit more (at least 10 characters).',
      },
    },
    cv: { download: 'Download CV', label: 'Résumé', value: 'PDF · English' },
    footer: { backToTop: 'Back to top', email: 'Email' },
  },
}
