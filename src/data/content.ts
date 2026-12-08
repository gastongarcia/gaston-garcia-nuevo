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
  index: string;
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
    eyebrow: string;
    headlineBefore: string;
    headlineEmphasis: string;
    headlineAfter: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    portraitAlt: string;
    portraitCaption: string;
  };
  pillars: Pillar[];
  commercial: {
    index: string;
    title: string;
    intro: string;
    internalTitle: string;
    internalLabel: string;
    internalBody: string;
    visitLabel: string;
    projects: Project[];
  };
  nonprofit: {
    index: string;
    title: string;
    intro: string;
    proBonoTitle: string;
    proBonoBody: string;
    proBonoCta: string;
    visitLabel: string;
    projects: Project[];
  };
  about: {
    index: string;
    title: string;
    lead: string;
    paragraphs: string[];
    capabilitiesTitle: string;
    capabilities: string[];
  };
  experience: {
    index: string;
    title: string;
    items: ExperienceItem[];
    educationLabel: string;
    education: {
      period: string;
      degree: string;
      school: string;
    };
  };
  contact: {
    index: string;
    title: string;
    lead: string;
    email: string;
    copyLabel: string;
    copiedLabel: string;
    openMailLabel: string;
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
      title: 'Gastón García — Digital Solutions Consultant, Web & Applied AI',
      description:
        'Portfolio of Gastón García, Costa Rica-based digital solutions consultant and web developer with 24+ years of experience building web platforms, internal business apps, and practical AI tools.',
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
      eyebrow: 'Costa Rica · Web Platforms, Applied AI & Digital Strategy',
      headlineBefore: 'Building practical web platforms and ',
      headlineEmphasis: 'AI tools',
      headlineAfter: ' for real teams.',
      lead: 'For more than 24 years I have worked at the intersection of business, marketing, and technology. Since 2020, I serve as the sole regional digital technology consultant for Legrand across Central America, the Caribbean, and Ecuador — replacing slow spreadsheet and email workflows with fast internal web apps, regional platforms, and down-to-earth AI solutions.',
      primaryCta: 'Explore selected work',
      secondaryCta: 'Get in touch',
      portraitAlt: 'Portrait of Gastón García',
      portraitCaption: 'San José, Costa Rica',
    },
    pillars: [
      {
        index: '01',
        title: 'Production Web & Internal Apps',
        body: 'Designing, building, and operating regional corporate platforms, promotional microsites, and custom internal web applications that simplify everyday work.',
      },
      {
        index: '02',
        title: 'Applied AI for Commercial Teams',
        body: 'Bringing AI tools into real multinational marketing and business workflows — focused on practical productivity and measurable utility rather than hype demos.',
      },
      {
        index: '03',
        title: 'Business, UX & Technical Bridge',
        body: 'Translating business requirements directly with leadership: building hands-on when it makes sense, and assembling and coordinating specialist developers when needed.',
      },
    ],
    commercial: {
      index: '01 — Commercial Practice',
      title: 'Commercial & Consulting Work',
      intro:
        'Selected web platforms, regional campaigns, and brand sites built as a digital consultant and web developer.',
      internalLabel: 'Confidential · Internal Enterprise Work',
      internalTitle: 'Internal Web Apps & AI Workflow Modernization',
      internalBody:
        'Beyond public-facing websites, much of my ongoing work with Legrand happens behind the scenes: replacing manual processes that relied on spreadsheets and email threads with fast internal web applications, AI-powered productivity tools, and organized newsletter and communication workflows tailored to regional teams.',
      visitLabel: 'Visit live site',
      projects: [
        {
          id: 'legrand-cr',
          title: 'Legrand Central America, Caribbean & Ecuador',
          url: 'https://legrand.cr/',
          domain: 'legrand.cr',
          image: '/images/projects/legrand-cr.jpg',
          imageAlt: 'Screenshot of the Legrand regional corporate website',
          category: 'Regional Corporate Platform · Ongoing Operations',
          client: 'Legrand',
          featured: true,
          summary:
            'Regional corporate website serving Central America, Ecuador, and the Caribbean. I own its ongoing development, performance, SEO, interactive product tools, AI assistant integration, and technical consulting for the regional marketing team.',
          highlights: [
            'Regional hub for Central America, Ecuador & Caribbean',
            'Interactive product tools, technical catalogs & SEO',
            'AI assistant & ongoing platform reliability',
          ],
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
            'Multi-country contest platform where electricians across 8 countries showcased their installations using Legrand and Bticino products, complete with registration, public voting, and country leaderboards.',
          highlights: ['8 countries', '+1,500 electricians', '+100,000 votes'],
        },
        {
          id: 'livingnow-legrand',
          title: 'Living Now by Legrand',
          url: 'https://livingnow.legrand.cr/',
          domain: 'livingnow.legrand.cr',
          image: '/images/projects/livingnow-legrand.jpg',
          imageAlt: 'Screenshot of the Living Now product showcase website',
          category: 'Product Showcase Microsite',
          client: 'Legrand',
          summary:
            'Dedicated product showcase site presenting the Living Now smart electrical line, design finishes, and technical catalogs for the regional market.',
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
            'Editorial web presence for a team of clinical psychologists in Costa Rica designing tailored workplace wellbeing workshops, leadership programs, and burnout prevention for organizations.',
        },
        {
          id: 'artes-oficios',
          title: 'Artes & Oficios',
          url: 'https://artesoficios.com/',
          domain: 'artesoficios.com',
          image: '/images/projects/artes-oficios.jpg',
          imageAlt: 'Screenshot of the Artes & Oficios custom furniture website',
          category: 'Brand & Showroom Website',
          client: 'Artes & Oficios',
          summary:
            'Clean architectural showcase website for a boutique custom luxury furniture and kitchen design studio in Costa Rica.',
        },
      ],
    },
    nonprofit: {
      index: '02 — Community & Pro-Bono',
      title: 'Non-Profit & Educational Work',
      intro:
        'Alongside commercial consulting, I dedicate time to non-profits, social innovators, and community-facing educational projects.',
      proBonoTitle: 'Working with a non-profit?',
      proBonoBody:
        'If your non-profit organization needs a website, digital guidance, or practical help getting an idea online, I am usually happy to help for free.',
      proBonoCta: 'Reach out about a non-profit project',
      visitLabel: 'Visit live site',
      projects: [
        {
          id: 'ia-biblia',
          title: 'Fe + Datos: Explorando la Biblia con IA',
          url: 'https://ia-biblia.vercel.app/',
          domain: 'ia-biblia.vercel.app',
          image: '/images/projects/ia-biblia.jpg',
          imageAlt: 'Screenshot of the Fe + Datos interactive AI and Bible study web guide',
          category: 'AI Literacy · Open Interactive Guide',
          client: 'Viña Costa Rica',
          summary:
            'Interactive 14-chapter web guide created for Viña Costa Rica — and openly available for anyone to use and share — teaching churchgoers how to use AI sensibly and responsibly to read and study the Bible better.',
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
            'Web platform for AMATE®, a 7-week healing, reconnection, and equipping journey for women combining biblical grounding, neuroscience, and trauma-aware practices.',
        },
        {
          id: 'vane-valenzuela',
          title: 'Vanessa Valenzuela',
          url: 'https://vanevalenzuela.com/',
          domain: 'vanevalenzuela.com',
          image: '/images/projects/vane-valenzuela.jpg',
          imageAlt: 'Screenshot of Vanessa Valenzuela personal and nonprofit leadership website',
          category: 'Editorial Personal Site',
          client: 'Transforma International Foundation',
          summary:
            'Editorial portfolio and speaking presence for Vanessa Valenzuela, social innovator, educator, and Founder & Executive Director of Transforma International Foundation.',
        },
        {
          id: 'suena-en-colores',
          title: 'Sueña en Colores (ONG)',
          url: 'https://asccr.org/',
          domain: 'asccr.org',
          image: '/images/projects/suena-en-colores.jpg',
          imageAlt: 'Screenshot of the Sueña en Colores NGO website',
          category: 'Bilingual NGO Website',
          client: 'Asociación Sueña en Colores',
          summary:
            'Bilingual website for a Costa Rican non-profit delivering psychosocial support, mindfulness, and art therapy programs for children and adults in vulnerable communities.',
        },
      ],
    },
    about: {
      index: '03 — Perspective & Craft',
      title: 'Business clarity meets hands-on engineering.',
      lead: 'AI allows me to analyze, build, and deliver solutions faster — but my focus remains the same: understanding business needs and delivering practical solutions.',
      paragraphs: [
        'Over more than 24 years, I have built a career understanding how business, marketing, and technology work together. My background spans Fine Arts, UX and interface design, web development, SEO, digital marketing, infrastructure, automation, and technology strategy.',
        'I work directly with marketing managers and business leaders, translating complex requirements into clear, down-to-earth digital products. When specialized expertise is needed, I build the right team and coordinate the work; when it makes sense to build it myself, I do.',
        'I also enjoy teaching and speaking about web technologies, responsible AI adoption, and the intersection of creative thinking and digital products.',
      ],
      capabilitiesTitle: 'Areas of work',
      capabilities: [
        'Digital technology consulting & strategy',
        'Website design, development & ongoing operation',
        'AI-powered internal tools & business automation',
        'Custom business applications & promotional microsites',
        'User experience (UX) & interface design',
        'SEO & website performance optimization',
        'Email marketing & digital communications',
        'Technology evaluation, integration & vendor coordination',
        'Teaching & speaking on web technology and practical AI',
      ],
    },
    experience: {
      index: '04 — Track Record',
      title: 'Experience & Education',
      items: [
        {
          period: '2020 — Present',
          role: 'Digital Technology Consultant',
          organization: 'Self-employed · Contract (Legrand Central America, Caribbean & Ecuador)',
          location: 'San José, Costa Rica · Remote',
          description:
            'Sole digital technology consultant for Legrand’s regional marketing team. Responsible for the regional corporate website, SEO, internal AI-powered tools, custom business applications, promotional microsites, email marketing platforms, and coordinating external specialist developers.',
        },
        {
          period: '2016 — Present',
          role: 'Partner, Tech Director',
          organization: 'NOISE Central America',
          description:
            'Co-founded the digital marketing agency NOISE Central America in 2010, serving as Technology Director to ensure marketing decisions and creative direction execute effectively in the digital space.',
        },
        {
          period: '2011 — Present',
          role: 'Front-End Developer & Solutions Architect',
          organization: 'BigWebNoise',
        },
        {
          period: '2018 — 2026',
          role: 'Digital Consultant, Web Developer & Speaker',
          organization: 'Gastón García',
          location: 'Costa Rica',
          description:
            'Independent consulting, web development, and speaking on web technologies and the intersection of creative thinking and digital products.',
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
            'Designed and coded websites, promotional landing pages, HTML emails, and interactive campaigns while managing a small web team.',
        },
      ],
      educationLabel: 'Education',
      education: {
        period: '1994 — 2001',
        degree: 'Bachelor of Arts, Fine / Studio Arts',
        school: 'Universidad de Costa Rica (UCR)',
      },
    },
    contact: {
      index: '05 — Contact',
      title: 'Let’s talk about what you’re building.',
      lead: 'Whether you represent an AI developer program, need a practical digital consultant for your team, or run a non-profit looking for pro-bono web support — send me a note.',
      email: 'gaston@gaston-garcia.com',
      copyLabel: 'Copy email',
      copiedLabel: 'Copied',
      openMailLabel: 'Send email',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      availabilityNote: 'Based in San José, Costa Rica · Working remotely across the Americas.',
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
      title: 'Gastón García — Consultor en Soluciones Digitales, Web e IA Aplicada',
      description:
        'Portafolio de Gastón García, consultor en soluciones digitales y desarrollador web en Costa Rica con más de 24 años de experiencia creando plataformas web, aplicaciones internas y herramientas prácticas de IA.',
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
      eyebrow: 'Costa Rica · Plataformas Web, IA Aplicada y Estrategia Digital',
      headlineBefore: 'Construyendo plataformas web y ',
      headlineEmphasis: 'herramientas de IA',
      headlineAfter: ' prácticas para equipos reales.',
      lead: 'Durante más de 24 años he trabajado en la intersección entre negocio, mercadeo y tecnología. Desde 2020 soy el consultor de tecnología digital para Legrand en Centroamérica, Caribe y Ecuador — reemplazando flujos lentos de hojas de cálculo y correos por aplicaciones web internas rápidas, plataformas regionales y soluciones de IA aterrizadas.',
      primaryCta: 'Ver proyectos seleccionados',
      secondaryCta: 'Conversemos',
      portraitAlt: 'Retrato de Gastón García',
      portraitCaption: 'San José, Costa Rica',
    },
    pillars: [
      {
        index: '01',
        title: 'Web en Producción y Apps Internas',
        body: 'Diseño, desarrollo y operación de plataformas corporativas regionales, micrositios promocionales y aplicaciones web internas a la medida que facilitan el trabajo diario.',
      },
      {
        index: '02',
        title: 'IA Aplicada para Equipos Comerciales',
        body: 'Integración de herramientas de IA en flujos reales de mercadeo y operación en empresas multinacionales — enfocada en productividad real y no en demos de moda.',
      },
      {
        index: '03',
        title: 'Puente entre Negocio, UX y Tecnología',
        body: 'Traducción directa de objetivos de negocio con gerencias: construyendo personalmente cuando conviene y coordinando desarrolladores especialistas cuando el proyecto lo requiere.',
      },
    ],
    commercial: {
      index: '01 — Práctica Comercial',
      title: 'Trabajo Comercial y Consultoría',
      intro:
        'Selección de plataformas web, campañas regionales y sitios de marca desarrollados como consultor digital y desarrollador web.',
      internalLabel: 'Confidencial · Trabajo Interno Corporativo',
      internalTitle: 'Aplicaciones Web Internas y Modernización con IA',
      internalBody:
        'Más allá de los sitios públicos, gran parte de mi trabajo continuo con Legrand ocurre a lo interno: transformar procesos manuales que dependían de hojas de Excel y cadenas de correo en aplicaciones web internas rápidas, herramientas de productividad con IA y flujos organizados de boletines y comunicaciones para equipos regionales.',
      visitLabel: 'Visitar sitio',
      projects: [
        {
          id: 'legrand-cr',
          title: 'Legrand Centroamérica, Caribe y Ecuador',
          url: 'https://legrand.cr/',
          domain: 'legrand.cr',
          image: '/images/projects/legrand-cr.jpg',
          imageAlt: 'Captura del sitio web corporativo regional de Legrand',
          category: 'Plataforma Corporativa Regional · Operación Continua',
          client: 'Legrand',
          featured: true,
          summary:
            'Sitio web corporativo regional para Centroamérica, Ecuador y el Caribe. Tengo a cargo su desarrollo continuo, rendimiento, SEO, herramientas interactivas de producto, integración de asistente de IA y consultoría técnica para el equipo regional de mercadeo.',
          highlights: [
            'Hub regional para Centroamérica, Ecuador y Caribe',
            'Herramientas interactivas, catálogos técnicos y SEO',
            'Asistente de IA y operación técnica continua',
          ],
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
            'Plataforma regional donde electricistas de 8 países mostraron sus instalaciones utilizando productos Legrand y Bticino, con registro de participantes, votación pública y rankings por país.',
          highlights: ['8 países', '+1,500 electricistas', '+100,000 votos'],
        },
        {
          id: 'livingnow-legrand',
          title: 'Living Now de Legrand',
          url: 'https://livingnow.legrand.cr/',
          domain: 'livingnow.legrand.cr',
          image: '/images/projects/livingnow-legrand.jpg',
          imageAlt: 'Captura del sitio de exhibición de la línea Living Now',
          category: 'Micrositio de Producto',
          client: 'Legrand',
          summary:
            'Sitio dedicado a presentar la línea inteligente Living Now, sus acabados de diseño y catálogos técnicos para el mercado regional.',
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
            'Presencia web editorial para un equipo de psicólogas en Costa Rica que diseña talleres de bienestar laboral, programas para líderes y prevención del burnout a la medida de organizaciones.',
        },
        {
          id: 'artes-oficios',
          title: 'Artes & Oficios',
          url: 'https://artesoficios.com/',
          domain: 'artesoficios.com',
          image: '/images/projects/artes-oficios.jpg',
          imageAlt: 'Captura del sitio web de muebles a la medida Artes & Oficios',
          category: 'Sitio Web de Marca y Showroom',
          client: 'Artes & Oficios',
          summary:
            'Sitio web arquitectónico para una firma costarricense especializada en muebles y cocinas de lujo a la medida.',
        },
      ],
    },
    nonprofit: {
      index: '02 — Comunidad y Pro-Bono',
      title: 'Trabajo Sin Fines de Lucro y Educativo',
      intro:
        'En paralelo a mi trabajo comercial, dedico tiempo a organizaciones sin fines de lucro, innovadores sociales y proyectos educativos abiertos.',
      proBonoTitle: '¿Trabajas en una organización sin fines de lucro?',
      proBonoBody:
        'Si tu organización necesita un sitio web, orientación digital o apoyo práctico para sacar un proyecto adelante, normalmente estoy dispuesto a ayudar de forma gratuita.',
      proBonoCta: 'Escríbeme sobre tu proyecto sin fines de lucro',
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
            'Guía web interactiva de 14 capítulos creada para Viña Costa Rica — y disponible libremente para presentar y usar — enfocada en enseñar a personas de iglesia cómo utilizar la IA con sensatez para leer y estudiar mejor la Biblia.',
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
            'Plataforma web para AMATE®, un recorrido de 7 semanas de sanidad, reconexión y formación para mujeres que integra fundamentos bíblicos, neurociencia y prácticas informadas en trauma.',
        },
        {
          id: 'vane-valenzuela',
          title: 'Vanessa Valenzuela',
          url: 'https://vanevalenzuela.com/',
          domain: 'vanevalenzuela.com',
          image: '/images/projects/vane-valenzuela.jpg',
          imageAlt: 'Captura del sitio web de Vanessa Valenzuela',
          category: 'Sitio Editorial Personal',
          client: 'Transforma International Foundation',
          summary:
            'Portafolio editorial y presencia de conferencias para Vanessa Valenzuela, innovadora social, educadora y fundadora y directora ejecutiva de Transforma International Foundation.',
        },
        {
          id: 'suena-en-colores',
          title: 'Sueña en Colores (ONG)',
          url: 'https://asccr.org/',
          domain: 'asccr.org',
          image: '/images/projects/suena-en-colores.jpg',
          imageAlt: 'Captura del sitio web de la ONG Sueña en Colores',
          category: 'Sitio Web Bilingüe para ONG',
          client: 'Asociación Sueña en Colores',
          summary:
            'Sitio web bilingüe para una ONG costarricense que diseña e imparte programas de apoyo psicosocial, mindfulness y arteterapia para niñez y adultos en situación de vulnerabilidad.',
        },
      ],
    },
    about: {
      index: '03 — Enfoque y Oficio',
      title: 'Claridad de negocio unida a ejecución técnica.',
      lead: 'La IA me permite analizar, construir y entregar soluciones más rápido, pero mi enfoque sigue siendo el mismo: entender las necesidades del negocio y entregar soluciones prácticas.',
      paragraphs: [
        'A lo largo de más de 24 años he construido una carrera entendiendo cómo trabajan juntos el negocio, el mercadeo y la tecnología. Mi formación y experiencia abarcan Artes Plásticas, UX y diseño de interfaces, desarrollo web, SEO, mercadeo digital, infraestructura, automatización y estrategia tecnológica.',
        'Trabajo directamente con gerencias de mercadeo y líderes de negocio, traduciendo requerimientos complejos en productos digitales claros y útiles. Cuando un proyecto requiere especialización adicional, armo y coordino el equipo adecuado; cuando tiene sentido construirlo yo mismo, lo hago.',
        'También disfruto enseñar y dar charlas sobre tecnologías web, uso responsable de la IA y la intersección entre el pensamiento creativo y los productos digitales.',
      ],
      capabilitiesTitle: 'Áreas de trabajo',
      capabilities: [
        'Consultoría y estrategia en tecnología digital',
        'Diseño, desarrollo y operación continua de sitios web',
        'Herramientas internas con IA y automatización de negocio',
        'Aplicaciones de negocio a la medida y micrositios promocionales',
        'Experiencia de usuario (UX) y diseño de interfaces',
        'SEO y optimización de rendimiento web',
        'Email marketing y comunicaciones digitales',
        'Evaluación tecnológica, integración y coordinación de proveedores',
        'Docencia y charlas sobre tecnología web e IA práctica',
      ],
    },
    experience: {
      index: '04 — Trayectoria',
      title: 'Experiencia y Formación',
      items: [
        {
          period: '2020 — Presente',
          role: 'Consultor de Tecnología Digital',
          organization: 'Independiente · Contrato (Legrand Centroamérica, Caribe y Ecuador)',
          location: 'San José, Costa Rica · Remoto',
          description:
            'Consultor único de tecnología digital para el equipo regional de mercadeo de Legrand. Responsable del sitio corporativo regional, SEO, herramientas internas con IA, aplicaciones de negocio a la medida, micrositios promocionales, plataformas de email marketing y coordinación de desarrolladores especialistas.',
        },
        {
          period: '2016 — Presente',
          role: 'Socio, Director de Tecnología',
          organization: 'NOISE Central America',
          description:
            'Cofundador de la agencia de mercadeo digital NOISE Central America en 2010, desempeñándome como Director de Tecnología para asegurar que las decisiones de mercadeo y la creatividad funcionen eficazmente en el entorno digital.',
        },
        {
          period: '2011 — Presente',
          role: 'Desarrollador Front-End y Arquitecto de Soluciones',
          organization: 'BigWebNoise',
        },
        {
          period: '2018 — 2026',
          role: 'Consultor Digital, Desarrollador Web y Conferencista',
          organization: 'Gastón García',
          location: 'Costa Rica',
          description:
            'Consultoría independiente, desarrollo web y charlas sobre tecnologías web y la intersección entre pensamiento creativo y productos digitales.',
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
      educationLabel: 'Formación',
      education: {
        period: '1994 — 2001',
        degree: 'Bachillerato en Artes Plásticas',
        school: 'Universidad de Costa Rica (UCR)',
      },
    },
    contact: {
      index: '05 — Contacto',
      title: 'Hablemos de lo que estás construyendo.',
      lead: 'Ya sea que representes un programa para desarrolladores de IA, busques un consultor digital práctico para tu equipo o lideres una organización sin fines de lucro que necesite apoyo web gratuito — escríbeme.',
      email: 'gaston@gaston-garcia.com',
      copyLabel: 'Copiar correo',
      copiedLabel: 'Copiado',
      openMailLabel: 'Enviar correo',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      availabilityNote: 'Desde San José, Costa Rica · Trabajando de forma remota en toda la región.',
    },
    footer: {
      location: 'San José, Costa Rica',
      rights: 'Gastón García',
    },
  },
};
