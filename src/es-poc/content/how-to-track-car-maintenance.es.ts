import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/como-registrar-mantenimiento-coche";

const faqs = [
  {
    question: "¿Cuál es la mejor manera de llevar el mantenimiento de un coche?",
    answer: "La mejor es la que utilizarás con constancia. Para muchas personas, una aplicación es más cómoda que el papel o una hoja de cálculo porque siempre está en el móvil y organiza las intervenciones. Lo esencial es anotar el tipo de trabajo, la fecha, el kilometraje y las especificaciones en el momento de hacerlo.",
  },
  {
    question: "¿Es importante anotar el kilometraje de cada revisión?",
    answer: "Sí. Permite calcular cuándo tocará repetir una intervención, cuánto has recorrido desde el último servicio y cómo evoluciona el historial. Registra siempre la lectura del cuentakilómetros junto con la fecha y el trabajo realizado.",
  },
  {
    question: "¿Puedo llevar el mantenimiento del coche digitalmente?",
    answer: "Sí. En aplicaciones como CarCare Diary puedes crear entradas con fecha, kilometraje, piezas y notas. El historial se construye conforme registras los trabajos, se puede consultar desde el móvil y compartir cuando haga falta.",
  },
  {
    question: "¿Qué datos debe tener como mínimo una entrada de mantenimiento?",
    answer: "Como mínimo, tipo de intervención, fecha y kilometraje. Añade, si los tienes, viscosidad del aceite, número de referencia de las piezas, medidas de neumáticos, tipos de líquido y observaciones del mecánico.",
  },
  {
    question: "¿Cómo puedo llevar el mantenimiento de varios coches?",
    answer: "Crea un historial independiente por vehículo. CarCare Diary permite gestionar varios coches con planes de pago: Base admite hasta tres vehículos y Pro permite gestionar más, según el plan vigente. Cada uno mantiene sus propios registros y kilometraje.",
  },
  {
    question: "¿CarCare Diary es gratis?",
    answer: "Sí. El plan gratuito permite gestionar un vehículo y registrar su mantenimiento, kilometraje y el historial que se puede compartir. Hay planes de pago para añadir más vehículos y acceder a otras funciones.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Registrar el mantenimiento del coche",
  hero: {
    category: "Guías",
    readTime: "5 min de lectura",
    title: "¿Cómo llevar el mantenimiento de un coche?",
    lede: "Para llevar correctamente el mantenimiento de tu coche, **registra cada intervención con su tipo, fecha y kilometraje en cuanto termine**, guarda todos los datos en un solo lugar y revisa qué trabajos se acercan antes de visitar el taller. Tres hábitos sencillos, repetidos a lo largo del tiempo, crean un historial de mantenimiento fiable durante toda la vida del vehículo.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  blocks: [
    { type: "heading", text: "Por qué conviene registrar el mantenimiento" },
    { type: "paragraph", text: "Un historial bien llevado indica exactamente qué se hizo, cuándo y con cuántos kilómetros. Esto resulta útil cuando el mecánico pregunta por el último cambio de líquido, cuando quieres saber si una revisión está vencida o cuando un comprador necesita comprobar cómo se ha cuidado el coche." },
    { type: "paragraph", text: "También permite reconocer patrones: qué componentes necesitan atención más a menudo, cómo influye tu forma de conducir en la frecuencia de las revisiones y cuánto cuesta aproximadamente mantener el vehículo al año. Es difícil reconstruirlo todo únicamente de memoria." },
    { type: "primaryCta" },
    { type: "heading", text: "Qué debes anotar en cada revisión" },
    { type: "paragraph", text: "Guarda seis datos por intervención. Empieza por el tipo de trabajo, la fecha y el kilometraje; añade los demás detalles cuando puedas." },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Tipo de intervención:** sé específico. «Cambio de aceite» está bien, pero «cambio de aceite sintético 0W-30 con filtro Bosch» resultará más útil la próxima vez.",
        "**Fecha:** anota el día exacto, no solo el mes o el año. Así podrás calcular correctamente los intervalos y consultar una cronología clara.",
        "**Kilometraje:** registra el valor del cuentakilómetros cuando se hizo el trabajo. Sin él es difícil saber cuándo vence una intervención basada en kilómetros.",
        "**Piezas y líquidos utilizados:** viscosidad del aceite, referencia del filtro, marca y medida del neumático o especificación del líquido. Son datos útiles para una reparación futura y para comprobar compatibilidades.",
        "**Notas y observaciones:** advertencias del taller, algo que hayas notado o un recordatorio para la próxima visita. Las notas libres recogen información que no encaja en un campo estándar.",
        "**Coste (opcional):** anotar lo gastado ayuda a comprender los costes acumulados de mantenimiento y planificar futuras revisiones. Los análisis de gastos no forman parte del plan gratuito.",
      ],
    },
    { type: "paragraph", text: "Con los tres primeros campos ya tendrás un registro útil. Puedes añadir más detalles conforme se convierta en una costumbre." },
    { type: "heading", text: "Cinco hábitos para crear un historial fiable" },
    {
      type: "list",
      variant: "steps",
      items: [
        "**Mantén actualizado el kilometraje.** Actualiza periódicamente el cuentakilómetros, no solo cuando vayas al taller. Una cifra reciente ayuda a calcular cuánto falta para la próxima revisión y hace que los registros sean más precisos.",
        "**Anota la intervención cuando termine.** Aprovecha que tienes la factura y recuerdas los detalles. Registrar trabajos meses después de memoria suele producir lagunas; una anotación breve es mejor que posponerla.",
        "**Guarda todo en un mismo lugar.** Utiliza una aplicación, un cuaderno o un único archivo y sé constante. Si la información está repartida entre facturas, correos y fotografías, será difícil reconstruirla.",
        "**Comprueba periódicamente qué mantenimiento se acerca.** Cada pocos meses, consulta las últimas intervenciones y los intervalos. ¿Se acerca el cambio de aceite? ¿Se ha retrasado la rotación de neumáticos? Una revisión trimestral evita actuar solo cuando surge un problema.",
        "**Mantén el historial accesible cuando uses el coche.** Debes poder consultarlo en el taller, al rellenar documentación o al enseñar el vehículo a alguien interesado en comprarlo. Un registro en el móvil es práctico; una carpeta física también sirve si acompaña al coche.",
      ],
    },
    { type: "heading", text: "Errores habituales al llevar el mantenimiento" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**No registrar el kilometraje:** la fecha indica cuándo se hizo un trabajo, pero no cuánta distancia se ha recorrido desde entonces. Los cálculos de aceite, neumáticos y frenos pierden precisión.",
        "**Conservar únicamente facturas:** son documentos valiosos, pero se extravían, se deterioran y no incluyen trabajos hechos por tu cuenta. Además, no ofrecen automáticamente un historial cronológico fácil de consultar.",
        "**Omitir especificaciones técnicas:** si solo escribes «cambio de aceite» sin viscosidad ni filtro, volverás a investigar los mismos detalles la próxima vez. Anotarlos requiere poco esfuerzo.",
        "**Dejar que se acumulen las intervenciones:** cuanto más tiempo pasa, más difícil es recordar con exactitud fechas y kilometrajes. Registra el trabajo ese mismo día o poco después.",
        "**Perder el historial al cambiar de coche:** una documentación bien conservada aporta confianza al venderlo. Cuando compres otro vehículo, empieza a registrar sus revisiones desde el principio.",
      ],
    },
    { type: "heading", text: "Cómo ayuda CarCare Diary" },
    { type: "paragraph", text: "CarCare Diary es una aplicación para iPhone y Android que permite guardar el mantenimiento del vehículo sin depender de un montón de papeles. Facilita la organización, pero seguir anotando los trabajos es lo que da valor al historial." },
    {
      type: "list",
      variant: "check",
      items: [
        "**Registra cada intervención:** añade tipo de trabajo, fecha, kilometraje, especificaciones y observaciones. Las entradas se agrupan por categorías y forman un historial con el tiempo.",
        "**Actualiza el kilometraje:** mantén el cuentakilómetros al día para consultar mejor las revisiones basadas en distancia.",
        "**Consulta las intervenciones anteriores:** revisa las fechas y los trabajos realizados mediante el historial del vehículo.",
        "**Comparte el historial cuando lo necesites:** genera un enlace público de solo lectura con los datos incluidos en la vista compartida, por ejemplo para un comprador o un mecánico.",
      ],
    },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Lista de mantenimiento del coche", href: "/es/blog/lista-mantenimiento-coche" },
        { label: "Registro digital de mantenimiento", href: "/es/registro-mantenimiento-vehiculo" },
        { label: "Historial de mantenimiento", href: "/es/historial-mantenimiento-coche" },
        { label: "Aplicación de mantenimiento", href: "/es/app-mantenimiento-coche" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "como-registrar-mantenimiento-coche",
  cta: {
    kind: "records",
    headline: "Guarda cada revisión de tu coche en un solo lugar",
    endHeadline: "Empieza hoy tu historial de mantenimiento",
    image: "log",
    subtitle: "Anota tipo de trabajo, fecha y kilometraje en cuanto termine el servicio.",
    endSubtitle: "Consulta el historial de cada vehículo en CarCare Diary.",
    imageAlt: "Pantalla de CarCare Diary para registrar una intervención de mantenimiento",
  },
  seo: {
    title: "Cómo registrar el mantenimiento del coche | CarCare Diary",
    description: "Aprende a registrar revisiones, kilometraje, piezas y avisos para crear un historial de mantenimiento fiable y fácil de compartir.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/how-to-track-car-maintenance" },
      { hreflang: "fr", path: "/fr/blog/comment-suivre-entretien-voiture" },
      { hreflang: "de", path: "/de/blog/autowartung-dokumentieren" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/how-to-track-car-maintenance" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const howToTrackCarMaintenanceEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
