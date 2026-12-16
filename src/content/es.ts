// Versión en español. Debe tener exactamente la misma forma que en.ts
// (TypeScript lo verifica): si falta una traducción, el build falla.
//
// Marcado ligero: *texto* se muestra con énfasis donde el campo lo indica.

import type { Dictionary } from "./en";
import { credentialUrls, links, type DimensionName } from "./shared";
import type { CaseStudy, Certification, NavItem, Stage, TimelineEntry } from "./types";

const nav: NavItem[] = [
  { id: "work", label: "Trabajo" },
  { id: "experience", label: "Experiencia" },
  { id: "contact", label: "Contacto" },
];

const dimensionNotes: Record<DimensionName, string> = {
  programa_presupuestario: "Programa presupuestario",
  unidad_responsable: "Unidad responsable dentro de un ramo",
  ramo: "Ramo administrativo: secretaría o dependencia",
  partida: "Partida del clasificador por objeto del gasto",
  modalidad: "Modalidad del programa, por clave de letra",
  entidad_federativa: "Entidad federativa: clasificación geográfica",
  actividad_institucional: "Actividad institucional",
  fuente_financiamiento: "Fuente de financiamiento",
  finalidad: "Clasificación funcional, nivel 1",
  funcion: "Clasificación funcional, nivel 2",
  subfuncion: "Clasificación funcional, nivel 3",
  tipo_gasto: "Tipo de gasto",
};

const dataRoute: Stage[] = [
  { title: "Contexto semántico", detail: "Vistas descriptivas + documentación de clasificaciones v1", status: "built" },
  { title: "Validación del SQL (sqlglot)", detail: "Un solo SELECT; rechaza SET y set_config()", status: "in-progress" },
  { title: "Ejecución de solo lectura", detail: "Rol consulta_nlq, límite de 15 s", status: "built" },
  { title: "Tabla + SQL ejecutado", detail: "La consulta siempre a la vista", status: "planned" },
];

const docRoute: Stage[] = [
  { title: "Índice documental", detail: "Artículos y fracciones con su procedencia", status: "planned" },
  { title: "Recuperación", detail: "BM25 vs densa vs híbrida, ± reordenamiento", status: "planned" },
  { title: "Generación fundamentada", detail: "La fidelidad se mide por separado", status: "planned" },
  { title: "Respuesta + citas", detail: "Cada afirmación apunta a su fuente", status: "planned" },
];

const foundation: Stage[] = [
  { title: "Almacén en PostgreSQL", detail: "Esquema en estrella · 1,285,233 filas · carga validada", status: "built" },
  { title: "Conjunto de evaluación", detail: "61 preguntas redactadas · verificación humana", status: "in-progress" },
];

