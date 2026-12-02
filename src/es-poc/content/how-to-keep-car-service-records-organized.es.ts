import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/organizar-historial-mantenimiento-coche";

const faqs = [
  {
    question: "¿Qué debo guardar en el historial de mantenimiento del coche?",
    answer: "En cada revisión registra el tipo de trabajo, la fecha, el kilometraje, las piezas y los líquidos utilizados con sus especificaciones, así como cualquier observación o recomendación para después. Fecha y kilometraje son esenciales para calcular intervalos y construir una cronología útil.",
  },
  {
    question: "¿Debo anotar el kilometraje en todas las revisiones?",
    answer: "Sí. Es uno de los datos más importantes: indica cuánto has conducido desde la última intervención y permite calcular cuándo se acerca el siguiente servicio. La fecha aporta la cronología; el kilometraje la convierte también en una herramienta de planificación.",
  },
  {
    question: "¿Basta con guardar las facturas del taller?",
    answer: "Son pruebas útiles, pero no un sistema completo. Pueden no incluir el kilometraje o comentarios del mecánico, perderse o no reflejar trabajos hechos por tu cuenta. Úsalas como documentos de apoyo a un registro ordenado.",
  },
  {
    question: "¿Se puede organizar el mantenimiento del coche digitalmente?",
    answer: "Sí. Una aplicación como CarCare Diary permite registrar intervenciones con sus detalles desde el teléfono, clasificarlas y consultar el historial sin depender de papeles. Los datos del historial compartible pueden mostrarse mediante un enlace público de solo lectura.",
  },
  {
    question: "¿Un historial ordenado ayuda al vender el coche?",
    answer: "Sí. Poder mostrar un mantenimiento documentado reduce la incertidumbre del comprador y facilita explicar el estado del vehículo. No garantiza un precio de venta concreto, pero puede respaldar la confianza en el coche.",
  },
  {
    question: "¿CarCare Diary es gratuito?",
    answer: "Sí, para un vehículo. El plan gratuito permite llevar las revisiones, el kilometraje y la información compartible del historial. Los planes de pago amplían el número de vehículos y ofrecen funciones adicionales.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Organizar el historial de mantenimiento",
  hero: {
    category: "Guías",
    readTime: "5 min de lectura",
    title: "¿Cómo organizar el historial de mantenimiento de tu coche?",
    lede: "Para mantener ordenadas las revisiones del coche, usa **un único lugar para todos los registros**, anota el kilometraje en cada intervención, guarda los detalles mientras los recuerdas, diferencia los trabajos pendientes de los ya realizados y consulta el historial antes de cada visita al taller. Así podrás encontrar la información importante sin rebuscar entre facturas.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  blocks: [
    { type: "heading", text: "Por qué importa tener un historial ordenado" },
    { type: "paragraph", text: "Los registros desordenados suelen causar problemas precisamente cuando más los necesitas: el mecánico pregunta cuándo cambiaste el refrigerante y no lo recuerdas, recibes un aviso de servicio y no sabes si ya lo hiciste, o un comprador quiere ver las revisiones anteriores. Un historial incompleto crea incertidumbre para todos." },
    { type: "paragraph", text: "Organizar el mantenimiento no significa buscar la perfección. Significa disponer de un lugar fiable donde consultar lo realizado y actuar con información cuando llegue el momento." },
    { type: "primaryCta" },
    { type: "heading", text: "Qué documentos y datos conviene guardar" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Entradas de servicio:** un registro de cada mantenimiento o reparación: aceite, frenos, filtros, líquidos e inspecciones. Como mínimo, tipo de trabajo, fecha y kilometraje.",
        "**Especificaciones de piezas y líquidos:** viscosidad y norma del aceite, referencia del filtro, marca y medida de los neumáticos y especificaciones de otros fluidos. Ayudan a repetir el servicio correctamente.",
        "**Notas y observaciones:** comentarios del taller, síntomas observados y tareas recomendadas para más adelante.",
        "**Facturas y recibos:** documentos que sirven como justificante, pero no sustituyen un historial estructurado. Consérvalos como apoyo a las entradas.",
        "**Informes de inspección:** resultados de ITV u otras inspecciones técnicas, incluidos los defectos detectados y las recomendaciones.",
        "**Recordatorios pendientes:** trabajos recomendados para la próxima visita, como una correa que conviene vigilar o unas pastillas de freno que empiezan a desgastarse.",
      ],
    },
    {
      type: "links",
      intro: "Para saber qué campos incluir en una revisión, consulta:",
      links: [{ label: "Qué debe incluir el historial de mantenimiento", href: "/es/blog/que-incluir-historial-mantenimiento-coche" }],
    },
    { type: "heading", text: "Un sistema sencillo de cinco pasos" },
    {
      type: "list",
      variant: "steps",
      items: [
        "**Elige un lugar y úsalo siempre.** Puede ser una aplicación, un cuaderno o una carpeta digital. Lo importante es no repartir las revisiones entre fotos, correos, facturas sueltas y recuerdos.",
        "**Anota el kilometraje en cada entrada.** Sin ese dato tendrás una cronología aproximada, pero no podrás calcular con precisión los intervalos basados en distancia.",
        "**Guarda los detalles mientras estén recientes.** Registra la intervención, a ser posible, dentro del día siguiente. Es más fácil recordar entonces las piezas utilizadas, especificaciones y recomendaciones del mecánico.",
        "**Separa lo pendiente de lo terminado.** Si el taller recomienda vigilar una correa o revisar un freno más adelante, no lo presentes como una reparación completada. Mantén clara la diferencia.",
        "**Consulta el historial antes de cada servicio.** Dedica un minuto a revisar las últimas intervenciones, las recomendaciones pendientes y el kilometraje de la visita anterior. Ir al taller informado ayuda a evitar olvidos.",
      ],
    },
    { type: "heading", text: "Cinco hábitos que desordenan las revisiones" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Tratar las facturas como el historial completo:** una factura confirma un trabajo o pago, pero puede no reflejar el kilometraje ni las observaciones verbales del mecánico.",
        "**Guardar los documentos en demasiados sitios:** una foto en el móvil, una nota en otra aplicación y una factura en la guantera dificultan encontrar la respuesta cuando la necesitas.",
        "**Olvidar el kilometraje:** es el dato que permite interpretar los intervalos. Sin él, el historial pierde gran parte de su utilidad para planificar revisiones.",
        "**Anotar el trabajo sin especificaciones:** «Cambio de aceite» no cuenta tanto como «aceite sintético 0W-30 a los 58.400 km». Los detalles facilitan el siguiente servicio.",
        "**No registrar las recomendaciones posteriores:** muchos fallos se detectan antes de requerir una intervención inmediata. Si no anotas esas observaciones, tendrás que descubrirlas de nuevo más adelante.",
      ],
    },
    { type: "heading", text: "Cómo CarCare Diary mantiene la información en un solo lugar" },
    { type: "paragraph", text: "CarCare Diary es una aplicación de mantenimiento para iPhone y Android que permite guardar el tipo de servicio, la fecha, el kilometraje, las piezas, los líquidos y las notas de cada entrada. Con el tiempo se forma un historial cronológico por vehículo y categoría." },
    { type: "paragraph", text: "No necesitas reconstruir las revisiones a partir de papeles dispersos. Puedes consultar cuándo hiciste un trabajo, revisar las intervenciones anteriores y generar un enlace público de solo lectura con el historial compartible para un comprador o un taller, respetando los datos que muestra esa vista." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Cómo registrar el mantenimiento del coche", href: "/es/blog/como-registrar-mantenimiento-coche" },
        { label: "Qué debe incluir el historial de mantenimiento", href: "/es/blog/que-incluir-historial-mantenimiento-coche" },
        { label: "Historial de mantenimiento", href: "/es/historial-mantenimiento-coche" },
        { label: "Registro digital de mantenimiento", href: "/es/registro-mantenimiento-vehiculo" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "organizar-historial-mantenimiento-coche",
  cta: {
    kind: "records",
    headline: "Todas las revisiones de tu coche, bien organizadas",
    endHeadline: "Conserva un historial que puedas consultar cuando lo necesites",
    image: "log",
    subtitle: "Guarda tipo de trabajo, fecha, kilometraje y notas en un solo lugar.",
    endSubtitle: "Consulta el historial de cada vehículo en CarCare Diary.",
    imageAlt: "Pantalla de CarCare Diary para organizar el historial de mantenimiento",
  },
  seo: {
    title: "Organizar el historial de mantenimiento del coche | CarCare Diary",
    description: "Aprende a ordenar facturas, revisiones y kilometraje en un único historial útil para el taller, las próximas revisiones y la venta del coche.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/how-to-keep-car-service-records-organized" },
      { hreflang: "fr", path: "/fr/blog/organiser-historique-entretien-voiture" },
      { hreflang: "de", path: "/de/blog/auto-serviceunterlagen-organisieren" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/how-to-keep-car-service-records-organized" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const howToKeepCarServiceRecordsOrganizedEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
