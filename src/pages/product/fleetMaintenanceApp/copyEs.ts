import type { FleetMaintenanceAppCopy } from "./types";

export const fleetMaintenanceAppCopyEs: FleetMaintenanceAppCopy = {
  pageFaqs: [
    {
      question: "¿Qué es una app de mantenimiento de flotas?",
      answer:
        "Permite gestionar servicios, kilometraje y recordatorios de varios vehículos desde una sola herramienta. CarCare Diary está pensada para pequeñas flotas que necesitan documentación de mantenimiento antes que logística compleja.",
    },
    {
      question: "¿Cómo organiza CarCare Diary las revisiones de la flota?",
      answer:
        "Cada vehículo tiene su registro. Anotas aceite, frenos, filtros y otros trabajos con fecha, kilómetros, piezas y notas, creando una cronología independiente.",
    },
    {
      question: "¿Puedo poner recordatorios para cada vehículo?",
      answer:
        "Sí. La app calcula cuándo toca cada trabajo según los intervalos que configures, las revisiones registradas y el kilometraje actual.",
    },
    {
      question: "¿Cómo se controla el kilometraje de una flota?",
      answer:
        "Introduces el cuentakilómetros de cada unidad. La lectura queda asociada a los trabajos y permite calcular los intervalos siguientes.",
    },
    {
      question: "¿Puedo consultar los costes de mantenimiento de toda la flota?",
      answer:
        "Puedes registrar costes por revisión. Las funciones de analítica del plan correspondiente permiten consultar gastos por vehículo y, con Pro, una visión global de la flota.",
    },
    {
      question: "¿Puedo compartir el historial de un vehículo?",
      answer:
        "Sí. Se puede generar un enlace público de solo lectura a la información compartible del vehículo, útil al venderlo o consultar con un taller.",
    },
    {
      question: "¿CarCare Diary es gratis para una flota?",
      answer:
        "Puedes empezar con el plan Gratis, que cubre un vehículo. Base permite hasta 3 y Pro permite gestionar más, según el plan vigente. Todos incluyen registros, kilometraje, recordatorios e historial compartible; la analítica avanzada depende del plan.",
    },
  ],
  seo: {
    title: "App de mantenimiento de flotas: revisiones y avisos | CarCare Diary",
    description:
      "Lleva los registros de mantenimiento, kilometraje y recordatorios de una flota pequeña en una sola aplicación móvil.",
    path: "/es/app-mantenimiento-flotas",
    jsonLdSoftwareDescription:
      "Aplicación para registrar revisiones, kilometraje y recordatorios de mantenimiento por vehículo, con historial de servicios organizado para flotas pequeñas.",
  },
  hero: {
    eyebrow: "CarCare Diary",
    titleLine: "App de mantenimiento de flotas",
    titleAccent: "para revisiones, kilómetros y recordatorios",
    body:
      "CarCare Diary ayuda a organizar los registros de mantenimiento de los vehículos de tu empresa desde una app para iPhone y Android. Anota cada servicio, controla el kilometraje y consulta cuándo toca la próxima revisión de cada vehículo.",
    subline: "Empieza gratis · Planes para varios vehículos",
    imageAlt: "App CarCare Diary con registros de mantenimiento y recordatorios de vehículos de una flota",
  },
  features: {
    eyebrow: "Funciones de mantenimiento",
    heading: "Qué ofrece la app de mantenimiento de flotas",
    intro:
      "Registros, kilometraje y vencimientos por vehículo, a partir de las revisiones que anotas.",
    items: [
      {
        title: "Registro independiente por vehículo",
        description:
          "Cada unidad tiene su propio diario. Anota cambios de aceite, frenos, neumáticos, líquidos y filtros con fecha, kilómetros, piezas utilizadas y observaciones.",
      },
      {
        title: "Kilometraje de cada vehículo",
        description:
          "Actualiza el cuentakilómetros desde la app. Cada entrada conserva los kilómetros para calcular intervalos y comprobar cuánto se ha recorrido desde el último servicio.",
      },
      {
        title: "Avisos por tipo de mantenimiento",
        description:
          "Configura intervalos para aceite, frenos, neumáticos y otros trabajos. CarCare Diary utiliza el historial y los kilómetros actuales para mostrar lo próximo a vencer.",
      },
      {
        title: "Historial de mantenimiento completo",
        description:
          "Todos los registros forman una cronología por vehículo, con fechas y kilometraje, organizada por categorías.",
      },
      {
        title: "Seguimiento de gastos",
        description:
          "Anota el coste de cada revisión y, con las funciones del plan correspondiente, consulta el gasto por vehículo y ayuda a planificar presupuestos.",
      },
      {
        title: "Historial compartible",
        description:
          "Genera un enlace a los registros públicos de cualquier vehículo para facilitar consultas con talleres, compradores o aseguradoras, sin necesidad de que tengan cuenta.",
      },
    ],
    secondaryImageAlt:
      "Categorías de CarCare Diary con revisiones próximas, vencidas y recordatorios",
  },
  steps: {
    eyebrow: "Cómo funciona",
    heading: "Así configuras la flota",
    intro:
      "Añade el vehículo, actualiza el kilometraje y registra las revisiones, en unos pocos pasos.",
    items: [
      {
        number: "01",
        title: "Añade cada vehículo",
        body:
          "Introduce marca, modelo, año y matrícula. Añade tantos como permita tu plan; cada uno tendrá su registro y calendario de avisos.",
      },
      {
        number: "02",
        title: "Introduce el kilometraje actual",
        body:
          "Registra la lectura del cuentakilómetros para que los recordatorios por distancia tengan una referencia inicial.",
      },
      {
        number: "03",
        title: "Anota cada revisión",
        body:
          "Después de un trabajo, registra tipo de servicio, fecha, kilómetros, piezas y notas. El historial se va construyendo.",
      },
      {
        number: "04",
        title: "Consulta qué toca",
        body: "La app muestra qué servicios están al día, cuáles se aproximan y cuáles están vencidos.",
      },
      {
        number: "05",
        title: "Mantén los kilómetros actualizados",
        body:
          "Actualiza el cuentakilómetros con regularidad para conservar la precisión de los recordatorios.",
      },
    ],
  },
  who: {
    eyebrow: "¿Para quién es?",
    heading: "Perfiles habituales de una flota",
    intro: "CarCare Diary ayuda a organizar el mantenimiento de varios vehículos.",
    personas: [
      {
        title: "Oficios y empresas de servicios",
        description:
          "Construcción, fontanería, electricidad y otros negocios con furgonetas de trabajo que necesitan revisar vehículos sin descuidar operaciones.",
      },
      {
        title: "Equipos que siguen intervalos",
        description:
          "Quienes gestionan revisiones programadas de varios vehículos y prefieren avisos basados en servicios reales.",
      },
      {
        title: "Empresas que documentan sus vehículos",
        description:
          "Negocios y particulares que necesitan un historial por vehículo que puedan consultar y compartir desde el primer día.",
      },
    ],
  },
  lightweight: {
    eyebrow: "Alternativa sencilla",
    heading: "Sin el exceso de la telemática",
    body1:
      "Para documentar el mantenimiento, las flotas pequeñas no necesitan una plataforma telemática completa. CarCare Diary se centra en las revisiones y el historial.",
    body2:
      "App móvil, registros claros y recordatorios por vehículo, sin hardware obligatorio.",
    enterpriseLabel: "Las plataformas empresariales suelen incluir",
    ccdLabel: "CarCare Diary se centra en",
    enterprise: [
      "Hardware de telemática y GPS",
      "Puntuaciones de comportamiento del conductor",
      "Planificación de rutas y despachos",
      "Integraciones de combustible y gastos",
      "Flujos regulatorios complejos",
      "Contratos empresariales e instalación de sistemas",
    ],
    ccd: [
      "Registrar todos los tipos de revisiones",
      "Control manual de kilometraje para calcular intervalos",
      "Recordatorios basados en el historial real",
      "Gastos de mantenimiento por vehículo (según plan)",
      "Enlaces para compartir el historial de cada vehículo",
      "App móvil con alta sencilla, sin dispositivos adicionales",
    ],
    relatedPrefix: "Consulta también:",
    links: [
      { to: "/es/gestion-mantenimiento-flotas", label: "Gestión del mantenimiento de flotas" },
      { to: "/es/app-mantenimiento-coche", label: "App de mantenimiento del coche" },
      { to: "/es/registro-mantenimiento-vehiculo", label: "Registro del vehículo" },
    ],
  },
  faq: {
    eyebrow: "Preguntas frecuentes",
    heading: "Preguntas frecuentes sobre el mantenimiento de flotas",
    intro:
      "Cómo ayuda CarCare Diary a las flotas pequeñas a documentar revisiones y no perder de vista los vencimientos.",
  },
  cta: {
    eyebrow: "Descargar app",
    heading: "Mantén organizadas las revisiones de toda tu flota",
    body:
      "Registra cada servicio, controla el kilometraje y consulta lo que toca hacer en cada vehículo desde CarCare Diary.",
    links: [
      { to: "/es/gestion-mantenimiento-flotas", label: "Gestión de flotas" },
      { to: "/es/historial-mantenimiento-coche", label: "Historial del coche" },
      { to: "/es/blog/como-registrar-mantenimiento-coche", label: "Guía para registrar revisiones" },
    ],
  },
};
