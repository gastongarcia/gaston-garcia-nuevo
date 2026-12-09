export type Locale = 'en' | 'es';

export interface Project {
  id: string;
  title: string;
  url: string;
  domain: string;
  image: string;
  imageAlt: string;
  category: string;
  client: string;
  summary: string;
  highlights?: string[];
  featured?: boolean;
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  location?: string;
  description?: string;
}

export interface Pillar {
  title: string;
  body: string;
}

export interface SiteContent {
  lang: Locale;
  otherLang: Locale;
  otherLangPath: string;
  otherLangLabel: string;
  meta: {
    title: string;
    description: string;
  };
  nav: {
    commercial: string;
    nonprofit: string;
    about: string;
    experience: string;
    contact: string;
    skipToContent: string;
  };
  hero: {
    headline: string;
    lead: string;
  };
  pillars: Pillar[];
  commercial: {
    title: string;
    intro: string;
    visitLabel: string;
    projects: Project[];
  };
  nonprofit: {
    title: string;
    intro: string;
    proBonoTitle: string;
    proBonoBody: string;
    proBonoCta: string;
    visitLabel: string;
    projects: Project[];
  };
  about: {
    title: string;
    lead: string;
    portraitAlt: string;
    paragraphs: string[];
    capabilitiesTitle: string;
    capabilities: string[];
  };
  experience: {
    title: string;
    items: ExperienceItem[];
    education: {
      period: string;
      degree: string;
      school: string;
    };
  };
  contact: {
    title: string;
    lead: string;
    email: string;
    copyLabel: string;
    copiedLabel: string;
    linkedinLabel: string;
    githubLabel: string;
    availabilityNote: string;
  };
  footer: {
    location: string;
    rights: string;
  };
}

