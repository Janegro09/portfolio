export type ProjectCategory = 'corporate' | 'public';

export interface StackCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  context: string;
  category: ProjectCategory;
  categoryLabel: string;
  summary: string;
  architectureHighlights: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  confidential?: boolean;
}

export interface InterestItem {
  id: 'trail' | 'photo' | 'travel';
  title: string;
  tag: string;
  description: string;
}

export const PROFILE = {
  name: 'Javier Ricardo Sosa',
  shortName: 'javiersosa',
  domain: 'javiersosa.com.ar',
  role: 'Senior Full-Stack Developer',
  company: 'Telecom / Personal',
  department: 'Soluciones Digitales B2C',
  location: 'Buenos Aires, Argentina',
  heroTagline:
    'Diseño y evoluciono aplicaciones web en React 19, TypeScript y Node.js, con foco en migrar sistemas legacy (AngularJS, PHP) hacia arquitecturas mantenibles y predecibles.',
  aboutParagraphs: [
    'Trabajo como Senior Full-Stack Developer en Telecom / Personal dentro del área de Soluciones Digitales B2C. Mi día a día gira alrededor de construir aplicaciones internas y portales operativos que necesitan responder rápido, escalar con orden y convivir con integraciones corporativas complejas.',
    'Gran parte de mi trabajo consiste en modernizar plataformas heredadas en AngularJS y PHP hacia un stack actual con React 19, TypeScript, Vite, Tailwind CSS, TanStack Query y Node.js sobre MongoDB y MySQL, cuidando que cada migración sea incremental y sin interrumpir la operación.',
    'En paralelo, curso la Tecnicatura Universitaria en Programación en la UTN – Facultad Regional Avellaneda (UTN – FRA). Me interesa abordar los problemas de forma estructurada: entender el dominio, simplificar la arquitectura y entregar software fácil de mantener por todo el equipo.',
  ],
  highlights: [
    { label: 'Rol actual', value: 'Senior Full-Stack Developer · Telecom / Personal' },
    { label: 'Foco técnico', value: 'Modernización legacy & arquitectura React / Node.js' },
    { label: 'Formación', value: 'UTN – FRA · Técnico Universitario en Programación' },
    { label: 'Base', value: 'Buenos Aires, Argentina' },
  ],
  links: {
    github: 'https://github.com/janegro09',
    linkedin: 'https://www.linkedin.com/in/javier-sosa-16086b174/',
    // Reemplazar con tu casilla real antes de publicar
    email: 'TODO_EMAIL',
  },
} as const;

export const NAV_LINKS = [
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Stack', href: '#stack' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Contacto', href: '#contacto' },
] as const;

