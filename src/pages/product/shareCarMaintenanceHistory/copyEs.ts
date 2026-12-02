import type { ShareCarMaintenanceHistoryCopy } from "./types";

export const shareCarMaintenanceHistoryCopyEs: ShareCarMaintenanceHistoryCopy = {
  pageFaqs: [
    {
      question: "¿Cómo comparto el historial de mantenimiento de mi coche?",
      answer:
        "En CarCare Diary, abre la ficha del vehículo y usa la opción de compartir. La app genera un enlace público de solo lectura que puedes enviar. Quien lo reciba podrá consultar el historial en su navegador, sin instalar la app.",
    },
    {
      question: "¿Qué información aparece en el historial compartido?",
      answer:
        "La vista pública muestra la ficha del vehículo y las revisiones compartibles con fechas, kilometraje y categorías. La disponibilidad de especificaciones o notas depende de los campos mostrados en esa vista; no todos los datos privados de la app se comparten.",
    },
    {
      question: "¿Cualquiera puede ver el historial si tiene el enlace?",
      answer:
        "Sí. Es un enlace público de solo lectura. Tú controlas los registros de la app y puedes revocar o actualizar el enlace desde los ajustes de la función.",
    },
    {
      question: "¿Ayuda al vender un vehículo?",
      answer:
        "Sí. Un comprador puede consultar las revisiones documentadas desde un único enlace. No necesitas imprimir ni recopilar todas las entradas por separado.",
    },
    {
      question: "¿Puedo enviárselo al mecánico?",
      answer:
        "Sí. Compartirlo antes de la visita permite al taller revisar los trabajos anteriores y la información visible, lo que puede agilizar la conversación.",
    },
    {
      question: "¿CarCare Diary es gratuita?",
      answer:
        "El plan Gratis incluye un vehículo y la función de compartir historial. Base cubre hasta tres vehículos y Pro permite gestionar más, según el plan vigente.",
    },
  ],
  seo: {
    title: "Compartir el historial de mantenimiento del coche | CarCare Diary",
    description:
      "Comparte el historial de revisiones de tu coche con compradores, familiares o talleres mediante un enlace público de CarCare Diary.",
    path: "/es/compartir-historial-mantenimiento-coche",
    jsonLdSoftwareDescription:
      "Comparte el historial de mantenimiento del vehículo mediante un enlace público de solo lectura creado desde CarCare Diary.",
  },
  hero: {
    eyebrow: "CarCare Diary",
    titleLine: "Comparte el historial de mantenimiento de tu coche",
    titleAccent: "con un simple enlace",
    body:
      "CarCare Diary permite generar un enlace público de solo lectura al historial de mantenimiento compartible de tu vehículo. Envíalo a un comprador, un taller o un familiar para que lo consulten desde su navegador sin instalar nada.",
    subline: "Gratis para iPhone y Android",
    imageAlt: "Historial de revisiones compartido desde CarCare Diary en un navegador web",
  },
  whyItHelps: {
    eyebrow: "Por qué importa",
    heading: "Por qué conviene compartir las revisiones al vender el coche",
    intro:
      "Quien compra un coche decide con más rapidez y confianza cuando puede comprobar por sí mismo las revisiones documentadas. Un enlace compartible permite esa consulta en segundos.",
    cards: [
      {
        title: "Genera confianza antes de la visita",
        body: "Envía el enlace junto con el anuncio o en el primer mensaje para que el interesado conozca los trabajos registrados.",
      },
      {
        title: "Menos «tienes que creerme»",
        body: "Un historial con fechas y kilometrajes concretos es más útil que una explicación verbal basada en recuerdos.",
      },
      {
        title: "Sin imprimir ni reunir papeles",
        body: "El registro ya está preparado. Abre la función de compartir en la app, copia el enlace y envíalo.",
      },
    ],
  },
  whatItShows: {
    eyebrow: "Qué incluye",
    heading: "Qué muestra la página del historial compartido",
    intro:
      "El enlace muestra una vista de solo lectura del historial compartible del vehículo: la ficha y las revisiones visibles en esa página, presentadas de forma clara para quien las consulta.",
    items: [
      { label: "Ficha del vehículo", detail: "Marca, modelo, año y los datos de identificación que se incluyan en la vista compartida." },
      {
        label: "Revisiones registradas",
        detail:
          "Eventos de mantenimiento compartibles como aceite, frenos, filtros, neumáticos, líquidos y tipos personalizados.",
      },
      {
        label: "Kilometraje de cada revisión",
        detail: "Lectura del cuentakilómetros asociada a las entradas visibles para situar cada trabajo en el uso del coche.",
      },
      {
        label: "Detalles del mantenimiento",
        detail:
          "Información de los trabajos que esté incluida en la vista pública; las notas privadas y campos no compartidos permanecen fuera.",
      },
      {
        label: "Categorías de mantenimiento",
        detail: "Revisiones agrupadas por tipo para saber qué sistemas se han atendido y cuándo.",
      },
      {
        label: "Un enlace para compartir",
        detail: "La página se puede abrir desde un navegador sin necesidad de instalar la app.",
      },
    ],
    screenshotAlt: "Registro de CarCare Diary con historial de mantenimiento organizado por categorías",
  },
  readOnly: {
    heading: "Solo lectura: tú mantienes el control",
    intro:
      "La página compartida es estrictamente de solo lectura. Quien la abre no puede editar, borrar ni añadir nada al historial.",
    points: [
      "Quien abre el enlace puede consultar el historial, pero no editarlo.",
      "No necesita una cuenta para verlo.",
      "Tú decides qué registros introduces en la app.",
      "Puedes revocar o volver a generar el enlace desde la configuración correspondiente.",
      "El enlace refleja los registros compartibles actuales.",
      "Funciona en navegadores de escritorio y móvil.",
    ],
  },
  whoItsFor: {
    eyebrow: "¿Para quién es?",
    heading: "A quién puedes enviar el enlace",
    personas: [
      {
        who: "Particulares que venden un coche",
        body: "Comparte el historial con cada interesado. Podrá consultar las revisiones antes de venir a ver el vehículo.",
      },
      {
        who: "Mecánicos y talleres",
        body: "Envía el enlace antes de la cita para que el taller conozca los servicios anteriores y los datos visibles en la página.",
      },
      {
        who: "Familias con vehículos compartidos",
        body: "Mantén informadas a las personas que usan el mismo coche sin tener que darles acceso a tu cuenta.",
      },
    ],
    relatedPrefix: "Ver también:",
    relatedLinks: [
      { to: "/es/app-historial-mantenimiento-coche", label: "App de historial de mantenimiento" },
      { to: "/es/blog", label: "Guías de mantenimiento" },
    ],
  },
  faqHeading: "Preguntas frecuentes",
  cta: {
    heading: "Crea un historial de mantenimiento que puedas compartir",
    body:
      "CarCare Diary es gratis para iPhone y Android. Empieza a registrar tus revisiones y tendrás el historial preparado cuando lo necesites.",
  },
};
