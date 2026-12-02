import type { CarServiceHistoryCopy } from "./types";

export const carServiceHistoryCopyEs: CarServiceHistoryCopy = {
  pageFaqs: [
    {
      question: "¿Qué es el historial de mantenimiento de un coche?",
      answer:
        "Es el registro de las revisiones y reparaciones realizadas en un vehículo. Suele incluir tipo de trabajo, fecha, kilometraje, piezas o líquidos utilizados y notas. Permite conocer la continuidad del mantenimiento.",
    },
    {
      question: "¿Qué debe incluir un registro de revisiones?",
      answer:
        "Tipo de servicio, fecha, kilómetros, piezas o especificaciones utilizadas y observaciones. Por ejemplo, cambios de aceite, frenos, filtros, líquidos, neumáticos, baterías e inspecciones.",
    },
    {
      question: "¿Puedo llevar un historial de mantenimiento digital?",
      answer:
        "Sí. En CarCare Diary puedes registrar cada trabajo con fecha, kilometraje y detalles, y consultar los registros organizados por categorías desde tu móvil.",
    },
    {
      question: "¿Puedo compartir el historial de mi coche?",
      answer:
        "Sí. CarCare Diary permite generar un enlace público al historial compartible del vehículo. Resulta útil al venderlo o mostrar la documentación a un taller.",
    },
    {
      question: "¿Ayuda un historial de mantenimiento al vender un coche?",
      answer:
        "Sí. Un historial documentado puede dar confianza a los compradores, reducir dudas y ayudar a justificar el precio. Puedes compartir las revisiones registradas mediante un solo enlace.",
    },
    {
      question: "¿CarCare Diary es gratis?",
      answer:
        "Sí, para un vehículo, con registro de mantenimiento, kilometraje e historial compartible. Base y Pro permiten gestionar varios vehículos y ofrecen funciones adicionales. Pro cubre más vehículos, según el plan vigente.",
    },
  ],
  seo: {
    title: "Historial de mantenimiento del coche digital | CarCare Diary",
    description:
      "Organiza revisiones, kilometraje y registros de mantenimiento de tu coche. Guarda detalles y comparte su historial desde CarCare Diary.",
    path: "/es/historial-mantenimiento-coche",
    jsonLdSoftwareDescription:
      "Organiza y comparte el historial de mantenimiento de tu vehículo. Registra fecha, kilometraje y notas de cada revisión. Gratis para iPhone y Android.",
  },
  hero: {
    eyebrow: "CarCare Diary",
    titleLine: "Historial de mantenimiento del coche",
    titleAccent: "Todas las revisiones organizadas y listas para compartir",
    body:
      "El historial de mantenimiento reúne todos los trabajos realizados en tu coche, desde cambios de aceite y frenos hasta neumáticos e inspecciones, con fechas, kilometraje y notas. CarCare Diary guarda esos registros en tu móvil y te permite compartirlos cuando los necesites.",
    subline: "Gratis para iPhone y Android",
  },
  whyItMatters: {
    eyebrow: "Por qué importa",
    heading: "Por qué conviene guardar el historial de revisiones del coche",
    intro:
      "Muchos conductores quieren conservar la documentación. El problema suele ser no tener un sistema sencillo para hacerlo.",
    problems: [
      {
        title: "Facturas perdidas y datos que faltan",
        description:
          "Los tickets de papel se borran, se quedan olvidados en la guantera o desaparecen. Sin un registro claro, es difícil saber qué se hizo y cuándo.",
      },
      {
        title: "Sin una cronología de revisiones",
        description:
          "Recordar si cambiaste los frenos hace uno o dos años, o si sustituiste alguna vez el filtro del habitáculo, es complicado sin documentación.",
      },
      {
        title: "Mantenimiento atrasado",
        description:
          "Cuando no tienes un historial al que recurrir, puedes dejar pasar una revisión hasta que aparece un testigo o una avería.",
      },
      {
        title: "Más dudas al vender",
        description:
          "Los compradores preguntan por el mantenimiento. Sin registros, dependes de tu memoria y cuesta más transmitir confianza.",
      },
    ],
  },
  whatBelongs: {
    eyebrow: "Qué documentar",
    heading: "Qué datos conviene guardar en el historial",
    intro:
      "Un historial completo incluye más que cambios de aceite. Estos son los tipos de mantenimiento más habituales que conviene registrar.",
    serviceTypes: [
      { name: "Cambio de aceite", details: "Fecha, kilometraje, viscosidad del aceite, referencia del filtro" },
      { name: "Frenos", details: "Pastillas, discos, pinzas, fecha y kilometraje" },
      { name: "Filtros de aire y habitáculo", details: "Tipo de filtro, fecha y kilómetros al sustituirlos" },
      { name: "Cambio de líquidos", details: "Refrigerante, líquido de frenos, transmisión y dirección asistida" },
      { name: "Bujías", details: "Tipo, separación de electrodos, fecha y kilometraje" },
      { name: "Rotación y sustitución de neumáticos", details: "Marca, medida, presión y fecha de rotación" },
      { name: "Batería", details: "Especificaciones, fecha, kilómetros y notas sobre garantía" },
      { name: "Inspecciones", details: "Revisiones periódicas, inspección técnica y observaciones" },
      { name: "Correa o cadena de distribución", details: "Fecha, kilometraje, tensor y rodillos" },
      { name: "Suspensión y dirección", details: "Amortiguadores, muelles, articulaciones y alineación" },
      { name: "Mantenimiento de transmisión", details: "Tipo de fluido, fecha, kilómetros y filtro" },
      { name: "Otras reparaciones", details: "Otros trabajos con sus notas y documentación correspondiente" },
    ],
    detailLinePrefix: "En cada entrada conviene registrar como mínimo",
    detailLineHighlight1: "la fecha",
    detailLineHighlight2: "el kilometraje",
    detailLineHighlight3: "el trabajo realizado",
    detailLineHighlight4: "las especificaciones o notas relevantes",
    detailLineSuffix:
      ". Cuanto más preciso sea el registro, más útil resultará con el tiempo.",
    guidePrefix: "Consulta la guía:",
    guideLinkLabel: "Qué debe incluir un historial de mantenimiento",
    guidePath: "/es/blog/que-incluir-historial-mantenimiento-coche",
  },
  howItHelps: {
    eyebrow: "Cómo te ayuda",
    heading: "Cómo organiza CarCare Diary tus registros de mantenimiento",
    intro:
      "CarCare Diary sustituye notas y recibos dispersos por un historial de mantenimiento estructurado y siempre al día.",
    outcomes: [
      {
        title: "Una cronología para todas las revisiones",
        description:
          "Cada entrada se incorpora al historial ordenado de tu vehículo. No necesitas consultar distintas aplicaciones, libretas o recibos.",
      },
      {
        title: "Fecha y kilómetros en cada registro",
        description:
          "Consulta cuándo se realizó cada trabajo y qué marcaba el cuentakilómetros. Con el tiempo tendrás una cronología precisa.",
      },
      {
        title: "Especificaciones y notas",
        description:
          "Guarda viscosidad de aceite, referencias de piezas, comentarios del taller y cualquier otro dato importante.",
      },
      {
        title: "Organizado por categorías",
        description:
          "Las revisiones se agrupan por motor, frenos, líquidos, electricidad y otras categorías para encontrar un trabajo rápidamente.",
      },
      {
        title: "Compártelo con un enlace",
        description:
          "Crea un enlace público al historial registrado del coche para mostrarlo a compradores, mecánicos u otras personas sin que necesiten cuenta.",
      },
    ],
    trackerPrefix: "¿También quieres recordatorios y control de kilometraje?",
    trackerLinkLabel: "Descubre la app de mantenimiento del coche",
    trackerPath: "/es/app-mantenimiento-coche",
  },
  resale: {
    eyebrow: "Venta y transparencia",
    heading: "Comparte el historial de mantenimiento de tu coche",
    body1:
      "Al vender el coche, un historial documentado permite mostrar a los interesados qué trabajos se han registrado y hace más fácil entender el estado del vehículo.",
    body2:
      "CarCare Diary genera un enlace público a las revisiones compartibles. Los compradores pueden consultar el historial en el navegador, sin instalar la app ni crear una cuenta.",
    bullets: [
      "Muestra los servicios registrados con fecha, kilómetros y detalles.",
      "Se puede consultar desde un navegador sin iniciar sesión.",
      "Puedes enviar el enlace por mensajes, anuncios o correo electrónico.",
      "Un historial documentado puede respaldar el precio que pides.",
    ],
  },
  images: {
    categoriesAlt:
      "Registro de CarCare Diary con categorías e historial de revisiones organizados",
    sharedAlt: "Página de historial del vehículo compartida desde CarCare Diary en un navegador móvil",
  },
  faq: {
    eyebrow: "Preguntas frecuentes",
    heading: "Preguntas frecuentes sobre el historial de mantenimiento",
    intro: "Preguntas sobre cómo llevar, organizar y compartir el historial de revisiones.",
  },
  cta: {
    eyebrow: "Descarga la app",
    heading: "Empieza a crear el historial de mantenimiento de tu coche",
    body:
      "CarCare Diary es una app gratuita para iPhone y Android. Registra cada revisión, organiza los datos y comparte el historial cuando lo necesites.",
    link1Label: "App de mantenimiento",
    link1Path: "/es/app-mantenimiento-coche",
    link2Label: "Registro de mantenimiento",
    link2Path: "/es/registro-mantenimiento-vehiculo",
    link3Label: "Cómo ordenar los registros",
    link3Path: "/es/blog/organizar-historial-mantenimiento-coche",
  },
};
