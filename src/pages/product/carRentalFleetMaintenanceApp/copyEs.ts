import type { SmbFleetPageCopy } from "../shared/smbFleetPageTypes";

export const carRentalFleetMaintenanceAppCopyEs: SmbFleetPageCopy = {
  pageFaqs: [
    {
      question: "¿Puedo usar CarCare Diary para una pequeña flota de alquiler?",
      answer:
        "Sí. Cada vehículo dispone de ficha, revisiones, kilometraje y recordatorios propios. No hay un límite específico de entradas por vehículo y puedes compartir el historial mediante un enlace.",
    },
    {
      question: "¿CarCare Diary gestiona reservas o contratos de alquiler?",
      answer:
        "No. Se centra en el mantenimiento, el kilometraje y las revisiones. No incluye reservas, contratos, cobros ni gestión de pagos; necesitarías otra herramienta para esas operaciones.",
    },
    {
      question: "¿Puedo controlar revisiones por kilómetros?",
      answer:
        "Sí. Introduces la lectura del cuentakilómetros y puedes definir intervalos, por ejemplo, cada 10.000 km, por fecha o ambos. Al registrar un servicio, se guardan los kilómetros de ese momento.",
    },
    {
      question: "¿Puedo mantener separado el historial de cada coche?",
      answer:
        "Sí. Cada unidad tiene su propio registro de revisiones, kilometraje y calendario de avisos. Puedes consultar su historial completo de forma independiente.",
    },
    {
      question: "¿Puedo compartir las revisiones de un vehículo de alquiler?",
      answer:
        "Sí. Puedes generar un enlace público al historial compartible. Quien lo reciba puede ver los trabajos documentados sin crear una cuenta. Es útil al consultar con aseguradoras, colaboradores o compradores.",
    },
    {
      question: "¿Cuántos vehículos puedo gestionar?",
      answer:
        "El plan Gratis cubre uno. Base permite hasta 3 y Pro permite gestionar más, según el plan vigente, sin tarifas individuales por registrar revisiones.",
    },
  ],
  seo: {
    title: "Mantenimiento de flotas de coches de alquiler | CarCare Diary",
    description:
      "Controla revisiones, kilometraje, recordatorios e historial de cada coche de alquiler desde una app móvil sencilla.",
    path: "/es/mantenimiento-flotas-alquiler-coches",
    jsonLdSoftwareDescription:
      "App de mantenimiento de flotas de alquiler para registrar servicios, kilometraje, recordatorios e historial por vehículo.",
  },
  hero: {
    eyebrow: "CarCare Diary",
    titleLine: "App de mantenimiento para coches de alquiler",
    titleAccent: "con registros y recordatorios por vehículo",
    body:
      "CarCare Diary es una app para iPhone y Android que te ayuda a controlar las revisiones, el kilometraje, los recordatorios y el historial compartible de cada coche de alquiler. Sin hojas de cálculo ni configuraciones complicadas.",
    subline: "Empieza gratis · Planes para varios vehículos",
    imageAlt: "CarCare Diary para flotas de alquiler con registros de revisión por vehículo",
  },
  problem: {
    heading: "Muchos conductores utilizan los coches de alquiler y los registros se desordenan",
    body:
      "Cuando varias personas conducen el mismo vehículo, se pierden las facturas y se olvidan las revisiones. Acaba siendo difícil responder «¿cuándo fue el último servicio?». CarCare Diary mantiene un historial independiente para cada coche, accesible desde el móvil.",
  },
  features: {
    heading: "Seguimiento de revisiones para flotas de alquiler",
    intro:
      "No incluye reservas, asignación de vehículos ni GPS: se centra en registrar mantenimiento y avisos de cada unidad.",
    items: [
      {
        title: "Mantenimiento por vehículo",
        description:
          "Cada coche de alquiler tiene su propia ficha y registro. Cambios de aceite, frenos, neumáticos y filtros quedan asociados a la unidad correcta.",
      },
      {
        title: "Kilometraje y fechas de servicio",
        description:
          "Anota el cuentakilómetros en cada revisión para saber cuántos kilómetros han pasado desde el último trabajo.",
      },
      {
        title: "Revisa qué toca próximamente",
        description:
          "Los avisos se calculan a partir del historial y el kilometraje actual, para detectar una revisión antes de que se atrase.",
      },
      {
        title: "Notas, piezas y líquidos",
        description:
          "Guarda el mecánico, piezas sustituidas, fluidos y observaciones en cada entrada de mantenimiento.",
      },
      {
        title: "Historial completo por coche",
        description:
          "Consulta todas las revisiones registradas, en orden, sin buscar entre carpetas y hojas de cálculo.",
      },
      {
        title: "Comparte los registros",
        description:
          "Genera un enlace público al historial compartible para compradores, aseguradoras, colaboradores o personal que lo necesite.",
      },
    ],
  },
  useCases: {
    heading: "Para quién encaja la app en flotas de alquiler",
    items: [
      {
        title: "Pequeñas flotas de alquiler",
        detail:
          "Controla cambios de aceite, neumáticos y mantenimiento programado de varios coches sin recurrir a una hoja de cálculo.",
      },
      {
        title: "Anfitriones de alquiler entre particulares",
        detail:
          "Documenta las revisiones de vehículos anunciados en plataformas de alquiler y comparte el historial si es útil para generar confianza.",
      },
      {
        title: "Empresas locales de alquiler",
        detail:
          "Mantén una ficha clara para cada coche y comprueba qué necesita antes de que se convierta en un problema.",
      },
      {
        title: "Coches de empresa compartidos",
        detail:
          "Organiza el mantenimiento de unidades utilizadas por varios empleados o departamentos, con un registro independiente por vehículo.",
      },
    ],
  },
  lightweight: {
    heading: "Por qué un registro de mantenimiento es mejor que una hoja de cálculo",
    intro:
      "Una flota de alquiler necesita información accesible cuando surge una revisión, no un archivo que nadie encuentra.",
    withoutLabel: "Sin app de mantenimiento",
    withLabel: "Con CarCare Diary",
    without: [
      "Historial disperso entre facturas y documentos",
      "Recuerdas de memoria qué se hizo y cuándo",
      "No sabes fácilmente qué coche está atrasado",
      "Cuesta documentar el mantenimiento al vender o asegurar",
    ],
    with: [
      "Cada revisión con fecha y kilómetros por coche",
      "Próximos servicios y vencimientos visibles de un vistazo",
      "Enlace para compartir el historial de cualquier unidad",
      "Registros ordenados y disponibles desde el móvil",
    ],
    calloutPrefix: "También puedes consultar:",
    calloutLinks: [
      { to: "/es/gestion-mantenimiento-flotas", label: "Gestión de mantenimiento de flotas" },
      { to: "/es/app-mantenimiento-flotas", label: "App de mantenimiento de flotas" },
    ],
  },
  faqHeading: "Preguntas frecuentes",
  cta: {
    heading: "Empieza a registrar el mantenimiento de tus coches de alquiler",
    body:
      "Empieza gratis. Mantén ordenadas las revisiones de cada coche de alquiler directamente desde tu móvil.",
    alsoSeePrefix: "También:",
    links: [
      { to: "/es/mantenimiento-vehiculos-pequenas-empresas", label: "Vehículos de pequeñas empresas" },
      { to: "/es/app-mantenimiento-coche", label: "App de mantenimiento del coche" },
    ],
  },
};