const caseStudies: CaseStudy[] = [
  {
    slug: "internal-app-security",
    title: "Seguridad en aplicaciones internas creadas por personal",
    kicker: "Seguridad de apps · Empresa",
    period: "2026",
    visibility: "private",
    privateNote: "Unitam",
    summary:
      "Gobernanza, auditorías estáticas de seguridad en más de 15 herramientas y una ruta repetible de remediación en .NET y SQL Server para un programa interno (~30 colaboradores no técnicos en 9 a 10 áreas; 37 apps en vivo que liberan 1,420+ horas manuales al mes).",
    problem:
      "Alrededor de 30 colaboradores no técnicos usan Claude Team para crear herramientas internas; el registro auditado por Finanzas de 37 aplicaciones activas en 9 departamentos contabiliza 1,423.5 horas manuales liberadas al mes (unas 7 FTEs a 208 horas/mes) para otras tareas. Mis auditorías estáticas de más de 15 prototipos desarrollados fuera de TI detectaron exposiciones críticas: llaves maestras de Azure Blob Storage y tokens SAS de escritura multianuales en HTML del cliente, datos personales y conjuntos comerciales completos en descargas del navegador (hasta 3,485 registros de personal y un dataset comercial de 24 MB), validaciones de contraseña solo en JavaScript, despliegues públicos sin control y libros compartidos de Excel con credenciales de administrador de SQL apuntando a vistas de millones de filas.",
    architecture: [
      "Gobernanza y capacitación: diseñé e imparto talleres internos de seguridad para ~30 creadores sobre clasificación de datos en tres niveles, reglas de anonimización de datos personales bajo la LFPDPPP y una revisión previa de riesgo de TI antes de publicar.",
      "Auditorías estáticas de seguridad: reviso herramientas en HTML/JS y hojas de cálculo (15+ revisadas) sin ejecutar archivos no confiables, documentando exposiciones de credenciales, datos personales y endpoints para su remediación.",
      "Plantilla repetible de remediación en .NET: migro los prototipos a autenticación del lado del servidor (contraseñas con hash, roles forzados en servidor y bitácoras de acceso), esquemas aislados por aplicación en SQL Server (nada en dbo) y rutas basadas en procedimientos almacenados detrás de una API interna para que las apps web nunca toquen SQL directamente.",
    ],
    deployment:
      "Cada aplicación migrada se concilia contra las cifras del área responsable antes de retirar las copias externas, pasa por pipelines CI en GitHub Actions y se publica con scripts de PowerShell para IIS que validan una ruta de salud HTTP 200. Dos aplicaciones migradas están en operación diaria continua (36 usuarios activos de oficina central y supervisión, más de 630 inicios de sesión autenticados al mes y 162 solicitudes procesadas con 283 adjuntos en 4 razones sociales desde octubre), mientras otras cinco están en pruebas o en espera de rutas en la API interna.",
    stack: ["C# · .NET", "SQL Server", "T-SQL", "GitHub Actions", "PowerShell · IIS", "Azure Storage"],
    facts: [
      { value: "15+", label: "herramientas auditadas" },
      { value: "630+", label: "accesos/mes (2 apps)" },
      { value: "1,420+", label: "hrs/mes liberadas (37 apps)" },
    ],
  },
  {
    slug: "churn",
    title: "Predicción de abandono de clientes",
    kicker: "Ingeniería de datos · Empresa",
    period: "2026",
    visibility: "private",
    privateNote: "Unitam",
    summary:
      "Ordena a 136 mil clientes empresariales de una cadena con 111 sucursales según su probabilidad de dejar de comprar. Un proceso mensual por lotes guarda las puntuaciones en SQL Server para una pantalla de reporte dentro del ERP en .NET.",
    problem:
      "Los clientes en riesgo se detectaban con una heurística de recencia: una regla simple basada en cuándo compraron por última vez. El negocio necesitaba una lista priorizada sobre la cual actuar, construida a partir de siete años de historial de facturación, con un porcentaje de riesgo que significara lo que dice: un riesgo de 30% debería significar que unos 3 de cada 10 de esos clientes dejan de comprar.",
    architecture: [
      "385 mil cortes cliente-mes a partir de siete años de facturas: 136 mil clientes, 855 mil tickets, 104 sucursales y una tasa base de 30.5%.",
      "Comparé una GRU sobre secuencias mensuales crudas contra LightGBM con variables RFM (recencia, frecuencia y valor monetario). Elegí LightGBM: la ventaja de la GRU en PR-AUC era ligera, mientras LightGBM estaba mejor calibrado y era más barato de servir.",
      "Evaluación sin fuga de información: particiones temporales de entrenamiento, validación y prueba, recencia calculada hacia adelante y un mismo módulo de variables compartido entre entrenamiento y puntuación, para evitar desfases.",
    ],
    deployment:
      "Un modelo LightGBM puntúa mensualmente a los clientes empresariales en un lote que escribe en SQL Server, y una pantalla de reportes del ERP consulta esa tabla. El PR-AUC subió de 0.567 (la heurística de recencia) a 0.617, y el Brier score bajó de 0.260 a 0.167, de modo que los porcentajes de riesgo están calibrados.",
    stack: ["Python", "LightGBM", "PyTorch", "pandas", "SQL Server", "C# · .NET"],
    facts: [
      { value: "0.617", label: "PR-AUC (antes 0.567)" },
      { value: "0.167", label: "Brier (antes 0.260)" },
      { value: "385K", label: "cortes de entrenamiento" },
    ],
  },
  {
    slug: "casita-azul",
    title: "Plataforma inmobiliaria Casita Azul",
    kicker: "Full-stack · Proyecto para cliente",
    period: "ago – dic 2025",
    visibility: "private",
    privateNote: "Repositorios privados",
    summary:
      "Sitio público de propiedades y panel administrativo para una inmobiliaria: catálogo con mapas y favoritos, y una consola para gestionar propiedades, agentes y usuarios.",
    problem:
      "La inmobiliaria necesitaba publicar sus propiedades y que su personal las administrara sin tocar la base de datos: publicar inmuebles con galerías de fotos, gestionar agentes internos y externos, controlar quién administra qué y ver qué propiedades generan interés.",
    architecture: [
      "Dos aplicaciones Angular 20 de una sola página: un cliente público (componentes Ionic, mapas con Leaflet, favoritos, fichas en PDF con jsPDF) y una consola de administración con guards de rutas e interceptor de autenticación.",
      "API REST en Flask con 37 endpoints sobre PostgreSQL, con un pool de conexiones psycopg2. El inicio y la renovación de sesión se delegan en Supabase Auth.",
      "Las imágenes de propiedades y agentes se migraron de la base de datos a un almacenamiento de objetos en Cloudflare R2, mediante su API compatible con S3 (boto3).",
      "Borrado lógico y restauración de agentes; el conteo de visitas por propiedad alimenta el panel administrativo.",
    ],
    deployment:
      "Desarrollado y preparado para producción desde mi práctica de consultoría: API servida con Gunicorn, Docker y builds estáticos de las SPA con enrutamiento de respaldo, con cambios integrados mediante pull requests (104 commits en dos repositorios). El cliente canceló el proyecto antes del lanzamiento.",
    stack: ["Angular 20", "TypeScript", "Flask", "PostgreSQL", "Supabase Auth", "Cloudflare R2", "Docker"],
    facts: [
      { value: "37", label: "endpoints de API" },
      { value: "104", label: "commits" },
      { value: "2", label: "apps Angular" },
    ],
  },
  {
    slug: "os-simulators",
    title: "Simuladores de SO: memoria y planificación de CPU",
    kicker: "Sistemas · C · GTK",
    period: "nov – dic 2025",
    visibility: "public",
    repo: links.osSimulatorsRepo,
    summary:
      "Dos simuladores de sistemas operativos con visualización en vivo: un administrador de memoria paginada, hecho en un equipo de cinco, y un planificador de CPU.",
    problem:
      "La paginación, los aciertos de TLB, los fallos de página y las políticas de planificación son fáciles de describir y difíciles de ver. El objetivo era mostrar, paso a paso, cómo un sistema operativo asigna memoria y tiempo de CPU, y qué pasa bajo presión con muchos procesos en ejecución.",
    architecture: [
      "Administrador de memoria: tablas de páginas por proceso, TLB de 4 entradas y reemplazo FIFO sobre 2 MB de RAM y 4 MB de swap en marcos de 256 KB, con hasta 50 procesos y todos los parámetros leídos de config.ini.",
      "Vistas en vivo con GTK de tablas de páginas, marcos de memoria y estadísticas de aciertos y fallos de TLB, además de operaciones de swap, tiempo promedio de acceso, fragmentación y una bitácora de eventos con marca de tiempo.",
      "Planificador: FCFS, SJF, Round Robin y Prioridad, con diagrama de Gantt y métricas de desempeño por algoritmo.",
    ],
    deployment:
      "Se compila con un Makefile en Linux, o en Windows con MinGW. Incluye manuales técnico y de usuario, y pruebas documentadas.",
    stack: ["C99", "GTK", "Make", "Linux · MinGW"],
    facts: [
      { value: "50", label: "procesos máx." },
      { value: "4", label: "políticas de planificación" },
      { value: "FIFO", label: "reemplazo de páginas" },
    ],
  },
  {
    slug: "pos",
    title: "Sistema de punto de venta",
    kicker: "Full-stack · Comercio",
    period: "ago – dic 2025",
    visibility: "public",
    repo: links.posRepo,
    summary:
      "Ventas, inventario, clientes y usuarios para un pequeño comercio, con acceso por roles, tickets y notificaciones por correo.",
    problem:
      "Un comercio necesitaba registrar ventas en tiempo real, mantener el inventario exacto, administrar clientes y personal, y generar reportes para los gerentes, con cada rol viendo solo lo que le corresponde.",
    architecture: [
      "Aplicación Flask sobre MySQL, con el esquema SQL y los procedimientos almacenados versionados en el repositorio.",
      "Tres roles (vendedor, gerente, administrador), aplicados en el backend y reflejados en la interfaz.",
      "Validación en cliente y servidor, incluida una protección contra inventario negativo; un proceso aparte envía notificaciones por SMTP.",
    ],
    deployment: "Corre como servidor Flask con MySQL, con la configuración SMTP en su propio archivo.",
    retrospective:
      "Siguiente iteración: reemplazar el hash MD5 de contraseñas por Argon2id y mover las credenciales SMTP a variables de entorno.",
    stack: ["Python", "Flask", "MySQL", "JavaScript"],
  },
];

