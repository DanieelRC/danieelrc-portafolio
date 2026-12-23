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
      'Portfolio of Daniel Rodríguez Carreón, Full-Stack AI Engineer in Mexico City, available full-time. LLM applications that cite their sources: RAG, agents, React and Python.',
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
    status: 'Available full-time',
    tagline:
      'I build LLM applications that cite their sources and hold up in production: a legal RAG agent with 100% valid citations on a 60-question eval, and a point of sale recording 500+ sales a day.',
    cta: 'View work',
    ctaSecondary: 'Get in touch',
    /** Shown over the Hero canvas; both come from real ArticulIA runs. */
    queries: [
      { q: 'How many vacation days do I get?', a: 'LFT 76' },
      { q: 'How much income tax is withheld?', a: null },
    ],
    noEvidence: 'No evidence',
  },

  /** Words between *asterisks* are rendered in italics with the accent color. */
  about: {
    label: 'About',
    photoAlt: 'Portrait of Daniel Rodríguez Carreón',
    statement:
      "I'm a *Full-Stack AI Engineer*: I take language models from a prototype to *tools people use every day*. I finished my coursework in Artificial Intelligence Engineering at ESCOM IPN, and I build with TypeScript, Python, React and Node.js. I care about *answers you can verify*, and about explaining technical decisions to non-technical people.",
    /** `value` counts up from 0; `prefix`, `suffix` and `decimals` are optional. */
    stats: [
      { value: 500, suffix: '+', label: "sales a day recorded by my point of sale at a client's business" },
      { value: 2.5, decimals: 1, suffix: '×', label: 'faster search in ArticulIA: from 12.2 s to 4.9 s' },
      { value: 100, suffix: '+', label: 'automated tests running in CI on ArticulIA' },
      { value: 10, prefix: 'Top ', label: 'finalist at the Genius Arena 2026 Hackathon, leading the team' },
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

  /**
   * FEATURED WORK. Links and images live in content.shared.js.
   *  problem / solution / result -> on the card and in the case study
   *  details                     -> only in the case study
   *  shots                       -> alt text, one per image in `media`
   */
  projects: [
    {
      id: 'articulia',
      name: 'ArticulIA',
      kind: 'A legal agent that cites the exact article',
      role: 'Design, development and evaluation · personal project',
      period: 'Nov 2026 — In progress',
      problem:
        'General-purpose chatbots answer legal questions with confidence, and sometimes cite articles that do not exist.',
      solution:
        'An agent that searches six Mexican federal laws and blocks any answer that is not backed by a retrieved article. With no evidence, it says so.',
      result: [
        { value: '100%', label: 'valid citations on a 60-question eval' },
        { value: '2.5×', label: 'faster search: 12.2 s to 4.9 s' },
        { value: '100+', label: 'automated tests in CI' },
      ],
      details: [
        'LangGraph agent over 5,089 articles: hybrid full-text and bge-m3 embedding search in PostgreSQL with pgvector, plus a two-model cascade reranker.',
        'A verifier node checks every citation against the retrieved articles before the answer is delivered.',
        'Evaluated on a custom 60-question dataset: valid citations 1.00, correct abstention 1.00 and Ragas faithfulness 0.90.',
        'FastAPI with SSE streaming, React/TypeScript frontend, MCP server, spend controls and Docker Compose.',
      ],
      stack: ['LangGraph', 'Hybrid RAG', 'pgvector', 'FastAPI', 'Ragas', 'React', 'Docker'],
      shots: [
        'ArticulIA answering a question about vacation days, with three verified citations and the text of article 76 open beside it',
        'ArticulIA declining to answer a tax question because the corpus holds no evidence',
        'ArticulIA landing page: no answer without its article',
      ],
    },
    {
      id: 'pos',
      name: 'Mobile POS',
      kind: 'Android point of sale for an ice cream shop',
      role: 'End-to-end development · freelance',
      period: 'Apr 2026 — Aug 2026',
      problem:
        'An ice cream shop sells products with sizes, flavors and toppings, and the owner needed to know what was sold and what was left.',
      solution:
        'An Android app that builds each order, charges it, calculates the change and updates inventory and cash in real time.',
      result: [
        { value: '500+', label: 'sales recorded per day' },
        { value: 'Live', label: "sold to and running at the client's business" },
      ],
      details: [
        'React Native app designed for a tablet at the counter, with large touch targets and light and dark themes.',
        'Ice cream builder with size, container, flavors and extras; the price updates with each choice.',
        'Supabase (PostgreSQL) backend for sales, inventory and cash control in real time, giving the owner daily visibility.',
      ],
      stack: ['React Native', 'Android', 'Supabase', 'PostgreSQL', 'Real time'],
      shots: [
        'Point of sale in dark theme: product grid with stock and an open cart',
        'Ice cream builder with size, container, flavors and extras',
        'Payment screen with cash received and change calculated',
      ],
    },
    {
      id: 'busqueda-video',
      name: 'Amber Alert video search',
      kind: 'Finding people in surveillance video from a written description',
      role: 'Integration, evaluation and deployment lead · thesis',
      period: 'Feb 2026 — In progress',
      problem: 'An Amber Alert describes clothing in words. Someone has to compare that with hours of surveillance video.',
      solution:
        'A system that reads the alert, detects and tracks every person in the video, and searches for matches in natural language.',
      result: [
        { value: '2', label: 'stages: detect and track, then match' },
        { value: '3', label: 'people on the team; I lead integration' },
      ],
      details: [
        'OCR extracts the clothing description from the alert document.',
        'YOLO26 detects and tracks each person, which narrows down what the vision-language model has to review.',
        "Apple's FastVLM compares each person with the description through natural language queries.",
      ],
      stack: ['YOLO26', 'FastVLM', 'OCR', 'Computer vision'],
    },
    {
      id: 'legislabot',
      name: 'LegislaBot',
      kind: 'Assisted drafting of legislative bills',
      role: 'Design and implementation · SCRUM',
      period: 'Jan 2025 — Jul 2025',
      problem: 'Drafting a bill takes one to three months of research, structure and writing.',
      solution:
        'A web app that researches the topic, proposes titles and chapters, and drafts the bill section by section in the official format.',
      result: [
        { value: '1–3 wk', label: 'to draft, down from 1–3 months (single-user pilot)' },
        { value: 'Live', label: 'public demo, no account needed' },
      ],
      details: [
        'Full web application built with TypeScript, React and Node.js following SCRUM.',
        'NLP to structure and draft bills for state legislators, with the text streamed as it is written.',
        'Format validation and export to PDF or Word.',
      ],
      stack: ['TypeScript', 'React', 'Node.js', 'NLP', 'Vercel'],
      shots: [
        'LegislaBot showing a finished sample bill with its table of contents and format checks',
        'LegislaBot home page asking what the visitor wants to regulate',
      ],
    },
  ],

  moreProjects: [
    {
      id: 'comunidad-viva',
      name: 'Comunidad Viva',
      kind: 'Citizens propose public works on a map',
      year: '2026',
      tag: 'Top 10 · Genius Arena',
      summary:
        'Led the team that reached the 10 finalists of the Genius Arena 2026 Hackathon. Gemini and IBM Watson simulate how each public work would look, with budget estimates and neighborhood priorities.',
      stack: ['Gemini', 'IBM Watson', 'Google Maps Platform', 'React'],
    },
    {
      id: 'ecommerce',
      name: 'AI-powered e-commerce',
      kind: 'Shopping assistant and automated dropshipping',
      year: '2026',
      tag: 'In development',
      summary:
        'Recommendation chatbot on the Grok (xAI) API with RAG and semantic search over a vector catalog in PostgreSQL. Stripe payments and CJDropshipping order fulfillment are being integrated.',
      stack: ['Grok (xAI)', 'RAG', 'PostgreSQL', 'Stripe'],
    },
    {
      id: 'gestor-escolar',
      name: 'School management + assistant',
      kind: 'The same chatbot, in the cloud and on a CPU',
      year: '2025',
      tag: 'Local LLM',
      summary:
        "School system with an academic regulations assistant built twice: on an external LLM API (about 7 s per answer) and on Microsoft's quantized Phi running locally on CPU (about 1 min).",
      stack: ['React', 'Node.js', 'SQL', 'Quantized Phi'],
    },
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
      when: 'Apr 2026 — Aug 2026',
      tag: 'Experience',
      title: 'Freelance Mobile Developer',
      org: 'Point of sale for an ice cream shop',
      points: [
        "Developed and sold an Android point of sale with React Native, running at the client's business and recording over 500 sales a day.",
        'Integrated a Supabase backend for sales, inventory and cash control in real time.',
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
    workAreas: 'Areas of work',
    sections: { projects: 'Work', skills: 'Skills', journey: 'Background' },
    projects: {
      title: 'Selected work',
      intro: 'Four projects, each with the problem, what I built and what came out of it.',
      keepScrolling: 'Keep scrolling',
      outroLead: 'Is the next one',
      outroAccent: 'yours?',
      writeMe: 'Get in touch',
      code: 'Code on GitHub',
      problem: 'Problem',
      solution: 'Solution',
      result: 'Result',
      details: 'How it works',
      stack: 'Stack',
      open: 'Read case study',
      close: 'Close',
      gallery: 'Screens',
      diagram: {
        alert: 'Amber Alert',
        text: 'Clothing description',
        video: 'Surveillance video',
        people: 'People tracked',
        matches: 'Matches to review',
        alt: 'Diagram: OCR reads the clothing description from the Amber Alert while YOLO26 detects and tracks people in the video. FastVLM compares both and returns matches to review.',
      },
    },
    replay: {
      title: 'Watch it answer',
      badge: 'Recorded run',
      intro: 'Two real runs, replayed. Answers are in Spanish because the corpus is Mexican law.',
      ask: 'Pick a question',
      steps: ['Search', 'Rerank', 'Verify'],
      verified: 'Verified',
      citations: 'citations',
      abstained: 'No evidence',
      article: 'Article text',
    },
    motion: { pause: 'Pause motion', play: 'Resume motion' },
    sound: { on: 'Turn sound on', off: 'Turn sound off' },
    skipToContent: 'Skip to content',
    openSource: {
      label: 'More on GitHub',
      title: 'Lab and open source',
      intro:
        'Computer vision, audio, bio-inspired optimization and tooling: projects where I experiment and take models beyond the classroom.',
      srTitle: 'More projects on GitHub',
      repository: 'Repository',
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
