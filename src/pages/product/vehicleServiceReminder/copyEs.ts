import type { VehicleServiceReminderCopy } from "./types";

export const vehicleServiceReminderCopyEs: VehicleServiceReminderCopy = {
  pageFaqs: [
    {
      question: "¿Qué es una app de recordatorios de mantenimiento?",
      answer:
        "Es una aplicación que te avisa cuando se acerca una revisión según fecha, kilometraje o ambos. CarCare Diary calcula los vencimientos a partir de las revisiones registradas y del cuentakilómetros real.",
    },
    {
      question: "¿En qué se diferencian los avisos por fecha y por kilómetros?",
      answer:
        "Los primeros se activan al pasar un plazo, como doce meses. Los segundos dependen de la distancia recorrida, por ejemplo, cada 10.000 km. CarCare Diary permite utilizar ambos según el tipo de mantenimiento.",
    },
    {
      question: "¿Cómo funcionan los recordatorios por kilometraje?",
      answer:
        "Al registrar una revisión se guarda la lectura del cuentakilómetros. Tú estableces el intervalo y, al actualizar los kilómetros, CarCare Diary calcula cuánto falta para la próxima revisión.",
    },
    {
      question: "¿Puedo ver en un solo sitio las revisiones próximas y atrasadas?",
      answer:
        "Sí. Cada vehículo tiene una vista con tareas al día, próximas a vencer y atrasadas, sin necesidad de revisar todas las categorías individualmente.",
    },
    {
      question: "¿Tengo que actualizar el kilometraje manualmente?",
      answer:
        "Sí. CarCare Diary no se conecta electrónicamente al coche. Introduces el dato en la app para que los cálculos sean precisos; solo lleva unos segundos.",
    },
    {
      question: "¿CarCare Diary es gratis?",
      answer:
        "El plan Gratis cubre un vehículo y permite utilizar recordatorios, registros de servicio, control de kilómetros e historial compartible. Base cubre hasta tres vehículos y Pro permite gestionar más, según el plan vigente.",
    },
  ],
  seo: {
    title: "App de recordatorios de mantenimiento del coche | CarCare Diary",
    description:
      "Recibe recordatorios de revisiones por fecha o kilometraje. Consulta qué mantenimiento se aproxima y qué trabajos están atrasados.",
    path: "/es/recordatorios-mantenimiento-coche",
    jsonLdSoftwareDescription:
      "Aplicación de recordatorios de revisiones del vehículo según fecha y kilometraje, calculados a partir de los servicios registrados y el cuentakilómetros actual.",
  },
  hero: {
    eyebrow: "CarCare Diary",
    titleLine: "Recordatorios de mantenimiento del coche",
    titleAccent: "por fecha y kilometraje",
    body:
      "CarCare Diary calcula cuándo corresponde la próxima revisión a partir de los trabajos que has registrado y del cuentakilómetros actual, no solo de un calendario genérico. Recibe avisos para los intervalos por tiempo y por kilómetros.",
    subline: "Gratis para iPhone y Android",
    imageAlt: "Categorías de mantenimiento de CarCare Diary con estado y recordatorios de revisiones",
  },
  problem: {
    eyebrow: "El problema",
    heading: "Es fácil dejar pasar una revisión",
    intro:
      "La mayoría de conductores no se salta el mantenimiento a propósito. Simplemente no tiene un sistema para controlarlo. Así, las revisiones se retrasan o los intervalos se calculan de memoria.",
    cards: [
      {
        title: "No hay ningún recordatorio",
        body: "Muchas personas dependen de una pegatina del taller o de su memoria y terminan olvidándolo.",
      },
      {
        title: "Avisos genéricos del calendario",
        body: "Un aviso solo por fecha ignora los kilómetros. Un coche que recorre 30.000 km al año puede necesitar aceite antes que otro que hace 5.000.",
      },
      {
        title: "Datos desactualizados",
        body: "Si los avisos no dependen del historial real, es difícil recalcularlos después de una revisión adelantada o retrasada.",
      },
    ],
  },
  reminderTypes: {
    eyebrow: "Cómo funcionan los recordatorios",
    heading: "Recordatorios por kilometraje y por fecha",
    intro:
      "Cada tipo de mantenimiento sigue un intervalo distinto. CarCare Diary admite ambos y permite combinarlos.",
    items: [
      {
        title: "Recordatorios por kilometraje",
        body: "Define un intervalo, por ejemplo, cada 10.000 km para el aceite. CarCare Diary calcula el siguiente kilometraje de servicio desde el último registro y muestra cuánto falta según actualizas el cuentakilómetros.",
      },
      {
        title: "Recordatorios por fecha",
        body: "Configura intervalos mensuales o anuales: una inspección periódica, una comprobación de refrigerante cada seis meses o una revisión trimestral del filtro del habitáculo. El plazo se cuenta desde la última revisión registrada.",
      },
      {
        title: "Próximas revisiones y vencidas",
        body: "Al acercarse el límite, la tarea aparece como «Próxima». Si lo supera, aparece como «Atrasada». Puedes ver los estados sin abrir cada categoría.",
      },
    ],
    screenshotAlt: "CarCare Diary con recordatorios y estado del mantenimiento de cada vehículo",
  },
  dueOverdue: {
    eyebrow: "Vencimientos de un vistazo",
    heading: "Todas las revisiones pendientes de un vistazo",
    intro:
      "CarCare Diary muestra el estado de mantenimiento de cada categoría de tu vehículo, sin que tengas que abrirlas una a una.",
    statuses: [
      {
        label: "Al día",
        body: "Revisiones que todavía están dentro de su intervalo. No requieren atención inmediata.",
        tone: "ok",
      },
      {
        label: "Próxima",
        body: "Trabajos que se acercan a su límite de kilómetros o fecha. Es momento de programarlos.",
        tone: "soon",
      },
      {
        label: "Atrasada",
        body: "Revisiones que han superado el intervalo configurado y conviene priorizar.",
        tone: "late",
      },
    ],
    callout:
      "El resumen se actualiza automáticamente cuando registras una nueva revisión o modificas el cuentakilómetros. No hace falta recalcularlo a mano.",
  },
  mileage: {
    eyebrow: "Mantén los avisos precisos",
    heading: "Actualiza el kilometraje para que los intervalos sean precisos",
    body:
      "Los recordatorios por kilometraje son tan precisos como el cuentakilómetros que has registrado. Actualízalo con regularidad para que cada vencimiento coincida con el uso real del coche.",
    bullets: [
      "Actualizar el cuentakilómetros en la app lleva unos segundos.",
      "Cada revisión también guarda los kilómetros del momento.",
      "Los recordatorios se recalculan después de cada actualización.",
      "No necesitas conectar ningún dispositivo al puerto OBD del vehículo.",
    ],
    imageAlt: "Resumen de kilometraje y categorías de mantenimiento en CarCare Diary",
    relatedPrefix: "Ver también:",
    relatedLinks: [
      { to: "/es/app-mantenimiento-coche", label: "App de mantenimiento del coche" },
      { to: "/es/app-mantenimiento-flotas", label: "Mantenimiento de flotas" },
    ],
  },
  faqHeading: "Preguntas frecuentes sobre los recordatorios de mantenimiento",
  cta: {
    heading: "No vuelvas a olvidarte de una revisión",
    body: "CarCare Diary es gratis para iPhone y Android. Configura tu primer recordatorio por kilometraje en menos de un minuto.",
  },
};
