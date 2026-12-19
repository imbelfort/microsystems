const BASE = import.meta.env.BASE_URL || '/';

export const softwareProducts = [
  {
    slug: 'ib-cast-playout',
    section: 'software',
    breadcrumb: 'MICROSYSTEMS / SOFTWARE / BROADCAST',
    name: 'IB-Cast Playout',
    shortDesc: 'Sistema de automatización y reproducción para canales de televisión con motor completo en Rust, salida Blackmagic DeckLink y NDI, CG integrado, procesamiento de audio, playlists, As-Run y reportes PDF.',
    subtitle: 'Automatización de emisión televisiva con núcleo completo en Rust, salidas Blackmagic/NDI independientes y continuidad 24/7.',
    status: 'Uso interno · Megavisión',
    visibility: 'Uso interno',
    screenshot: `${BASE}screenshots/ib-cast-playout.png`,
    screenshotHint: 'public/screenshots/ib-cast-playout.png',
    metrics: [
      { value: 'Rust', label: 'Motor completo' },
      { value: 'SDI / NDI', label: 'Blackmagic & NDI' },
      { value: 'CG + Audio', label: 'Gráficos y DSP' }
    ],
    problem:
      'Los canales de televisión requieren una continuidad de transmisión exacta, volumen parejo entre contenidos y recuperación inmediata ante cualquier fallo. Las soluciones tradicionales suelen ser costosas, cerradas o difíciles de adaptar a la operación local.',
    solution:
      'Desarrollo de un sistema propio de playout con motor completo en Rust e interfaz en Tauri/React. Integra soporte nativo para drivers Blackmagic DeckLink y NDI con señales en vivo independientes, generador de caracteres (CG), cadena de audio con normalizador, compresor y ecualizador, armador de playlists, gestor de incidencias, registro As-Run y analíticas con exportación a PDF.',
    features: [
      'Motor completo en Rust donde radica toda la lógica crítica de reproducción, sincronización y control de emisión.',
      'Soporte nativo para drivers Blackmagic (DeckLink) y transmisión por NDI, con modo en vivo para Blackmagic y señal en vivo independiente para NDI.',
      'Generador de caracteres (CG) integrado: reloj (clock), clima, ticker de noticias y secuencias de imágenes o PNG.',
      'Procesamiento de audio profesional al aire con normalizador automático, compresor y ecualizador.',
      'Armador de playlists ágil para la planificación y control de parrillas de programación.',
      'Analíticas de emisión con reportes exportables en PDF y registro detallado As-Run.',
      'Gestor de incidencias y watchdog automático para prevenir errores y asegurar continuidad en vivo.'
    ],
    technologies: ['Rust', 'Tauri', 'React', 'FFmpeg', 'Blackmagic DeckLink', 'NDI']
  },
  {
    slug: 'ib-social-renderer',
    section: 'software',
    breadcrumb: 'MICROSYSTEMS / SOFTWARE / AUTOMATIZACIÓN',
    name: 'IB Social Renderer',
    shortDesc: 'Motor de generación automatizada de contenido gráfico y distribución de noticias en redes sociales.',
    subtitle: 'Automatización inteligente de contenidos para medios digitales.',
    status: 'Uso interno · Megavisión & El Mundo',
    visibility: 'Uso interno',
    screenshot: `${BASE}screenshots/ib-social-renderer.png`,
    screenshotHint: 'public/screenshots/ib-social-renderer.png',
    metrics: [
      { value: '24/7', label: 'Operación automatizada' },
      { value: '2+', label: 'Plataformas sociales' },
      { value: 'API', label: 'Integración propia' }
    ],
    problem:
      'La publicación manual de noticias requiere tiempo y personal dedicado al diseño y distribución constante de contenidos gráficos en múltiples redes sociales.',
    solution:
      'Desarrollo de un motor propio que transforma noticias publicadas en WordPress en piezas gráficas personalizadas con identidad visual de cada medio y automatiza su distribución en redes sociales.',
    features: [
      'Generación automática de imágenes a partir de cada noticia.',
      'Detección y centrado inteligente de rostros en fotografías.',
      'Plantillas gráficas personalizadas por medio de comunicación.',
      'Integración directa con Facebook, Instagram y Buffer.',
      'Despliegue en servidores privados (VPS) y automatización mediante n8n.'
    ],
    technologies: ['Python', 'Vite', 'React', 'Docker', 'n8n', 'REST API', 'WordPress', 'OpenCV', 'Linux']
  },
  {
    slug: 'mi-bolsillo',
    section: 'software',
    breadcrumb: 'MICROSYSTEMS / SOFTWARE / FINANZAS',
    name: 'Mi Bolsillo',
    shortDesc: 'Sistema privado de control de gastos internos, presupuestos y seguimiento financiero.',
    subtitle: 'Control claro y ordenado de ingresos, egresos y flujo de caja operativo.',
    status: 'Proyecto privado',
    visibility: 'Privado',
    screenshot: `${BASE}screenshots/mi-bolsillo.png`,
    screenshotHint: 'public/screenshots/mi-bolsillo.png',
    screenshots: [
      {
        src: `${BASE}screenshots/mi-bolsillo.png`,
        hint: 'public/screenshots/mi-bolsillo.png',
        caption: 'Panel principal de ingresos, egresos y balance en Mi Bolsillo'
      },
      {
        src: `${BASE}screenshots/mi-bolsillo-2.png`,
        hint: 'public/screenshots/mi-bolsillo-2.png',
        caption: 'Detalle de categorías, historial y seguimiento de gastos internos'
      }
    ],
    metrics: [
      { value: '100%', label: 'Control de egresos' },
      { value: 'Web', label: 'Acceso multi-dispositivo' },
      { value: 'Tiempo real', label: 'Balance actualizado' }
    ],
    problem:
      'Llevar el control de gastos internos en hojas sueltas o mensajes dispersos dificulta saber con exactitud en qué se invierte cada recurso y complica el cierre mensual.',
    solution:
      'Aplicación privada diseñada para registrar movimientos al instante, clasificar gastos por categoría y consultar reportes claros de balance y flujo operativo.',
    features: [
      'Registro rápido de ingresos y gastos por categoría.',
      'Resumen visual de balances mensuales y acumulados.',
      'Control de caja chica y gastos operativos internos.',
      'Historial filtrable por fecha, concepto y responsable.',
      'Interfaz limpia optimizada para uso diario desde celular o PC.'
    ],
    technologies: ['Next.js', 'React', 'PostgreSQL', 'REST API']
  },
  {
    slug: 'gestor-workflows',
    section: 'software',
    breadcrumb: 'MICROSYSTEMS / SOFTWARE / PRODUCTIVIDAD',
    name: 'Gestor de Workflows',
    shortDesc: 'Plataforma privada para coordinar expedientes y flujos de trabajo con vista Kanban, registro por etapas, enlace compartible de estado, bitácora e impresión de histórico en PDF.',
    subtitle: 'Control de flujos de trabajo, expedientes por etapas, bitácora y seguimiento en tiempo real para clientes.',
    status: 'Proyecto privado',
    visibility: 'Privado',
    screenshot: `${BASE}screenshots/gestor-workflows.png`,
    screenshotHint: 'public/screenshots/gestor-workflows.png',
    screenshots: [
      {
        src: `${BASE}screenshots/gestor-workflows.png`,
        hint: 'public/screenshots/gestor-workflows.png',
        caption: 'Tablero Kanban de expedientes, etapas completadas y exportación a PDF'
      }
    ],
    metrics: [
      { value: 'Kanban', label: 'Control por etapas' },
      { value: 'Enlace', label: 'Estado para el cliente' },
      { value: 'PDF', label: 'Bitácora e histórico' }
    ],
    problem:
      'Cuando un trámite o trabajo pasa por varias etapas, los clientes preguntan constantemente por el avance y el equipo pierde tiempo buscando el historial en chats o correos dispersos.',
    solution:
      'Sistema privado de gestión de flujos y expedientes con vista Kanban y tabla que permite registrar cada etapa, generar bitácoras, imprimir el histórico en PDF y compartir un enlace directo para que el cliente consulte el estado de su trabajo.',
    features: [
      'Enlace compartible para que el cliente consulte el estado y avance de su trabajo en tiempo real.',
      'Registro y seguimiento detallado de cada etapa en vista Kanban y tabla.',
      'Generación de bitácora completa con fechas, observaciones y responsables.',
      'Impresión y exportación a PDF del histórico completo de cada expediente.',
      'Diseño de flujos reutilizables y despliegue seguro en servidor privado.'
    ],
    technologies: ['React', 'Next.js', 'n8n', 'Docker', 'PostgreSQL']
  },
  {
    slug: 'pos-market',
    section: 'software',
    breadcrumb: 'MICROSYSTEMS / SOFTWARE / POS & PYMES',
    name: 'POS Market',
    shortDesc: 'Sistema privado en Next.js para cafeterías, cocina y PyMEs con caja diaria, arqueo, cobro por QR, control de insumos, stock automático y estado financiero simple.',
    subtitle: 'Punto de venta, control de insumos y finanzas diarias en una sola plataforma Next.js.',
    status: 'Proyecto privado · Next.js',
    visibility: 'Privado',
    screenshot: `${BASE}screenshots/pos-market.png`,
    screenshotHint: 'public/screenshots/pos-market.png',
    screenshots: [
      {
        src: `${BASE}screenshots/pos-market.png`,
        hint: 'public/screenshots/pos-market.png',
        caption: 'Punto de venta, cobro por QR y ventas con descuento automático de stock'
      },
      {
        src: `${BASE}screenshots/pos-market-2.png`,
        hint: 'public/screenshots/pos-market-2.png',
        caption: 'Caja diaria, arqueo y control de insumos'
      },
      {
        src: `${BASE}screenshots/pos-market-3.png`,
        hint: 'public/screenshots/pos-market-3.png',
        caption: 'Movimientos de ingresos, egresos y balance financiero para PyMEs'
      }
    ],
    metrics: [
      { value: 'Next.js', label: 'Sistema completo' },
      { value: 'POS + QR', label: 'Caja y cobros' },
      { value: 'Stock', label: 'Descuento automático' }
    ],
    problem:
      'Cafeterías, cocinas y pequeños negocios necesitan vender rápido en mostrador, cobrar por QR, cuadrar la caja diaria y controlar sus insumos sin perder tiempo en planillas ni perder de vista su balance financiero.',
    solution:
      'Desarrollo de un sistema POS completo en Next.js diseñado para cafeterías, cocina y PyMEs que unifica ventas que descuentan stock automáticamente, control de insumos, caja diaria, arqueo, cobro por QR y un balance de cuentas claro.',
    features: [
      'Punto de venta ágil adaptado a cafeterías, cocina y atención en mostrador.',
      'Ventas que descuentan stock e insumos de forma automática.',
      'Caja diaria, apertura, cierre y arqueo de caja.',
      'Cobro por QR integrado al flujo de venta.',
      'Módulo de finanzas con movimientos de ingresos, egresos y estado financiero simple para PyMEs.'
    ],
    technologies: ['Next.js', 'React', 'PostgreSQL', 'Pagos QR', 'VPS Linux']
  }
];