const timeline: TimelineEntry[] = [
  {
    period: "jul 2026 – actual",
    current: true,
    title: "Ingeniero de Software y Seguridad en la Nube",
    org: "Unitam Uniformes",
    place: "Tampico, MX",
    points: [
      "Reportando directamente al gerente de TI y presentando avances al director general y jefes de área en una cadena de 111 sucursales (800 a 1,000 empleados), colidero la migración a Microsoft 365 (más de 800 buzones saliendo de un servidor de correo cPanel que se retirará en 2027). Como uno de cuatro Global Admins, soy responsable de las políticas de Acceso Condicional y MFA en Entra ID (en piloto), Defender for Office 365 y auditorías de acceso de socios y administradores; además investigué un ataque de password-spray desde más de 1,000 IP extranjeras confirmando cero cuentas comprometidas.",
      "Comparé cotizaciones de Microsoft 365 entre cuatro distribuidores en tres mezclas de licencias, proyectando un ahorro anual de MXN 650K a 914K (alrededor de USD 33K a 46K) al retirar el correo en cPanel, un antivirus de terceros y licencias perpetuas de Office.",
      "Construí pipelines de CI en GitHub Actions y despliegues con scripts a IIS en 7 repositorios internos de .NET: cada push y pull request ejecuta un script propio de detección de secretos (contraseñas de conexión SQL, llaves de Azure Storage, firmas SAS y archivos locales de configuración), verificación de sintaxis JavaScript y compilación Release; 6 repositorios activos también corren pruebas automatizadas (85 ejecuciones en main desde principios de noviembre, 83 en verde y cero credenciales expuestas en main), junto con scripts de PowerShell que escribí para publicar en IIS y verificar una ruta de salud HTTP 200.",
      "Llevo la gobernanza, auditorías estáticas (15+ herramientas revisadas) y remediación en .NET para ~30 colaboradores no técnicos que crean herramientas internas en Claude Team en 9 a 10 áreas (el registro auditado por Finanzas de 37 apps activas reporta 1,420+ horas manuales al mes liberadas para otras tareas, unas 7 FTEs): imparto talleres sobre clasificación de datos en tres niveles y reglas de datos personales bajo la LFPDPPP, y migro prototipos a apps .NET con autenticación en servidor y esquemas aislados de SQL Server detrás de una API interna (2 apps en uso diario con 36 usuarios activos y 630+ inicios de sesión/mes; 5 en pruebas o esperando rutas de API).",
      "Construí de principio a fin la integración con el canal de ventas de Mercado Libre en .NET 8 (terminada y en piloto sobre la aplicación de pruebas del marketplace): una API pública de webhooks en Azure verifica la identidad de la app y vendedor y reenvía notificaciones a una API interna, una cola en SQL Server y un servicio de Windows que procesa pedidos, inventario, guías de envío, facturas y cancelaciones con OAuth 2.0 (PKCE) y renovación automática de tokens.",
      "En nuestro ERP de C# en cinco capas (.NET Framework, WinForms, DevExpress) y procedimientos almacenados T-SQL, integré terminales bancarias BBVA Verifone mediante un servicio local de Windows (validado en pruebas para cobros e impresión de vouchers) y rastreé 70 tickets faltantes en reportes de ventas hasta una edición masiva que había cambiado el vendedor en 6,313 registros de clientes.",
      "Puse en operación un lote mensual en LightGBM para puntuación de abandono de clientes que escribe en SQL Server para una pantalla de reporte del ERP: 385K cortes de entrenamiento, PR-AUC de 0.617 contra 0.567 de una heurística de recencia, Brier score de 0.260 a 0.167, con un módulo único de variables compartido entre entrenamiento y puntuación.",
    ],
    tags: [
      "C#",
      ".NET 8",
      ".NET Framework",
      "SQL Server",
      "T-SQL",
      "Microsoft 365",
      "Entra ID",
      "Azure",
      "GitHub Actions",
      "Python",
      "LightGBM",
    ],
  },
  {
    period: "ene – jun 2026",
    title: "Intercambio académico, Ingeniería Informática",
    org: "Universidad de Burgos",
    place: "España",
    points: ["Intercambio universitario de un semestre en Ingeniería Informática."],
    tags: ["Ingeniería Informática"],
  },
  {
    period: "feb – dic 2025",
    title: "Fundador y Consultor de Seguridad TI, Infraestructura y Software",
    org: "Solbes Soluciones Inteligentes",
    place: "Tampico, MX",
    points: [
      "Fundé y dirigí mi propia práctica de seguridad TI, infraestructura y software a la medida para 10 a 12 negocios locales, atendiendo cada proyecto de principio a fin desde el levantamiento hasta el despliegue y soporte.",
      "Construí plataformas en contenedores de punto de venta e inventario (Python y Flask, TypeScript y Angular, PostgreSQL, Docker) con control de acceso por roles, desplegué servidores Linux y endurecí redes de clientes.",
      "Mis scripts de automatización redujeron la captura manual de datos en 60%.",
    ],
    tags: ["Python", "Flask", "TypeScript", "Angular", "PostgreSQL", "Docker", "Linux"],
  },
  {
    period: "ene 2023 – sep 2025",
    title: "Administrador de Sistemas e Infraestructura (Medio tiempo)",
    org: "CIYASA S.A. de C.V.",
    place: "Tampico, MX",
    points: [
      "Fui el único responsable de TI de la empresa. Mantuve servidores Linux y locales cerca de 99% de disponibilidad, construí una red con redundancia dual-ISP, administré recursos en Google Cloud y escribí herramientas en Python para monitoreo y automatización.",
    ],
    tags: ["Linux", "GCP", "Python", "Redes"],
  },
  {
    period: "ago 2022 – may 2027",
    title: "Ingeniería en Sistemas Computacionales",
    org: "Universidad Autónoma de Tamaulipas",
    place: "Tampico, MX",
    points: [
      "Promedio 9.13 / 10.00.",
      "Plan de estudios con álgebra lineal, probabilidad y estadística, métodos numéricos, algoritmos, sistemas operativos, redes y bases de datos, e IA y sistemas embebidos en el último año.",
    ],
    tags: ["Algoritmos", "Sistemas operativos", "Bases de datos", "IA"],
  },
];

