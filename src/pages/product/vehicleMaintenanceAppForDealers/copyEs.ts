import type { SmbFleetPageCopy } from "../shared/smbFleetPageTypes";

export const vehicleMaintenanceAppForDealersCopyEs: SmbFleetPageCopy = {
  pageFaqs: [
    {
      question: "¿Pueden los concesionarios registrar revisiones con CarCare Diary?",
      answer:
        "Sí. Es útil para compraventas pequeñas que quieren documentar los servicios de cada coche. Puedes registrar aceite, frenos, neumáticos y reparaciones con fecha y kilómetros, y consultar el historial de cualquier unidad.",
    },
    {
      question: "¿Puedo compartir el historial con el comprador?",
      answer:
        "Sí. CarCare Diary genera un enlace público al historial compartible del vehículo. El comprador puede consultar las revisiones visibles desde su navegador sin crear una cuenta.",
    },
    {
      question: "¿CarCare Diary sustituye un sistema de inventario del concesionario?",
      answer:
        "No. La app se centra en mantenimiento e historial de servicios. No gestiona inventario, CRM, financiación, tasaciones ni procesos de venta; para esas operaciones necesitarás otro sistema.",
    },
    {
      question: "¿Qué registros conviene guardar antes de vender un coche usado?",
      answer:
        "Fechas y kilómetros de cambios de aceite, trabajos de frenos y neumáticos, reparaciones importantes, piezas sustituidas e inspecciones. CarCare Diary permite anotar esos datos y compartir el historial documentado.",
    },
    {
      question: "¿Puedo comprobar el mantenimiento pendiente antes de vender?",
      answer:
        "Sí. La app muestra qué trabajos se aproximan o están atrasados para cada vehículo, por ejemplo, aceite o frenos.",
    },
    {
      question: "¿Cuántos vehículos puedo registrar?",
      answer:
        "El plan Gratis cubre uno. Base permite hasta 3 y Pro permite gestionar más, según el plan vigente; no se cobra por cada nueva anotación o por compartir el historial.",
    },
  ],
  seo: {
    title: "Historial de mantenimiento para compraventas de coches | CarCare Diary",
    description:
      "Organiza las revisiones de cada vehículo para concesionarios y compraventas. Guarda kilómetros, trabajos realizados y enlaces para compradores.",
    path: "/es/historial-mantenimiento-vehiculos-compraventa",
    jsonLdSoftwareDescription:
      "App para compraventas de vehículos que permite registrar revisiones, kilometraje e historial por coche y compartir los registros con compradores.",
  },
  hero: {
    eyebrow: "CarCare Diary",
    titleLine: "App de mantenimiento para",
    titleAccent: "concesionarios y compraventas",
    body:
      "CarCare Diary es una app para iPhone y Android que te permite registrar revisiones, kilómetros y trabajos realizados en cada vehículo y compartir su historial mediante un enlace con los compradores.",
    subline: "Empieza gratis · Planes para varios vehículos",
    imageAlt: "CarCare Diary para compraventas de coches con registros de historial de mantenimiento",
  },
  problem: {
    heading: "Los compradores confían más en coches con un historial claro",
    body:
      "Un historial de revisiones documentado permite responder mejor a las preguntas del comprador. Sin un sistema ordenado es difícil conservar todos los registros de los coches que vendes. CarCare Diary facilita anotar los trabajos y compartir la información documentada desde el móvil.",
  },
  features: {
    heading: "Registros de mantenimiento para cada vehículo en venta",
    intro:
      "Sin inventario, CRM ni financiación: únicamente registros de servicio e historial compartible por vehículo.",
    items: [
      {
        title: "Registra los trabajos por vehículo",
        description:
          "Anota cambios de aceite, frenos, neumáticos, reparaciones y preparación para venta, con fecha, kilometraje y notas. Cada coche tiene su propio registro.",
      },
      {
        title: "Fechas y kilómetros",
        description:
          "Cada entrada incorpora fecha y lectura del cuentakilómetros para saber cuándo se hizo cada trabajo.",
      },
      {
        title: "Notas, piezas y líquidos",
        description:
          "Guarda mecánico, repuestos, líquidos utilizados y observaciones para responder mejor a las preguntas de los compradores.",
      },
      {
        title: "Revisa el mantenimiento pendiente antes de vender",
        description:
          "Comprueba qué servicios se aproximan para realizar cambios de aceite, inspecciones u otros trabajos antes de entregar el coche.",
      },
      {
        title: "Comparte el historial con el comprador",
        description:
          "Envía un enlace público al historial compartible; se puede consultar sin necesidad de tener cuenta.",
      },
      {
        title: "Cronología por vehículo",
        description:
          "Todas las revisiones registradas quedan ordenadas por fecha, sin necesidad de buscar entre papeles.",
      },
    ],
  },
  useCases: {
    heading: "Quién usa CarCare Diary para la documentación de compraventas",
    items: [
      {
        title: "Pequeñas compraventas de ocasión",
        detail:
          "Guarda las revisiones de cada coche en venta y comparte el historial para reducir dudas y transmitir confianza.",
      },
      {
        title: "Revendedores particulares",
        detail:
          "Quienes compran, reparan y revenden vehículos pueden documentar los trabajos realizados.",
      },
      {
        title: "Equipos de preparación para venta",
        detail:
          "Anota servicios previos a la entrega, limpieza detallada y trabajos de preparación para mostrar qué se hizo.",
      },
      {
        title: "Familias que van a vender un coche",
        detail:
          "Conserva un registro de revisiones mientras utilizas el vehículo y compártelo cuando llegue el momento de venderlo.",
      },
    ],
  },
  lightweight: {
    heading: "Una documentación ordenada refuerza la confianza del comprador",
    intro:
      "Un enlace para compartir el historial responde a muchas preguntas antes de que se formulen, sin respuestas vagas sobre las revisiones.",
    withoutLabel: "Sin CarCare Diary",
    withLabel: "Con CarCare Diary",
    calloutPrefix: "Más información:",
    calloutLinks: [
      { to: "/es/compartir-historial-mantenimiento-coche", label: "Descubre cómo compartir el historial" },
      { to: "/es/app-historial-mantenimiento-coche", label: "App de historial de mantenimiento" },
    ],
    without: [
      "Registros repartidos entre facturas y documentos antiguos",
      "Compradores que piden información difícil de encontrar",
      "Dificultad para saber qué revisión toca antes de vender",
      "Documentos que se pierden al aceptar un usado",
    ],
    with: [
      "Historial de revisiones por vehículo con fechas y kilómetros",
      "Enlace preparado para compartir con cada interesado",
      "Mantenimiento próximo visible antes de anunciar el coche",
      "Registros organizados que aportan claridad al comprador",
    ],
  },
  faqHeading: "Preguntas frecuentes",
  cta: {
    heading: "Empieza a documentar los vehículos que vendes",
    body:
      "Empieza gratis. Guarda las revisiones, comparte el historial con compradores y mantén la información ordenada desde tu móvil.",
    alsoSeePrefix: "También:",
    links: [
      { to: "/es/mantenimiento-vehiculos-pequenas-empresas", label: "Vehículos de pequeñas empresas" },
      { to: "/es/mantenimiento-flotas-alquiler-coches", label: "Flotas de alquiler" },
      { to: "/es/app-historial-mantenimiento-coche", label: "App de historial de mantenimiento" },
    ],
  },
};