export const content: Record<Locale, SiteContent> = {
  en: {
    lang: 'en',
    otherLang: 'es',
    otherLangPath: '/es/',
    otherLangLabel: 'ES',
    meta: {
      title: 'Gastón García — Digital Consulting, Web & Applied AI',
      description:
        'Gastón García is a web developer and digital consultant in Costa Rica building websites, internal tools, and applied AI workflows since 2001.',
    },
    nav: {
      commercial: 'Commercial',
      nonprofit: 'Non-Profit',
      about: 'About',
      experience: 'Experience',
      contact: 'Contact',
      skipToContent: 'Skip to content',
    },
    hero: {
      headline: 'Web platforms and AI tools built for everyday work.',
      lead: 'I’ve been building for the web since 2001. Since 2020, I’ve been the regional digital consultant for Legrand in Central America, the Caribbean, and Ecuador, replacing slow spreadsheet and email routines with internal web apps, regional sites, and useful AI tools.',
    },
    pillars: [
      {
        title: 'Websites & Internal Apps',
        body: 'I design, build, and maintain regional corporate sites, campaign microsites, and internal apps that replace spreadsheets.',
      },
      {
        title: 'Applied AI for Marketing & Ops',
        body: 'I help marketing and operations teams use AI in their daily work. If a tool doesn’t save them time, it doesn’t stay.',
      },
      {
        title: 'Business, UX & Engineering',
        body: 'I take requirements straight from the people running the business, then build the software myself or bring in specialist developers when needed.',
      },
    ],
    commercial: {
      title: 'Commercial & Consulting Work',
      intro:
        'A selection of public sites and campaigns. Most of my work for Legrand never shows up here: internal web apps, AI workflows, and regional newsletters built to replace spreadsheets and email threads.',
      visitLabel: 'Visit live site',
      projects: [
        {
          id: 'legrand-cr',
          title: 'Legrand Central America, the Caribbean & Ecuador',
          url: 'https://legrand.cr/',
          domain: 'legrand.cr',
          image: '/images/projects/legrand-cr.jpg',
          imageAlt: 'Screenshot of the Legrand regional corporate website',
          category: 'Regional Corporate Website',
          client: 'Legrand',
          featured: true,
          summary:
            'Legrand’s corporate site for the region. I handle its development, speed, SEO, interactive product tools, AI assistant, and day-to-day technical consulting for the marketing team.',
          highlights: ['Product tools & SEO', 'AI assistant', 'Ongoing operations'],
        },
        {
          id: 'electricista-legrand',
          title: 'Concurso Electricista Legrand',
          url: 'https://electricistalegrand.com/',
          domain: 'electricistalegrand.com',
          image: '/images/projects/electricista-legrand.jpg',
          imageAlt: 'Screenshot of the Electricista Legrand regional contest website',
          category: 'Regional Campaign Platform',
          client: 'Legrand',
          summary:
            'Multi-country contest site where electricians across 8 countries shared installations they’d done with Legrand and Bticino products, with registration, public voting, and country leaderboards.',
          highlights: ['8 countries', '+1,500 electricians', '+100,000 votes'],
        },
        {
          id: 'livingnow-legrand',
          title: 'Living Now by Legrand',
          url: 'https://livingnow.legrand.cr/',
          domain: 'livingnow.legrand.cr',
          image: '/images/projects/livingnow-legrand.jpg',
          imageAlt: 'Screenshot of the Living Now product website',
          category: 'Product Website',
          client: 'Legrand',
          summary:
            'Product site for Living Now, Legrand’s line of smart switches and outlets, covering finishes, features, and technical catalogs.',
        },
        {
          id: 'adentro',
          title: 'ADENTRO — Workplace Wellbeing',
          url: 'https://adentro.org/',
          domain: 'adentro.org',
          image: '/images/projects/adentro.jpg',
          imageAlt: 'Screenshot of the ADENTRO corporate wellbeing website',
          category: 'Web Design & Development',
          client: 'ADENTRO',
          summary:
            'Website for a group of clinical psychologists in Costa Rica who run workplace wellbeing workshops, leadership programs, and burnout prevention for organizations.',
        },
        {
          id: 'artes-oficios',
          title: 'Artes & Oficios',
          url: 'https://artesoficios.com/',
          domain: 'artesoficios.com',
          image: '/images/projects/artes-oficios.jpg',
          imageAlt: 'Screenshot of the Artes & Oficios custom furniture website',
          category: 'Studio Website',
          client: 'Artes & Oficios',
          summary:
            'Website for a Costa Rican studio that designs high-end custom furniture and kitchens.',
        },
      ],
    },
    nonprofit: {
      title: 'Non-Profit & Educational Work',
      intro:
        'Alongside my commercial work, I build sites and open resources for non-profits, social initiatives, and community educators.',
      proBonoTitle: 'Working with a non-profit?',
      proBonoBody:
        'If your organization needs a website, technical advice, or help getting an idea online, I’ll usually do it for free.',
      proBonoCta: 'Write to me about your project',
      visitLabel: 'Visit live site',
      projects: [
        {
          id: 'ia-biblia',
          title: 'Fe + Datos: Explorando la Biblia con IA',
          url: 'https://ia-biblia.vercel.app/',
          domain: 'ia-biblia.vercel.app',
          image: '/images/projects/ia-biblia.jpg',
          imageAlt: 'Screenshot of the Fe + Datos interactive AI and Bible study web guide',
          category: 'AI Literacy · Open Resource',
          client: 'Viña Costa Rica',
          summary:
            'A free 14-chapter interactive guide for Viña Costa Rica on using AI with good judgment to read and study the Bible.',
        },
        {
          id: 'amate',
          title: 'AMATE® for Women',
          url: 'https://amate-framework.com/',
          domain: 'amate-framework.com',
          image: '/images/projects/amate.jpg',
          imageAlt: 'Screenshot of the AMATE Framework website',
          category: 'Program Website',
          client: 'AMATE® · Vanessa Valenzuela',
          summary:
            'Website for AMATE®, a 7-week program for women combining biblical grounding, neuroscience, and trauma-aware practices.',
        },
        {
          id: 'vane-valenzuela',
          title: 'Vanessa Valenzuela',
          url: 'https://vanevalenzuela.com/',
          domain: 'vanevalenzuela.com',
          image: '/images/projects/vane-valenzuela.jpg',
          imageAlt: 'Screenshot of Vanessa Valenzuela personal and nonprofit leadership website',
          category: 'Personal & Speaking Site',
          client: 'Transforma International Foundation',
          summary:
            'Personal site and speaking portfolio for Vanessa Valenzuela, educator and founder of Transforma International Foundation.',
        },
        {
          id: 'suena-en-colores',
          title: 'Sueña en Colores',
          url: 'https://asccr.org/',
          domain: 'asccr.org',
          image: '/images/projects/suena-en-colores.jpg',
          imageAlt: 'Screenshot of the Sueña en Colores NGO website',
          category: 'Bilingual NGO Website',
          client: 'Asociación Sueña en Colores',
          summary:
            'Bilingual site for a Costa Rican non-profit offering psychosocial support, mindfulness, and art therapy to children and adults in vulnerable communities.',
        },
      ],
    },
    about: {
      title: 'About',
      lead: 'I studied fine arts at the Universidad de Costa Rica and have been building for the web since 2001.',
      portraitAlt: 'Portrait of Gastón García',
      paragraphs: [
        'Along the way I added UX and interface design, front-end development, SEO, email marketing, servers, and automation.',
        'I work directly with marketing managers and business owners. They tell me what’s slowing them down, and I turn that into working tools. Some projects I build myself; for larger ones I bring in specialists and coordinate the work.',
        'AI lets me analyze, prototype, and ship faster than I used to, but the job hasn’t changed: figure out what the business needs and build something that works.',
        'I also teach and speak on web technology, responsible AI use, and what creative thinking brings to digital products.',
      ],
      capabilitiesTitle: 'Areas of work',
      capabilities: [
        'Digital strategy & technical consulting',
        'Website design, development & maintenance',
        'Internal AI tools & workflow automation',
        'Custom web apps & campaign microsites',
        'UX & interface design',
        'SEO & site performance',
        'Email marketing & newsletters',
        'Vendor selection & technical coordination',
        'Teaching & speaking on web tech and AI',
      ],
    },
    experience: {
      title: 'Experience & Education',
      items: [
        {
          period: '2020 — Present',
          role: 'Digital Technology Consultant',
          organization: 'Self-employed · Contract (Legrand Central America, the Caribbean & Ecuador)',
          location: 'Remote',
          description:
            'Digital technology consultant for Legrand’s regional marketing team. I look after the regional corporate site, SEO, internal AI tools, custom web apps, campaign microsites, email marketing, and external developer coordination.',
        },
        {
          period: '2010',
          role: 'Co-founder, Tech Director',
          organization: 'NOISE Central America',
          description:
            'Co-founded the digital marketing agency NOISE Central America and served as Tech Director, making sure marketing strategy and creative work held up online.',
        },
        {
          period: '2011 — Present',
          role: 'Front-End Developer & Solutions Architect',
          organization: 'BigWebNoise',
        },
        {
          period: '2018 — Present',
          role: 'Digital Consultant, Web Developer & Speaker',
          organization: 'Gastón García',
          location: 'Costa Rica',
          description:
            'Independent consulting, web development, and talks on web technology and digital product design.',
        },
        {
          period: '2006 — 2010',
          role: 'Partner',
          organization: 'Arte y Lógica',
        },
        {
          period: '2001 — 2005',
          role: 'Web Designer',
          organization: 'BetonSports PLC',
          description:
            'Designed and coded websites, landing pages, HTML emails, and interactive campaigns while leading a small web team.',
        },
      ],
      education: {
        period: '1994 — 2001',
        degree: 'Bachelor of Arts, Fine / Studio Arts',
        school: 'Universidad de Costa Rica (UCR)',
      },
    },
    contact: {
      title: 'Get in touch.',
      lead: 'If you run an AI developer program, need a digital consultant for your team, or lead a non-profit that could use free web help, send me a note.',
      email: 'gaston@gaston-garcia.com',
      copyLabel: 'Copy email',
      copiedLabel: 'Copied',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      availabilityNote: 'Working remotely across the Americas.',
    },
    footer: {
      location: 'San José, Costa Rica',
      rights: 'Gastón García',
    },
  },

  es: {
    lang: 'es',
    otherLang: 'en',
    otherLangPath: '/',
    otherLangLabel: 'EN',
    meta: {
      title: 'Gastón García — Consultor Digital, Desarrollo Web e IA Aplicada',
      description:
        'Gastón García es desarrollador web y consultor digital en Costa Rica, creando sitios web, herramientas internas y flujos con IA desde 2001.',
    },
    nav: {
      commercial: 'Comercial',
      nonprofit: 'Sin fines de lucro',
      about: 'Perfil',
      experience: 'Trayectoria',
      contact: 'Contacto',
      skipToContent: 'Ir al contenido',
    },
    hero: {
      headline: 'Plataformas web y herramientas de IA para el trabajo diario.',
      lead: 'Llevo desde 2001 construyendo para la web. Desde 2020 soy el consultor digital de Legrand para Centroamérica, el Caribe y Ecuador, donde reemplazo procesos lentos de Excel y correo por aplicaciones web internas, sitios regionales y herramientas útiles de IA.',
    },
    pillars: [
      {
        title: 'Sitios Web y Apps Internas',
        body: 'Diseño, construyo y mantengo plataformas corporativas regionales, micrositios de campaña y aplicaciones internas que reemplazan hojas de cálculo.',
      },
      {
        title: 'IA Aplicada a Mercadeo y Operación',
        body: 'Ayudo a equipos de mercadeo y operación a usar IA en su trabajo diario. Si una herramienta no ahorra tiempo, no se queda.',
      },
      {
        title: 'Negocio, UX y Desarrollo',
        body: 'Tomo los requerimientos directo de quienes dirigen el negocio, y luego programo la solución o coordino especialistas cuando hace falta.',
      },
    ],
    commercial: {
      title: 'Trabajo Comercial y Consultoría',
      intro:
        'Una selección de sitios públicos y campañas. La mayor parte de mi trabajo para Legrand nunca se ve aquí: aplicaciones internas, flujos con IA y boletines regionales pensados para dejar atrás el Excel y las cadenas de correo.',
      visitLabel: 'Visitar sitio',
      projects: [
        {
          id: 'legrand-cr',
          title: 'Legrand Centroamérica, el Caribe y Ecuador',
          url: 'https://legrand.cr/',
          domain: 'legrand.cr',
          image: '/images/projects/legrand-cr.jpg',
          imageAlt: 'Captura del sitio web corporativo regional de Legrand',
          category: 'Sitio Corporativo Regional',
          client: 'Legrand',
          featured: true,
          summary:
            'El sitio corporativo de Legrand para la región. Me encargo de su desarrollo, velocidad, SEO, herramientas interactivas de producto, asistente de IA y soporte técnico diario para el equipo de mercadeo.',
          highlights: ['Herramientas y SEO', 'Asistente de IA', 'Operación continua'],
        },
        {
          id: 'electricista-legrand',
          title: 'Concurso Electricista Legrand',
          url: 'https://electricistalegrand.com/',
          domain: 'electricistalegrand.com',
          image: '/images/projects/electricista-legrand.jpg',
          imageAlt: 'Captura del sitio web del Concurso Electricista Legrand',
          category: 'Plataforma de Campaña Regional',
          client: 'Legrand',
          summary:
            'Concurso regional donde electricistas de 8 países compartieron sus instalaciones con productos Legrand y Bticino, con registro en línea, votación abierta y tabla de posiciones por país.',
          highlights: ['8 países', '+1,500 electricistas', '+100,000 votos'],
        },
        {
          id: 'livingnow-legrand',
          title: 'Living Now de Legrand',
          url: 'https://livingnow.legrand.cr/',
          domain: 'livingnow.legrand.cr',
          image: '/images/projects/livingnow-legrand.jpg',
          imageAlt: 'Captura del sitio de producto de Living Now',
          category: 'Sitio de Producto',
          client: 'Legrand',
          summary:
            'Sitio de producto para Living Now, la línea de interruptores y tomacorrientes inteligentes de Legrand, con sus acabados, funciones y catálogos técnicos.',
        },
        {
          id: 'adentro',
          title: 'ADENTRO — Bienestar Laboral',
          url: 'https://adentro.org/',
          domain: 'adentro.org',
          image: '/images/projects/adentro.jpg',
          imageAlt: 'Captura del sitio web de bienestar laboral ADENTRO',
          category: 'Diseño y Desarrollo Web',
          client: 'ADENTRO',
          summary:
            'Sitio web para un equipo de psicólogas en Costa Rica que ofrece talleres de bienestar laboral, programas para líderes y prevención del burnout en organizaciones.',
        },
        {
          id: 'artes-oficios',
          title: 'Artes & Oficios',
          url: 'https://artesoficios.com/',
          domain: 'artesoficios.com',
          image: '/images/projects/artes-oficios.jpg',
          imageAlt: 'Captura del sitio web de muebles a la medida Artes & Oficios',
          category: 'Sitio de Estudio',
          client: 'Artes & Oficios',
          summary:
            'Sitio web para un estudio costarricense que diseña muebles y cocinas de alta gama a la medida.',
        },
      ],
    },
    nonprofit: {
      title: 'Trabajo Sin Fines de Lucro y Educativo',
      intro:
        'Además de mi trabajo comercial, dedico tiempo a organizaciones sin fines de lucro, iniciativas sociales y recursos educativos abiertos.',
      proBonoTitle: '¿Trabajas en una organización sin fines de lucro?',
      proBonoBody:
        'Si tu organización necesita un sitio web, consejo técnico o ayuda para poner una idea en línea, por lo general lo hago sin costo.',
      proBonoCta: 'Escríbeme sobre tu proyecto',
      visitLabel: 'Visitar sitio',
      projects: [
        {
          id: 'ia-biblia',
          title: 'Fe + Datos: Explorando la Biblia con IA',
          url: 'https://ia-biblia.vercel.app/',
          domain: 'ia-biblia.vercel.app',
          image: '/images/projects/ia-biblia.jpg',
          imageAlt: 'Captura de la guía interactiva Fe + Datos sobre IA y estudio bíblico',
          category: 'Alfabetización en IA · Recurso Abierto',
          client: 'Viña Costa Rica',
          summary:
            'Guía web interactiva y gratuita de 14 capítulos para Viña Costa Rica sobre cómo usar la IA con buen criterio al leer y estudiar la Biblia.',
        },
        {
          id: 'amate',
          title: 'AMATE® for Women',
          url: 'https://amate-framework.com/',
          domain: 'amate-framework.com',
          image: '/images/projects/amate.jpg',
          imageAlt: 'Captura del sitio web del programa AMATE',
          category: 'Sitio Web de Programa',
          client: 'AMATE® · Vanessa Valenzuela',
          summary:
            'Sitio web para AMATE®, un programa de 7 semanas para mujeres que combina bases bíblicas, neurociencia y acompañamiento informado en trauma.',
        },
        {
          id: 'vane-valenzuela',
          title: 'Vanessa Valenzuela',
          url: 'https://vanevalenzuela.com/',
          domain: 'vanevalenzuela.com',
          image: '/images/projects/vane-valenzuela.jpg',
          imageAlt: 'Captura del sitio web de Vanessa Valenzuela',
          category: 'Sitio Personal y Conferencias',
          client: 'Transforma International Foundation',
          summary:
            'Sitio personal y portafolio de conferencias de Vanessa Valenzuela, educadora y fundadora de Transforma International Foundation.',
        },
        {
          id: 'suena-en-colores',
          title: 'Sueña en Colores',
          url: 'https://asccr.org/',
          domain: 'asccr.org',
          image: '/images/projects/suena-en-colores.jpg',
          imageAlt: 'Captura del sitio web de la ONG Sueña en Colores',
          category: 'Sitio Web Bilingüe para ONG',
          client: 'Asociación Sueña en Colores',
          summary:
            'Sitio bilingüe para una ONG costarricense que ofrece apoyo psicosocial, mindfulness y arteterapia a niños y adultos en comunidades vulnerables.',
        },
      ],
    },
    about: {
      title: 'Perfil',
      lead: 'Estudié Artes Plásticas en la Universidad de Costa Rica y construyo para la web desde 2001.',
      portraitAlt: 'Retrato de Gastón García',
      paragraphs: [
        'En el camino sumé UX y diseño de interfaces, desarrollo front-end, SEO, email marketing, servidores y automatización.',
        'Trabajo directo con gerencias de mercadeo y dueños de negocio. Me cuentan qué los está frenando y lo convierto en herramientas que funcionan. Algunos proyectos los programo yo mismo; para los más grandes sumo especialistas y coordino el trabajo.',
        'La IA me permite analizar, prototipar y publicar más rápido que antes, pero el trabajo sigue siendo el mismo: entender qué necesita el negocio y hacerlo funcionar.',
        'También doy clases y charlas sobre tecnología web, uso responsable de la IA y lo que el pensamiento creativo aporta a los productos digitales.',
      ],
      capabilitiesTitle: 'Áreas de trabajo',
      capabilities: [
        'Estrategia digital y consultoría técnica',
        'Diseño, desarrollo y mantenimiento web',
        'Herramientas internas con IA y automatización',
        'Aplicaciones a la medida y micrositios de campaña',
        'Experiencia de usuario (UX) y diseño de interfaces',
        'SEO y rendimiento web',
        'Email marketing y boletines',
        'Evaluación técnica y coordinación de proveedores',
        'Docencia y charlas sobre web e IA',
      ],
    },
    experience: {
      title: 'Experiencia y Formación',
      items: [
        {
          period: '2020 — Presente',
          role: 'Consultor de Tecnología Digital',
          organization: 'Independiente · Contrato (Legrand Centroamérica, el Caribe y Ecuador)',
          location: 'Remoto',
          description:
            'Consultor de tecnología digital para el equipo regional de mercadeo de Legrand. A cargo del sitio corporativo regional, SEO, herramientas internas con IA, aplicaciones a la medida, micrositios de campaña, email marketing y coordinación de desarrolladores externos.',
        },
        {
          period: '2010',
          role: 'Cofundador, Director de Tecnología',
          organization: 'NOISE Central America',
          description:
            'Cofundé la agencia de mercadeo digital NOISE Central America y fui su Director de Tecnología, asegurando que la estrategia de mercadeo y la creatividad funcionaran bien en la web.',
        },
        {
          period: '2011 — Presente',
          role: 'Desarrollador Front-End y Arquitecto de Soluciones',
          organization: 'BigWebNoise',
        },
        {
          period: '2018 — Presente',
          role: 'Consultor Digital, Desarrollador Web y Conferencista',
          organization: 'Gastón García',
          location: 'Costa Rica',
          description:
            'Consultoría independiente, desarrollo web y charlas sobre tecnología web y diseño de productos digitales.',
        },
        {
          period: '2006 — 2010',
          role: 'Socio',
          organization: 'Arte y Lógica',
        },
        {
          period: '2001 — 2005',
          role: 'Diseñador Web',
          organization: 'BetonSports PLC',
          description:
            'Diseño y programación de sitios web, páginas promocionales, correos HTML y campañas interactivas, liderando un equipo pequeño.',
        },
      ],
      education: {
        period: '1994 — 2001',
        degree: 'Bachillerato en Artes Plásticas',
        school: 'Universidad de Costa Rica (UCR)',
      },
    },
    contact: {
      title: 'Hablemos.',
      lead: 'Si diriges un programa para desarrolladores de IA, buscas un consultor digital para tu equipo o lideras una organización sin fines de lucro que necesita ayuda web gratuita, escríbeme.',
      email: 'gaston@gaston-garcia.com',
      copyLabel: 'Copiar correo',
      copiedLabel: 'Copiado',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      availabilityNote: 'Trabajo remoto para toda América.',
    },
    footer: {
      location: 'San José, Costa Rica',
      rights: 'Gastón García',
    },
  },
};
