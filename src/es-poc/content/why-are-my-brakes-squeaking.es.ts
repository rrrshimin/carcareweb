import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/por-que-chirrian-frenos-coche";

const faqs = [
  {
    question: "¿Un chirrido de frenos siempre es grave?",
    answer: "No. Un chirrido ligero después de la lluvia, por condensación nocturna o en las primeras frenadas de la mañana es frecuente y puede desaparecer al eliminarse el óxido superficial. Sin embargo, chirridos constantes en cada frenada o cualquier ruido metálico merecen revisión rápida.",
  },
  {
    question: "¿Qué es el avisador de desgaste de las pastillas?",
    answer: "Es una lengüeta metálica que entra en contacto con el disco cuando la pastilla alcanza un espesor bajo. Produce un sonido agudo para alertar de que las pastillas están próximas al cambio. Si oyes ese ruido de forma constante durante la frenada, hazlas revisar cuanto antes.",
  },
  {
    question: "¿Las pastillas cristalizadas pueden chirriar?",
    answer: "Sí. El calor excesivo, como el generado por frenadas prolongadas en una bajada o por un asentamiento incorrecto, puede crear una superficie dura y lisa. Esto provoca chirridos y puede perjudicar la frenada. Un profesional valorará si hay que sustituir las pastillas o actuar sobre los discos.",
  },
  {
    question: "¿Cuánto puedo seguir conduciendo con los frenos chirriando?",
    answer: "Depende de la causa. Si se trata del avisador de desgaste, solicita revisión en los próximos días. **Si hay roce metálico, pérdida de eficacia o el pedal cambia de tacto, deja de conducir y pide una inspección inmediata.** No conviene adivinar la causa de un fallo de frenos.",
  },
  {
    question: "¿Es normal que chirríen unas pastillas nuevas?",
    answer: "Puede ocurrir durante los primeros cientos de kilómetros de asentamiento, y algunas mezclas de alto rendimiento generan más ruido. Si el chirrido es notable o continúa más allá de ese periodo, revisa la instalación, las piezas y el estado del disco.",
  },
  {
    question: "¿Cómo registro el mantenimiento de los frenos?",
    answer: "Guarda cada cambio de pastillas o discos y cada servicio del líquido, indicando fecha, kilometraje, eje, piezas usadas y observaciones. CarCare Diary permite conservar estas notas y configurar recordatorios de revisión.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Por qué chirrían los frenos",
  hero: {
    category: "Diagnóstico de problemas",
    readTime: "5 min de lectura",
    title: "¿Por qué chirrían los frenos del coche?",
    lede: "Los ruidos de frenos pueden ir de algo inofensivo a una avería urgente. Un chirrido ligero al empezar a conducir después de llover, o en las primeras frenadas de la mañana, suele desaparecer pronto. En cambio, **chirridos persistentes, sonido de metal rozando, vibración del pedal o cambios en la capacidad de frenado** no son normales y requieren inspección. Los frenos son un sistema de seguridad fundamental; si tienes dudas, haz que los revise un profesional.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  prefaceCallout: {
    title: "Importante",
    body: "Esta guía describe causas posibles, no constituye un diagnóstico. Si notas menor capacidad de frenado, ruido metálico, desvíos al frenar o un testigo encendido, detente en un lugar seguro y solicita asistencia o revisión mecánica.",
  },
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Entre las causas habituales están los **avisadores de desgaste de las pastillas, el polvo de freno, la humedad superficial, las pastillas o discos cristalizados y las piezas de fijación flojas**. Un chirrido breve tras la lluvia puede ser normal. Un ruido persistente, un roce metálico o cualquier pérdida de eficacia exige revisión cuanto antes.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Importante: seguridad",
      body: "**No sigas conduciendo** si hay roce metálico, distancia de frenado más larga, el coche tira a un lado, el pedal está blando o se hunde, hay vibración o un testigo de frenos encendido. Detente en un lugar seguro y pide inspección inmediata.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Cuándo hay que revisar los frenos de inmediato" },
    { type: "paragraph", text: "Solicita una inspección sin demora si ocurre cualquiera de estas situaciones:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Ruido de rozamiento metálico o de metal contra metal al frenar.",
        "Distancia de frenado claramente más larga.",
        "El coche tira hacia un lado al frenar.",
        "El pedal está blando, esponjoso o se hunde hacia el suelo.",
        "Vibración o pulsaciones en el pedal.",
        "Testigo de avería de frenos encendido en el cuadro.",
      ],
    },
    { type: "heading", text: "Causas frecuentes del chirrido de frenos" },
    { type: "subheading", text: "Avisador de desgaste de las pastillas" },
    { type: "paragraph", text: "Muchas pastillas incorporan una pequeña lengüeta metálica que toca el disco al alcanzar cierto espesor mínimo. Produce un chirrido agudo continuo de manera deliberada para avisar de que hay que revisar las pastillas. Si lo escuchas en cada frenada, pide una inspección pronto." },
    { type: "subheading", text: "Humedad y óxido superficial" },
    { type: "paragraph", text: "Los discos de hierro pueden cubrirse de una fina película de óxido durante la noche o después de la lluvia. Las primeras frenadas suelen limpiarla y el ruido desaparece. Si se va rápidamente y el coche frena con normalidad, suele ser algo habitual." },
    { type: "subheading", text: "Polvo de freno o pequeños restos" },
    { type: "paragraph", text: "El polvo acumulado o alguna partícula atrapada entre pastilla y disco puede producir chirridos. A veces desaparece por sí solo; otras veces requiere limpieza y revisión." },
    { type: "subheading", text: "Pastillas o discos cristalizados" },
    { type: "paragraph", text: "El sobrecalentamiento, por ejemplo tras frenar suavemente de forma continua en un descenso, puede endurecer y alisar la superficie de fricción. Las piezas cristalizadas pueden chirriar y **reducir la eficacia de frenado**. Un mecánico debe decidir si necesitan sustitución o tratamiento." },
    { type: "subheading", text: "Pastillas desgastadas hasta el soporte metálico" },
    { type: "paragraph", text: "Si se sobrepasa el límite de desgaste, el soporte metálico puede rozar directamente el disco. Esto suele generar un **ruido de molienda o raspado**, más urgente que un simple chirrido." },
    { type: "subheading", text: "Grapas, chapas o componentes sueltos" },
    { type: "paragraph", text: "Los clips de sujeción, chapas antirruido o herrajes de la pinza pueden aflojarse, secarse o corroerse con el tiempo. Provocan ruidos no necesariamente asociados al espesor de la pastilla y suelen revisarse durante el servicio de frenos." },
    { type: "subheading", text: "Rodaje de pastillas nuevas" },
    { type: "paragraph", text: "Unas pastillas recién instaladas pueden chirriar durante el asentamiento sobre el disco, a lo largo de los primeros cientos de kilómetros. Si el ruido es intenso, empeora o persiste, debe comprobarse la instalación y la compatibilidad de las piezas." },
    { type: "heading", text: "Qué puede revelar el historial de mantenimiento" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Fecha y kilometraje del último cambio de pastillas.",
        "Última sustitución o inspección de discos.",
        "Historial de cambios del líquido de frenos.",
        "Observaciones previas sobre ruido, vibración o desvíos al frenar.",
        "Kilómetros recorridos desde la última revisión de frenos.",
      ],
    },
    { type: "heading", text: "Cómo registrar las intervenciones de frenos" },
    { type: "paragraph", text: "CarCare Diary permite guardar los cambios de pastillas y discos, el líquido de frenos y las observaciones de ruidos o síntomas. Anota fecha, kilometraje, eje afectado, piezas instaladas y el estado encontrado para poder explicar con precisión el problema al mecánico y planificar la próxima inspección." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Cuándo cambiar las pastillas de freno", href: "/es/blog/cuando-cambiar-pastillas-freno" },
        { label: "Cuándo cambiar los discos de freno", href: "/es/blog/cuando-cambiar-discos-freno" },
        { label: "Cuándo cambiar el líquido de frenos", href: "/es/blog/cuando-cambiar-liquido-frenos" },
        { label: "Aplicación de mantenimiento del coche", href: "/es/app-mantenimiento-coche" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "por-que-chirrian-frenos-coche",
  cta: {
    kind: "symptom",
    headline: "Guarda el historial de tus frenos",
    endHeadline: "Todas las revisiones de frenos en un mismo registro",
    image: "log",
    subtitle: "Registra pastillas, discos y observaciones del taller con fecha y kilometraje.",
    endSubtitle: "Conserva las reparaciones de frenos de cada vehículo en CarCare Diary.",
    imageAlt: "Pantalla de CarCare Diary para registrar el mantenimiento de frenos",
  },
  seo: {
    title: "Por qué chirrían los frenos: causas y señales de alarma | CarCare Diary",
    description: "Descubre por qué chirrían los frenos, cuándo el ruido puede ser peligroso y cómo llevar un historial de sus reparaciones.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/why-are-my-brakes-squeaking" },
      { hreflang: "fr", path: "/fr/blog/pourquoi-freins-voiture-grincent" },
      { hreflang: "de", path: "/de/blog/bremsen-quietschen-ursachen" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/why-are-my-brakes-squeaking" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whyAreMyBrakesSqueakingEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
