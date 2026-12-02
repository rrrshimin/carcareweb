import type { SmbFleetPageCopy } from "../shared/smbFleetPageTypes";

export const smallBusinessFleetManagementAppCopyEs: SmbFleetPageCopy = {
  pageFaqs: [
    {
      question: "¿Cuál es la mejor app de flotas para una pequeña empresa?",
      answer:
        "Si lo que necesitas es registrar revisiones y kilometraje sin GPS ni planificación de rutas, una app ligera como CarCare Diary puede ser suficiente. Organiza el mantenimiento de varios vehículos, sus avisos e historiales compartibles.",
    },
    {
      question: "¿Necesito GPS para gestionar el mantenimiento?",
      answer:
        "No. El GPS resulta útil para operaciones en tiempo real, pero no es imprescindible para registrar servicios. En CarCare Diary introduces el kilometraje manualmente para calcular los próximos intervalos.",
    },
    {
      question: "¿Puedo controlar varios vehículos de empresa?",
      answer:
        "Sí, en planes de pago. Cada vehículo tiene su propio historial, kilometraje y recordatorios. El plan Gratis cubre un vehículo; Base admite hasta 3 y Pro permite gestionar más, según el plan vigente.",
    },
    {
      question: "¿Puedo sustituir una hoja de cálculo por CarCare Diary?",
      answer:
        "Sí. La app ofrece registros estructurados y accesibles desde el teléfono, además de enlaces para compartir el historial de los vehículos con otras personas.",
    },
    {
      question: "¿Puedo registrar furgonetas y camiones?",
      answer:
        "Sí. CarCare Diary permite añadir coches, furgonetas, camiones y otros vehículos de motor con marca, modelo, año y matrícula.",
    },
    {
      question: "¿Cómo funcionan los avisos en una flota pequeña?",
      answer:
        "Cada vehículo tiene sus intervalos. Al registrar una revisión se guardan fecha y kilometraje; tú configuras el siguiente intervalo, por ejemplo, cada 10.000 km o seis meses, y la app muestra cuándo toca.",
    },
  ],
  seo: {
    title: "Control de mantenimiento de vehículos de empresa | CarCare Diary",
    description:
      "Organiza las revisiones, kilómetros, recordatorios e historial de los vehículos de tu pequeña empresa desde una app sencilla.",
    path: "/es/mantenimiento-vehiculos-pequenas-empresas",
    jsonLdSoftwareDescription:
      "App para gestionar revisiones, kilometraje, recordatorios e historial compartible de los vehículos de una pequeña empresa.",
  },
  hero: {
    eyebrow: "CarCare Diary",
    titleLine: "Control de vehículos de pequeñas empresas",
    titleAccent: "para gestionar su mantenimiento",
    body:
      "CarCare Diary es una app para iPhone y Android que permite organizar los servicios, kilómetros, recordatorios e historiales de los vehículos de trabajo. Sin el coste ni la complejidad de un sistema empresarial completo.",
    subline: "Empieza gratis · Planes para varios vehículos · Sin necesidad de GPS",
    imageAlt: "App CarCare Diary con registros de revisiones para vehículos de una pequeña empresa",
  },
  problem: {
    heading: "Muchas flotas pequeñas dependen de la memoria, facturas y hojas de cálculo",
    body:
      "Cuando las revisiones se controlan de forma informal, es fácil olvidarlas. Los servicios se atrasan y faltan registros cuando surge una incidencia o se vende un vehículo. CarCare Diary te ayuda a documentarlo todo desde el móvil.",
  },
  features: {
    heading: "Seguimiento del mantenimiento pensado para pequeñas empresas",
    intro:
      "Sin GPS, planificación de rutas ni gestión de conductores: solo registros de servicio claros para cada vehículo de la empresa.",
    items: [
      {
        title: "Varios vehículos, registros separados",
        description:
          "Añade coches, furgonetas y camionetas de la empresa. Cada uno tendrá su propia ficha, historial y recordatorios.",
      },
      {
        title: "Control del kilometraje",
        description:
          "Registra los kilómetros en cada revisión para conocer cuánto se ha recorrido desde el último trabajo y mantener el historial preciso.",
      },
      {
        title: "Recordatorios por fecha y kilómetros",
        description:
          "Define intervalos por tiempo, distancia o ambos. Comprueba cuándo se aproxima una revisión antes de que venza.",
      },
      {
        title: "Resumen de revisiones próximas y atrasadas",
        description:
          "Ve de un vistazo qué vehículos necesitan atención, sin comprobar cada ficha por separado.",
      },
      {
        title: "Notas e historial de cada servicio",
        description:
          "Guarda el taller o mecánico, piezas sustituidas, líquidos y observaciones junto a cada intervención.",
      },
      {
        title: "Enlaces para compartir registros",
        description:
          "Comparte el historial público de cada vehículo con talleres, empleados, compradores o terceros que lo necesiten, sin dar acceso a la cuenta.",
      },
    ],
  },
  useCases: {
    heading: "Quién usa CarCare Diary para flotas pequeñas",
    items: [
      {
        title: "Oficios y servicios técnicos",
        detail:
          "Fontaneros, electricistas, técnicos de climatización y otros equipos con furgonetas que necesitan registrar revisiones sin software empresarial complejo.",
      },
      {
        title: "Reparto y operaciones locales",
        detail:
          "Pequeñas mensajerías, repartidores y comercios con uno o varios vehículos que quieren mantener al día sus revisiones.",
      },
      {
        title: "Inmobiliarias y coches de empresa",
        detail:
          "Empresas con vehículos comerciales o para personal que necesitan historial claro y mantenimiento puntual.",
      },
      {
        title: "Equipos que comparten vehículos",
        detail:
          "Oficinas, asociaciones o negocios donde varias personas utilizan los mismos coches y conviene documentar sus revisiones.",
      },
    ],
  },
  lightweight: {
    heading: "Por qué una app sencilla suele bastar para una flota pequeña",
    intro:
      "El software empresarial de flotas está pensado para organizaciones grandes con responsables dedicados. Si tienes pocos vehículos, probablemente necesitas registros, recordatorios e historial desde el móvil.",
    withoutLabel: "Sin CarCare Diary",
    withLabel: "Con CarCare Diary",
    calloutPrefix: "¿Necesitas una visión más general?",
    calloutLinks: [
      { to: "/es/gestion-mantenimiento-flotas", label: "Gestión de mantenimiento de flotas" },
      { to: "/es/app-mantenimiento-flotas", label: "App de mantenimiento de flotas" },
    ],
    without: [
      "Historial repartido entre WhatsApp, correos y facturas",
      "Dependencia de recordar qué se hizo y cuándo",
      "Dificultad para ver trabajos atrasados de toda la flota",
      "Documentación desordenada cuando se vende un coche",
    ],
    with: [
      "Cada revisión con fecha y kilometraje por vehículo",
      "Recordatorios calculados desde los servicios registrados",
      "Revisiones próximas y vencidas en una sola vista",
      "Historial compartible preparado para enviarlo",
    ],
  },
  faqHeading: "Preguntas frecuentes",
  cta: {
    heading: "Mantén al día los vehículos de tu negocio",
    body: "Empieza gratis con un vehículo. Guarda las revisiones y el kilometraje de cada unidad desde el móvil, con planes para ampliar la flota.",
    alsoSeePrefix: "También:",
    links: [
      { to: "/es/mantenimiento-flotas-alquiler-coches", label: "Flotas de alquiler" },
      { to: "/es/recordatorios-mantenimiento-coche", label: "Recordatorios de revisión" },
      { to: "/es/app-mantenimiento-coche", label: "App de mantenimiento" },
    ],
  },
};