export const TECH_STACK: StackCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interfaces rápidas, tipado estricto y manejo de estado asíncrono.',
    items: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'TanStack Query',
      'HTML5 & CSS3',
      'JavaScript (ES2023+)',
    ],
  },
  {
    id: 'backend-db',
    title: 'Backend & Bases de Datos',
    subtitle: 'APIs REST, servicios de negocio y modelado relacional y documental.',
    items: [
      'Node.js',
      'Express',
      'REST APIs',
      'JWT & OAuth2',
      'MongoDB',
      'MySQL',
      'Python (Análisis de datos)',
    ],
  },
  {
    id: 'integrations-infra',
    title: 'Integraciones & Infraestructura',
    subtitle: 'Conectividad con plataformas enterprise, operación y flujo de entrega.',
    items: [
      'Salesforce External Client Apps',
      'Salesforce Data Cloud APIs (JWT)',
      'GCP BigQuery',
      'SharePoint Lists',
      'PM2',
      'Bitbucket',
      'Jira & Confluence',
      'GitHub Pages & DNS',
    ],
  },
  {
    id: 'migration-legacy',
    title: 'Migración & Legacy',
    subtitle: 'Desacople progresivo de monolitos y convivencia productiva.',
    items: [
      'AngularJS → React',
      'PHP Legacy → Node.js',
      'Refactorización incremental',
      'Estandarización de contratos API',
      'Compatibilidad de despliegue',
      'Documentación técnica',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'guia-llamada-auditoria',
    title: 'Guía de Llamada & Auditoría de Sesiones',
    context: 'Entorno corporativo · Telecom / Personal',
    category: 'corporate',
    categoryLabel: 'Caso de estudio · Corporativo',
    summary:
      'Aplicación interna orientada a operaciones de Retención y contact center, diseñada para asistir la gestión en línea y registrar trazabilidad completa de sesiones operativas.',
    architectureHighlights: [
      'Frontend modular en React con flujos guiados y estado sincronizado para reducir tiempos de atención.',
      'Backend en Node.js con auditoría estructurada de eventos, validaciones de sesión y persistencia optimizada.',
      'Separación clara entre reglas de negocio, capa de presentación y servicios de integración interna.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'REST API', 'PM2'],
    confidential: true,
  },
  {
    id: 'portales-comerciales-operativos',
    title: 'Portales Comerciales & Operativos',
    context: 'Sistema de Nómina · Buscador de CUIT · SMB Migración',
    category: 'corporate',
    categoryLabel: 'Caso de estudio · Corporativo',
    summary:
      'Mantenimiento evolutivo y modernización de aplicaciones B2C y SMB críticas para consulta comercial, administración de nóminas y procesos de migración.',
    architectureHighlights: [
      'Migración progresiva de módulos legacy en AngularJS y PHP hacia React, Vite, TypeScript y Tailwind CSS.',
      'Gestión de cacheo y sincronización de consultas de alto volumen mediante TanStack Query.',
      'Mejora de performance en búsquedas, consistencia de UI y reducción de deuda técnica sin frenar releases.',
    ],
    stack: ['React 19', 'TypeScript', 'TanStack Query', 'Tailwind CSS', 'AngularJS', 'PHP', 'MySQL'],
    confidential: true,
  },
  {
    id: 'integraciones-enterprise-cloud',
    title: 'Integraciones Enterprise & Cloud',
    context: 'Ecosistema corporativo · APIs y Datos',
    category: 'corporate',
    categoryLabel: 'Caso de estudio · Corporativo',
    summary:
      'Diseño e implementación de conectores seguros entre aplicaciones operativas web, plataformas CRM/Data Cloud y repositorios analíticos.',
    architectureHighlights: [
      'Autenticación server-to-server con Salesforce External Client Apps y consumo de Data Cloud APIs vía JWT.',
      'Integración de consultas y pipelines ligeros contra GCP BigQuery y sincronización con SharePoint Lists.',
      'Operación de procesos en producción con PM2 y trazabilidad de entregas con Bitbucket, Jira y Confluence.',
    ],
    stack: ['Node.js', 'Salesforce Data Cloud', 'JWT', 'GCP BigQuery', 'SharePoint Lists', 'PM2', 'Bitbucket'],
    confidential: true,
  },
  {
    id: 'embrollitos-malu',
    title: 'Embrollitos Malu',
    context: 'embrollitosmalu.com.ar · Proyecto universitario',
    category: 'public',
    categoryLabel: 'Proyecto público · E-commerce',
    summary:
      'Tienda e-commerce desarrollada como proyecto universitario, publicada en GitHub Pages con dominio personalizado y flujo responsive de catálogo y compra.',
    architectureHighlights: [
      'Arquitectura de catálogo y carrito pensada para carga rápida en dispositivos móviles.',
      'Pipeline de publicación estática en GitHub Pages con configuración de DNS y dominio propio.',
      'Estructura modular de componentes reutilizables y navegación directa.',
    ],
    stack: ['React', 'JavaScript', 'CSS', 'GitHub Pages', 'DNS Custom Domain'],
    liveUrl: 'https://embrollitosmalu.com.ar',
    repoUrl: 'TODO_EMBROLLITOS_REPO_URL',
  },
  {
    id: 'tpi-analisis-de-datos',
    title: 'TPI Análisis de Datos',
    context: 'tpi-analisis-de-datos · UTN – FRA',
    category: 'public',
    categoryLabel: 'Proyecto académico · Datos',
    summary:
      'Trabajo Práctico Integrador de análisis exploratorio y modelado de datos desarrollado en Python y Google Colab para la carrera en UTN – Facultad Regional Avellaneda.',
    architectureHighlights: [
      'Limpieza, transformación y normalización de datasets estructurados con notebooks reproducibles.',
      'Análisis estadístico descriptivo y visualizaciones claras orientadas a responder preguntas de negocio.',
      'Versionado de entregables y documentación técnica en GitHub.',
    ],
    stack: ['Python', 'Google Colab', 'Pandas', 'Análisis de Datos', 'GitHub'],
    repoUrl: 'TODO_TPI_REPO_URL',
  },
];

export const EDUCATION = {
  institution: 'UTN – Facultad Regional Avellaneda (UTN – FRA)',
  degree: 'Técnico Universitario en Programación',
  status: 'En curso',
  location: 'Avellaneda, Buenos Aires',
  description:
    'Formación universitaria orientada a fundamentos sólidos de programación, estructuras de datos, bases de datos relacionales, ingeniería de software y análisis de datos aplicados a problemas reales.',
  focusAreas: [
    'Programación estructurada y orientada a objetos',
    'Arquitectura de software y bases de datos',
    'Análisis de datos y resolución metódica de problemas',
  ],
};

export const INTERESTS: InterestItem[] = [
  {
    id: 'trail',
    title: 'Trail Running & Natación',
    tag: 'Resistencia',
    description:
      'Entrenamiento constante al aire libre y en pileta. Completé los 15K de montaña en Cerro Catedral, Bariloche: planificación, ritmo sostenido y foco.',
  },
  {
    id: 'photo',
    title: 'Fotografía',
    tag: 'Nikon D3500',
    description:
      'Fotografía de paisaje y detalle urbano. Un buen ejercicio de paciencia, composición y atención a lo que sobra en el encuadre.',
  },
  {
    id: 'travel',
    title: 'Viajes independientes',
    tag: 'Exploración',
    description:
      'Recorrer rutas por cuenta propia, resolver imprevistos sobre la marcha y salir del escritorio para renovar perspectiva.',
  },
];