export const portfolioProjects = [
  {
    slug: 'censo-arboles-padrinaje',
    section: 'portfolio',
    breadcrumb: 'MICROSYSTEMS / PORTAFOLIO / NEXT.JS & SATÉLITE',
    name: 'Censo de Árboles, Padrinaje & Detector de Incendios',
    client: 'Fundación Más Árboles Bolivia',
    domain: 'censoarboles.fundacionmasarbolesbolivia.org',
    liveUrl: 'https://censoarboles.fundacionmasarbolesbolivia.org/',
    category: 'Sistema Web en Next.js · NASA FIRMS',
    status: 'Web en vivo',
    isPrivate: false,
    shortDesc: 'Sistema web en Next.js para censo arbóreo, padrinaje ambiental y monitoreo de incendios con satélites de la NASA (NASA FIRMS · VIIRS NOAA-20).',
    subtitle: 'Plataforma en Next.js para censo, apadrinamiento de árboles y detección satelital de focos de calor en tiempo real.',
    screenshot: `${BASE}screenshots/censo-arboles.png`,
    screenshotHint: 'public/screenshots/censo-arboles.png',
    metrics: [
      { value: 'Next.js', label: 'Arquitectura moderna' },
      { value: 'NASA FIRMS', label: 'Satélite VIIRS NOAA-20' },
      { value: 'En vivo', label: 'Monitoreo 24/7' }
    ],
    problem:
      'La fundación necesitaba una plataforma digital moderna para llevar el censo de árboles plantados, conectar ciudadanos al programa de padrinaje y vigilar focos de calor e incendios forestales en Bolivia.',
    solution:
      'Desarrollo de una aplicación web en Next.js que integra el censo y padrinaje de árboles con detección satelital de incendios mediante la API de NASA FIRMS (VIIRS NOAA-20) para monitoreo ambiental en tiempo real.',
    features: [
      'Detección y monitoreo de incendios forestales con datos satelitales NASA FIRMS · VIIRS NOAA-20.',
      'Registro y visualización estructurada del censo de árboles.',
      'Flujo de padrinaje digital para ciudadanos y organizaciones.',
      'Interfaz rápida, interactiva y optimizada para dispositivos móviles.'
    ],
    technologies: ['Next.js', 'React', 'NASA FIRMS', 'VIIRS NOAA-20', 'PostgreSQL', 'VPS Linux']
  },
  {
    slug: 'fundacion-mas-arboles',
    section: 'portfolio',
    breadcrumb: 'MICROSYSTEMS / PORTAFOLIO / INSTITUCIONAL',
    name: 'Fundación Más Árboles',
    client: 'Fundación Más Árboles Bolivia',
    domain: 'fundacionmasarbolesbolivia.org',
    liveUrl: 'https://fundacionmasarbolesbolivia.org/',
    category: 'Web Principal en WordPress',
    status: 'Web en vivo',
    isPrivate: false,
    shortDesc: 'Sitio web institucional en WordPress para difusión de proyectos de reforestación y voluntariado.',
    subtitle: 'Presencia digital institucional para conservación ambiental en Bolivia.',
    screenshot: `${BASE}screenshots/fundacion-mas-arboles.png`,
    screenshotHint: 'public/screenshots/fundacion-mas-arboles.png',
    metrics: [
      { value: 'WordPress', label: 'Auto-administrable' },
      { value: 'En vivo', label: 'Operación continua' },
      { value: 'SEO', label: 'Alcance nacional' }
    ],
    problem:
      'La organización requería un portal institucional claro, fácil de actualizar por su equipo y enfocado en visibilizar sus campañas de reforestación y captar voluntarios.',
    solution:
      'Implementación y optimización de la web principal en WordPress, conectada con sus iniciativas digitales y preparada para un mantenimiento ágil.',
    features: [
      'Gestión de noticias, campañas y proyectos de reforestación.',
      'Canales de inscripción y contacto para voluntarios.',
      'Diseño limpio, accesible y adaptado a celulares.',
      'Optimización de velocidad y seguridad en servidor.'
    ],
    technologies: ['WordPress', 'Cloudflare', 'Nginx', 'MySQL']
  },
  {
    slug: 'nueva-presencia',
    section: 'portfolio',
    breadcrumb: 'MICROSYSTEMS / PORTAFOLIO / MEDIOS',
    name: 'Nueva Presencia',
    client: 'Nueva Presencia',
    domain: 'nuevapresencia.com',
    liveUrl: 'https://nuevapresencia.com',
    category: 'Portal de Noticias & Análisis',
    status: 'Web en vivo',
    isPrivate: false,
    shortDesc: 'Implementación, optimización y administración del portal informativo y de análisis.',
    subtitle: 'Medio digital enfocado en lectura clara, velocidad y estabilidad editorial.',
    screenshot: `${BASE}screenshots/nueva-presencia.png`,
    screenshotHint: 'public/screenshots/nueva-presencia.png',
    metrics: [
      { value: '24/7', label: 'Disponibilidad' },
      { value: 'SEO', label: 'Estructura editorial' },
      { value: 'En vivo', label: 'Portal activo' }
    ],
    problem:
      'Los portales de noticias necesitan publicar contenido de forma ágil manteniendo tiempos de carga rápidos y buena legibilidad en teléfonos móviles.',
    solution:
      'Implementación y administración de la plataforma editorial con arquitectura de caché, optimización de rendimiento y estructura SEO.',
    features: [
      'Publicación editorial rápida y organizada por secciones.',
      'Carga optimizada para lectores desde dispositivos móviles.',
      'Configuración de caché, CDN y seguridad perimetral.',
      'Administración técnica continua y respaldos automatizados.'
    ],
    technologies: ['WordPress', 'Cloudflare', 'Nginx', 'MySQL']
  },
  {
    slug: 'el-mundo-portal',
    section: 'portfolio',
    breadcrumb: 'MICROSYSTEMS / PORTAFOLIO / MEDIOS',
    name: 'Diario El Mundo',
    client: 'El Mundo Bolivia',
    domain: 'elmundo.com.bo',
    liveUrl: 'https://elmundo.com.bo',
    category: 'Portal Periodístico & Gestión Privada',
    status: 'Web en vivo + Sistema privado',
    isPrivate: false,
    shortDesc: 'Administración del portal periodístico y sistema privado interno en Next.js para control diario del impreso, órdenes de publicación, ingresos, gastos y caja chica.',
    subtitle: 'Infraestructura editorial de alto tráfico y sistema interno de control diario de publicaciones, finanzas y auditoría.',
    screenshot: `${BASE}screenshots/el-mundo.png`,
    screenshotHint: 'public/screenshots/el-mundo.png',
    screenshots: [
      {
        src: `${BASE}screenshots/el-mundo.png`,
        hint: 'public/screenshots/el-mundo.png',
        caption: 'Panel de Auditoría y control diario de órdenes de publicación (OP) en el impreso'
      },
      {
        src: `${BASE}screenshots/el-mundo-2.png`,
        hint: 'public/screenshots/el-mundo-2.png',
        caption: 'Portal periodístico en vivo elmundo.com.bo'
      }
    ],
    metrics: [
      { value: 'Next.js', label: 'Sistema interno privado' },
      { value: 'Impreso', label: 'Control diario y OP' },
      { value: '24/7', label: 'Portal elmundo.com.bo' }
    ],
    problem:
      'Un diario de alcance nacional requiere tanto un portal público capaz de resistir picos masivos de lectores como un sistema interno privado para llevar el control diario de publicaciones en el impreso, órdenes de publicación, cronogramas, ingresos, gastos y caja chica sin planillas dispersas.',
    solution:
      'Optimización y soporte del portal público elmundo.com.bo junto al desarrollo de un sistema privado de gestión integral en Next.js que centraliza auditoría, órdenes de publicación (OP), cronograma diario del impreso, balance de clientes, ingresos, egresos y caja chica.',
    features: [
      'Control diario de publicaciones en el periódico impreso y seguimiento de cronograma.',
      'Gestión de Órdenes de Publicación (OP), tamaño, ubicación y progreso de emisión.',
      'Control de ingresos, egresos, gastos operativos y caja chica.',
      'Balance de clientes, contratos, panel de auditoría y generación de reportes.',
      'Portal público elmundo.com.bo optimizado para picos de tráfico e integrado con IB Social Renderer.'
    ],
    technologies: ['Next.js', 'PostgreSQL', 'WordPress', 'Cloudflare', 'Nginx', 'MySQL', 'Docker']
  },
  {
    slug: 'megavision-rrhh-contratos',
    section: 'portfolio',
    breadcrumb: 'MICROSYSTEMS / PORTAFOLIO / EMPRESARIAL',
    name: 'RRHH y Gestor de Contratos',
    client: 'TV Megavisión',
    domain: 'Sistema interno privado',
    liveUrl: null,
    category: 'Software Corporativo Privado',
    status: 'Implementado · Privado',
    isPrivate: true,
    shortDesc: 'Sistema privado de recursos humanos y gestión de contratos desarrollado para la operación interna de Megavisión.',
    subtitle: 'Control centralizado de personal, documentación laboral y contratos corporativos.',
    screenshot: `${BASE}screenshots/megavision-rrhh.png`,
    screenshotHint: 'public/screenshots/megavision-rrhh.png',
    screenshots: [
      {
        src: `${BASE}screenshots/megavision-rrhh.png`,
        hint: 'public/screenshots/megavision-rrhh.png',
        caption: 'Módulo de Contratos de TV y orden de ejecución'
      },
      {
        src: `${BASE}screenshots/megavision-rrhh-2.png`,
        hint: 'public/screenshots/megavision-rrhh-2.png',
        caption: 'Dashboard Comercial TV y métricas por tipo de contrato'
      }
    ],
    metrics: [
      { value: 'RRHH', label: 'Gestión de personal' },
      { value: 'Contratos', label: 'Control y vigencia' },
      { value: 'Privado', label: 'Red corporativa' }
    ],
    problem:
      'Administrar expedientes de personal, vencimientos de contratos y documentación interna de forma manual genera demoras administrativas y riesgo de pérdida de información.',
    solution:
      'Desarrollo de una plataforma privada a medida para el departamento de Recursos Humanos y administración de contratos, con acceso controlado por roles.',
    features: [
      'Registro centralizado de colaboradores y expedientes digitales.',
      'Gestión de contratos, renovaciones y control de vencimientos.',
      'Búsqueda rápida y generación de reportes administrativos.',
      'Control de acceso por roles y despliegue en entorno privado seguro.'
    ],
    technologies: ['Next.js', 'React', 'PostgreSQL', 'Control de Roles', 'VPS / Servidor Interno']
  }
];

export const allProjects = [...softwareProducts, ...portfolioProjects];

export function getProjectBySlug(slug) {
  return allProjects.find((p) => p.slug === slug) || null;
}