const certifications: Certification[] = [
  { name: "Google Cybersecurity", code: "Certificado profesional", issuer: "Google", status: "earned", date: "jul 2026", href: credentialUrls.googleCyber },
  { name: "Microsoft Azure Data Fundamentals", code: "DP-900", issuer: "Microsoft", status: "earned", date: "jul 2026", href: credentialUrls.azureData },
  { name: "IT Specialist: Databases", issuer: "Certiport · Pearson VUE", status: "earned", date: "jul 2026", href: credentialUrls.itsDatabases },
  { name: "Generative AI Foundations", issuer: "Certiport · Pearson VUE", status: "earned", date: "jul 2026", href: credentialUrls.genAi },
];

export const es: Dictionary = {
  meta: {
    title: "Rodrigo Solbes · Ingeniería Full-Stack, Seguridad en la Nube y Sistemas",
    description:
      "Ingeniero de software y seguridad en la nube a cargo de la seguridad en Microsoft 365 y Entra ID, aplicaciones .NET, bases de datos SQL Server, pipelines CI en GitHub Actions e integraciones de marketplace para una cadena de 111 sucursales. Ciudadano español (UE) y mexicano.",
    ogLocale: "es_MX",
  },
  site: { name: "Rodrigo Solbes", location: "Tampico, México" },
  ui: {
    skipToContent: "Saltar al contenido",
    primaryNav: "Principal",
    backToTopAria: "volver arriba",
    githubProfile: "Perfil de GitHub",
    themeToggle: "Cambiar entre tema claro y oscuro",
    themeTitle: "Cambiar tema",
    languageSwitch: { label: "EN", aria: "View this page in English" },
    status: { built: "Construido", "in-progress": "En curso", planned: "Planeado" },
    opensNewTab: "se abre en una pestaña nueva",
    copied: "Copiado al portapapeles",
    now: "actual",
    target: "meta",
    cvLabel: "CV",
    cvAria: "Descargar CV (PDF)",
  },
  nav,
  hero: {
    nowBadge: "Ahora",
    nowText: "Coliderando la migración a Microsoft 365 y Entra ID para más de 800 buzones",
    tagline: "Ingeniería de software y sistemas *que puedes verificar.*",
    intro:
      "Soy ingeniero de software y seguridad en la nube en Tampico, México. Construyo y opero los sistemas de los que depende una cadena de 111 sucursales: su tenant de Microsoft 365 y Entra ID, su ERP en .NET, sus bases de datos SQL Server y las integraciones entre ellos. Llevo cada sistema desde el análisis inicial hasta producción, y prefiero el trabajo cuyo resultado se puede comprobar.",
    ctaPrimary: "Ver casos de estudio",
    ctaResume: "CV (PDF)",
    ctaContact: "Contacto",
    facts: [
      { label: "Enfoque", value: "Full-stack · Seguridad en la nube · CI/CD" },
      { label: "Ubicación", value: "Tampico, MX · ES / EN" },
      { label: "Puedo trabajar en", value: "UE (ciudadano español) · México" },
      { label: "Carrera", value: "Ing. en Sistemas · UAT ’27" },
    ],
  },
  figure: {
    status: "cargado · conciliado",
    title: "Esquema en estrella del almacén del presupuesto federal de México",
    description:
      "Una tabla de hechos central, hecho_gasto, con 1,285,233 filas, unida a doce tablas de dimensiones.",
    rows: "filas",
    caption:
      "Almacén del presupuesto federal, 2020–2025. Doce tablas de dimensiones alrededor de una tabla de hechos. Pasa el cursor sobre un nodo o tócalo.",
    notes: dimensionNotes,
  },
  abstract: {
    label: "Resumen",
    leadStrong: "Construyo y aseguro sistemas donde cada resultado se puede comprobar.",
    leadRest:
      "En mi trabajo colidero una migración a Microsoft 365 y Entra ID para más de 800 buzones, opero verificaciones CI en GitHub Actions en repositorios internos de .NET, remedio herramientas creadas por personal detrás de APIs autenticadas y esquemas aislados en SQL Server, y mantengo un ERP de 111 sucursales. Ya sea endureciendo identidad en la nube, operando una cola de webhooks o restringiendo un rol de base de datos, construyo con mínimo privilegio y prueba clara de lo que corrió. Disponible a tiempo completo. Soy ciudadano español (UE) y mexicano con DNI español vigente, por lo que puedo trabajar en cualquier país de la UE sin patrocinio de visa. Abierto a trabajo remoto o reubicación.",
    keywordsLabel: "Palabras clave",
    keywords: [
      ".NET full-stack",
      "Microsoft 365 y Entra ID",
      "pipelines CI/CD",
      "mínimo privilegio",
      "SQL Server y PostgreSQL",
      "seguridad de aplicaciones",
      "TypeScript y Next.js",
    ],
    principles: [
      {
        title: "Evidencia antes que afirmaciones",
        body: "Cada despliegue, conciliación y consulta lleva su prueba: una verificación HTTP 200 de salud, totales conciliados al peso o el SQL exacto ejecutado. Cuando los datos no sustentan un resultado, el sistema muestra ese vacío.",
      },
      {
        title: "Reproducible por defecto",
        body: "Las compilaciones, revisiones de secretos y pruebas corren en cada push y pull request. Las cargas de datos corren en una sola transacción con hashes registrados, y los procesos por lotes comparten un mismo módulo en pruebas y producción.",
      },
      {
        title: "Defensa en profundidad",
        body: "Las apps web nunca consultan tablas directamente, el rol de base de datos no confía en el validador y los scripts de CI atrapan credenciales antes de liberar. Cada frontera se prueba por lo que realmente bloquea.",
      },
    ],
  },
  work: {
    label: "Trabajo seleccionado",
    title: "Casos de estudio en ingeniería full-stack, seguridad en la nube y sistemas de datos.",
    lead: "Para cada uno: el problema operativo, la arquitectura, cómo opera y las cifras que lo respaldan.",
  },
  budget: {
    featured: "Destacado",
    context: "Proyecto independiente · Seguridad en bases de datos y validación SQL",
    period: "2026",
    name: "Motor de Consulta Presupuestaria · presupuesto-nlq-mx",
    headline: "Consulta 1.28M de filas del presupuesto federal de México en español detrás de un rol de PostgreSQL de mínimo privilegio y barreras SQL verificables.",
    viewRepo: "Ver repositorio",
    labels: { problem: "Problema", approach: "Enfoque", architecture: "Arquitectura", notes: "Notas de ingeniería" },
    problem:
      "México publica su presupuesto federal como datos abiertos, pero leerlo exige saber de análisis de datos y de contabilidad gubernamental. Las cifras viven en tablas con claves alfanuméricas que solo tienen sentido junto a catálogos externos; las reglas que las explican viven en PDF normativos. Los datos son abiertos, pero la mayoría de la gente no puede usarlos.",
    approach:
      "Un sistema que responde preguntas en español por una de dos rutas. La ruta de datos traduce la pregunta a SQL sobre una capa semántica documentada, lo valida, lo ejecuta con un rol de solo lectura y devuelve la tabla junto con la consulta exacta. La ruta documental recupera fragmentos de la normatividad oficial y responde con citas. Un enrutador elige la ruta, y el sistema se abstiene cuando la evidencia no alcanza para responder.",
    metrics: [
      { value: 1285233, suffix: "", label: "filas de hechos cargadas y conciliadas" },
      { value: 6, suffix: "", label: "ejercicios fiscales normalizados, 2020–2025" },
      { value: 12, suffix: "", label: "tablas de dimensiones" },
      { value: 11, suffix: "/11", label: "pruebas de seguridad aprobadas" },
    ],
    pipeline: {
      figure: "Fig. 2",
      caption: "Arquitectura del sistema y estado de construcción",
      input: { title: "Pregunta", detail: "En español, lenguaje natural" },
      router: { title: "Enrutador", detail: "LLM vs clasificador entrenado vs ambas rutas", status: "planned" },
      dataLane: "Ruta de datos · text-to-SQL",
      docLane: "Ruta documental · RAG",
      dataRoute,
      docRoute,
      foundationsLabel: "Cimientos",
      foundation,
      abstention:
        "Cualquiera de las dos rutas puede terminar en abstención. Cuando la evidencia no sustenta una respuesta, decirlo es la salida correcta.",
    },
    tabs: { integrity: "Integridad de datos", privilege: "Mínimo privilegio", evaluation: "Diseño de evaluación" },
    integrity: {
      title: "El CSV y el XLSX no coinciden.",
      body: [
        "La Secretaría de Hacienda publica cada ejercicio fiscal en CSV y en XLSX. Un cruce fila por fila mostró que no son equivalentes, así que el formato de origen se elige por año. Toda corrección queda declarada en una bitácora de normalización, porque una corrección silenciosa es indistinguible de alterar el dato.",
        "La carga corre en una sola transacción y termina conciliando conteos de filas y totales por etapa (aprobado, devengado, pagado) contra la fuente, al peso. Cualquier diferencia revierte la carga completa. Si la bitácora de carga existe, la validación pasó.",
      ],
      headers: { year: "Año", source: "Fuente", why: "Motivo" },
      reasons: [
        "El CSV pierde 10 filas",
        "El CSV pierde 2 filas y deja importes en blanco",
        "El CSV pierde 3 filas y agrega 828,067 filas de relleno",
        "El CSV pierde 1 fila y corrompe una clave",
        "El CSV reporta MXN 9,699 millones de más en el ramo 51",
        "Formatos idénticos; el CSV se lee más rápido",
      ],
      caption: "Tabla 1 · Formato de origen por ejercicio, de docs/bitacora_normalizacion.md",
    },
    privilege: {
      title: "La base de datos no confía en el validador.",
      body: [
        "El sistema ejecuta SQL escrito por un modelo de lenguaje, así que la seguridad no puede depender de que el validador acierte. El rol de consulta solo puede leer vistas: la capa semántica y un esquema crudo de paso directo, que es la condición de control del experimento. En PostgreSQL, una vista se ejecuta con los privilegios de su dueño, así que las vistas son la única puerta de entrada y las tablas base quedan fuera de alcance.",
        "Los ajustes de sesión se tratan como *salvaguardas*, no como *barreras*: la propia sesión puede cambiarlos con SET. Por eso el orquestador debe imponer su propio tiempo límite y usar sqlglot para rechazar SET y set_config(), un paso de validación actualmente en curso.",
      ],
      listing: `-- La capa semántica es la única puerta de entrada.
REVOKE ALL ON ALL TABLES IN SCHEMA presupuesto FROM consulta_nlq;
REVOKE CONNECT, TEMPORARY ON DATABASE presupuesto_nlq FROM PUBLIC;
GRANT  USAGE  ON SCHEMA semantica TO consulta_nlq;
GRANT  SELECT ON ALL TABLES IN SCHEMA semantica TO consulta_nlq;

-- Salvaguardas, no barreras: la sesión puede cambiarlas con SET.
ALTER ROLE consulta_nlq SET default_transaction_read_only = on;
ALTER ROLE consulta_nlq SET statement_timeout = '15s';
ALTER ROLE consulta_nlq CONNECTION LIMIT 5;`,
      listingCaption: "Listado 1 · Rol de mínimo privilegio, resumido de src/sql/03_rol_consulta.sql",
      checks: [
        "Corre realmente como el rol",
        "Lee la capa semántica",
        "Lee el esquema crudo (control del experimento)",
        "No lee las tablas base",
        "No escribe aunque se desactive el modo de solo lectura",
        "No crea tablas temporales",
        "Confinado a su base de datos",
        "Solo lectura por defecto",
        "Escritura bloqueada por defecto",
        "Tiempo límite configurado",
        "Tiempo límite efectivo (20 s → 15 s)",
      ],
      checksCaption:
        "Tabla 2 · 11 de 11 pruebas aprobadas contra valores exactos o códigos SQLSTATE (tests/verificar_rol_consulta.py). Barreras resaltadas.",
    },
    evaluation: {
      title: "Medir el sesgo, no esconderlo.",
      body: [
        "La exactitud se mide por ejecución contra un conjunto de preguntas verificado a mano: se comparan los resultados, no el texto del SQL. Las preguntas tienen dos orígenes que se analizan por separado: solicitudes de transparencia reales de ciudadanos, citadas textualmente, y preguntas generadas con asistencia de un LLM a partir de una matriz de cobertura del esquema. Si el sistema acierta más en las generadas, esa diferencia mide su sesgo.",
        "Solo las preguntas verificadas por una persona entran a un experimento. La documentación que recibe el modelo se congeló en su versión 1 el 21 de septiembre de 2026 y cada pregunta tiene fecha, así que la mejora puede reportarse por separado para las preguntas anteriores y posteriores al congelamiento.",
      ],
      ladderLabel: "Escalera experimental · 3 corridas cada una",
      ladder: [
        { id: "C1", title: "Solo esquema", detail: "1a tablas crudas · 1b vistas semánticas" },
        { id: "C2", title: "+ Documentación", detail: "Comentarios de columnas y reglas de clasificación" },
        { id: "C3", title: "+ Ejemplos recuperados", detail: "Preguntas resueltas similares en el prompt" },
        { id: "C4", title: "+ Autocorrección", detail: "Reintento ante errores de ejecución" },
      ],
      behaviorLabel: "Comportamiento esperado · 61 redactadas",
      behaviors: ["Responder", "Ambigua", "Abstenerse"],
      behaviorNote:
        "Las solicitudes ciudadanas reales tienden a ser no respondibles: el 78% de los tres primeros lotes pedía datos que el almacén no contiene. Por eso se generan preguntas respondibles adicionales.",
      rqLabel: "Preguntas de evaluación",
      researchQuestions: [
        "¿Con qué exactitud puede un LLM generar SQL a partir de preguntas en español sobre datos presupuestarios públicos?",
        "¿Qué tipos de contexto (documentación de clasificaciones, ejemplos recuperados) mejoran esa exactitud?",
        "¿Con qué fidelidad se sustentan las respuestas documentales en las fuentes citadas?",
        "¿Con qué exactitud puede el sistema elegir la ruta correcta para cada pregunta?",
        "¿Qué proporción de preguntas no respondibles reconoce correctamente el sistema como no respondibles?",
      ],
    },
  },
  financeCoach: {
    featured: "Destacado · Full-stack",
    context: "Proyecto personal",
    period: "oct 2026",
    status: "En línea",
    name: "AI Money Coach · finance-coach",
    headline:
      "Un planificador de pagos full-stack que organiza cada pago alrededor de las nóminas semanales y ejecuta toda la aritmética en un motor determinista con pruebas.",
    viewRepo: "Ver repositorio",
    labels: {
      app: "La app",
      problem: "Problema",
      approach: "Enfoque",
      agent: "Cómo funciona el sistema",
      decisions: "Decisiones de ingeniería",
    },
    screens: [
      { id: "coach", label: "Coach", alt: "El coach organizando los pagos de cada nómina, con montos y fechas" },
      {
        id: "dashboard",
        label: "Panel",
        alt: "Panel con efectivo disponible, próximos pagos con saldo acumulado y los meses siguientes",
      },
      { id: "statement", label: "Estado de cuenta", alt: "Movimientos leídos de un estado de cuenta, listos para revisarse antes de guardar" },
      { id: "spending", label: "Gastos", alt: "Gastos por categoría, principales comercios y la lista de movimientos" },
    ],
    phoneAlt: "El panel en un teléfono, instalado como app",
    screensNote: "Las capturas usan datos ficticios.",
    problem:
      "Las apps de los bancos muestran saldos, pero no dicen si los pagos próximos caben dentro de los ciclos de nómina semanal. Con varias tarjetas, meses sin intereses (MSI) y préstamos pequeños, la pregunta real es de tiempos: qué vence antes del próximo pago y qué parte de cada saldo hay que liquidar completa para no pagar intereses.",
    approach:
      "Construí una aplicación full-stack en Next.js 16 y TypeScript donde toda la aritmética de dinero corre en un motor de cálculo determinista en código, nunca en el LLM. El asistente llama 20 herramientas tipadas y validadas con Zod para consultar y actualizar cuentas, planes y movimientos, y procesa estados de cuenta en PDF, archivos CSV y capturas de pantalla en filas que el usuario revisa antes de guardar. Cada push al repositorio en GitHub se despliega automáticamente a Vercel.",
    metrics: [
      { value: 79, suffix: "", label: "pruebas Vitest en motor, pagos, fechas, formularios, herramientas y bloqueo de acceso" },
      { value: 20, suffix: "", label: "herramientas tipadas para consultar, calcular y actualizar registros" },
      { value: 3, suffix: "", label: "formatos de entrada: PDF, CSV, captura" },
      { value: 2, suffix: "", label: "idiomas de respuesta: español e inglés" },
    ],
    agent: {
      ask: { title: "Preguntas", detail: "“Organiza mis próximas 4 nóminas”" },
      model: { title: "Claude", detail: "Ciclo de herramientas con streaming y razonamiento adaptativo" },
      answer: { title: "Respuesta", detail: "En streaming; cada cifra sale de una herramienta" },
      toolsTitle: "20 herramientas",
      groups: [
        {
          title: "Consultar",
          tools: [
            "get_financial_overview",
            "get_cash_flow",
            "get_monthly_projection",
            "get_spending_summary",
            "search_transactions",
            "list_records",
            "list_payment_targets",
            "list_memories",
          ],
        },
        { title: "Calcular", tools: ["calculate", "plan_payoff"] },
        {
          title: "Actuar",
          tools: [
            "save_record",
            "delete_record",
            "record_payment",
            "record_money_in",
            "log_transaction",
            "update_transaction",
            "delete_transaction",
            "set_profile",
            "remember",
            "forget",
          ],
        },
      ],
      engine: {
        title: "Motor de cálculo",
        detail: "Fecha límite a partir de la fecha de corte · MSI vs saldo a pagar completo · saldo de efectivo en cada día de pago",
      },
      store: { title: "libSQL / Turso", detail: "Cuentas, planes, movimientos, metas e historial del chat" },
    },
    decisions: [
      {
        title: "Los cálculos en código, no en el modelo",
        body: "El LLM nunca hace aritmética. Un motor determinista cubierto por 79 pruebas de Vitest (en lógica del motor, pagos, fechas, validaciones de formularios, herramientas y bloqueo de inicio de sesión) calcula cada calendario, fecha límite y saldo.",
      },
      {
        title: "Herramientas que actúan, con salvaguardas",
        body: "Las entradas se validan con Zod antes de ejecutar cualquier herramienta. Registrar un pago actualiza saldos, avance de mensualidades y fechas límite en un solo lote, con protección contra duplicados.",
      },
      {
        title: "Extracción con revisión humana",
        body: "Los estados de cuenta y comprobantes se leen con salida estructurada validada por esquema. Las capturas que se traslapan se deduplican en una sola solicitud y cada movimiento se revisa antes de guardarse.",
      },
      {
        title: "Despliegues automáticos en Vercel e historial estable para caché",
        body: "Cada push al repositorio en GitHub se despliega automáticamente en Vercel. Las conversaciones mantienen un prompt de sistema fijo y un historial de mensajes de solo agregado para conservar el caché entre turnos.",
      },
    ],
  },
  caseStudiesUi: {
    repository: "Repositorio",
    forProject: "de",
    tabs: { problem: "Problema", architecture: "Arquitectura", deployment: "Despliegue" },
    alsoOnGithub: "También en GitHub",
  },
  caseStudies,
  archive: [
    {
      name: "smart-home",
      detail: "Sensores ESP32 (temperatura, humedad, movimiento, luz) con un panel en tiempo real en Firebase y control de dispositivos",
      lang: "ESP32 · Firebase",
      href: links.smartHomeRepo,
    },
    {
      name: "puntodventa",
      detail: "Prototipo multiplataforma de punto de venta con Firebase",
      lang: "Flutter",
      href: links.puntodventaRepo,
    },
    {
      name: "login-casita-azul",
      detail: "Primer prototipo en Angular del inicio de sesión de Casita Azul",
      lang: "Angular",
      href: links.loginCasitaAzulRepo,
    },
  ],
  experience: {
    label: "Experiencia y credenciales",
    title: "Tres años a cargo de software, seguridad e infraestructura de principio a fin.",
    lead: "De servidores Linux y mi propia consultoría de seguridad y software a Microsoft 365, pipelines CI en GitHub Actions y sistemas .NET en 111 sucursales.",
    labels: {
      timeline: "Trayectoria",
      recognition: "Reconocimientos",
      certifications: "Certificaciones",
      verifiable: "credenciales verificables",
      capabilities: "Capacidades",
      verify: "Verificar credencial",
      earned: "Obtenida",
      inProgress: "En curso",
      ctf: "Capture the Flag",
    },
    timeline,
    awards: [
      { place: "1.er lugar · equipo", event: "MetaRed Mexico National Cybersecurity CTF Championship", year: "2025" },
      { place: "1.er lugar · equipo", event: "ANIEI Cybersecurity CTF at ANUIES-TIC", year: "2025" },
    ],
    certifications,
    capabilities: [
      {
        area: "Nube, seguridad y DevOps",
        items: [
          "CI/CD (GitHub Actions, Vercel)",
          "Microsoft Azure (App Service, Storage)",
          "Microsoft 365 y Entra ID (Global Admin, Acceso Condicional, Defender for Office 365)",
          "Exchange Online",
          "GCP",
          "Docker",
          "Linux",
          "Git",
        ],
      },
      {
        area: "Lenguajes",
        items: ["Python", "TypeScript", "JavaScript", "C#", "SQL (T-SQL, PostgreSQL)", "PowerShell", "Bash", "C", "Java"],
      },
      {
        area: "Backend, web y datos",
        items: [".NET", "APIs REST", "Webhooks", "Next.js", "Angular", "Flask", "SQL Server", "PostgreSQL", "LightGBM", "sqlglot"],
      },
      {
        area: "Idiomas",
        items: ["Español (nativo)", "Inglés (profesional completo)"],
      },
    ],
  },
  contact: {
    label: "Contacto",
    title: "Construyamos sistemas que la gente pueda *comprobar*.",
    body: "Disponible a tiempo completo. Soy ciudadano español (UE) y mexicano con DNI español vigente, por lo que puedo trabajar en cualquier país de la UE sin patrocinio de visa. Abierto a trabajo remoto o reubicación en puestos de ingeniería full-stack, seguridad en la nube y sistemas. Respondo en español o inglés.",
    email: "Escríbeme",
    resume: "CV (PDF)",
    resumeHref: null,
  },
  footer: {
    colophon: "Tipografías Geist, Geist Mono y Newsreader. Hecho con Next.js, Tailwind CSS y Motion.",
    backToTop: "Volver arriba",
  },
};
