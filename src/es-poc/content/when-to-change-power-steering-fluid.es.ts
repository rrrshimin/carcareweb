import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/cuando-cambiar-liquido-direccion-asistida";

const faqs = [
  {
    question: "¿Mi coche lleva líquido de dirección asistida?",
    answer: "Solo los vehículos con **asistencia hidráulica** utilizan este líquido. Muchos coches recientes tienen dirección asistida eléctrica (EPS), que emplea un motor y **no necesita fluido**. Puedes buscar un depósito identificado en el compartimento del motor o consultar el manual. Si no existe depósito y el manual no menciona el líquido, probablemente tenga dirección eléctrica.",
  },
  {
    question: "¿Cada cuánto se cambia el líquido de dirección asistida?",
    answer: "No existe un intervalo universal. Muchos fabricantes solo recomiendan comprobar el nivel y rellenar o revisar el estado cuando sea necesario. Algunos mecánicos independientes aconsejan un cambio preventivo cada **48.000-80.000 km (unas 30.000-50.000 millas)**, especialmente en vehículos antiguos, pero no es una pauta común a todos los modelos. Si el manual no fija un plazo, conviene vigilar el estado y sustituir el líquido si está contaminado o degradado.",
  },
  {
    question: "¿Qué señales indican que el líquido necesita atención?",
    answer: "Ruidos al girar, dirección más pesada de lo normal, líquido muy oscuro o con olor a quemado, espuma en el depósito y fugas cerca de la bomba o la cremallera. Estas señales también pueden indicar averías mecánicas, por lo que **requieren diagnóstico y no solamente un cambio de líquido**.",
  },
  {
    question: "¿Puedo rellenarlo en lugar de cambiarlo?",
    answer: "Rellenar puede ser adecuado cuando el nivel está algo bajo, siempre con el fluido de la **especificación correcta**. Si está muy oscuro, contaminado o deteriorado, añadir líquido nuevo no sustituye una renovación completa. Si necesitas rellenar con frecuencia, hay que investigar una posible fuga.",
  },
  {
    question: "¿Qué pasa si el nivel baja demasiado?",
    answer: "La bomba hidráulica puede funcionar sin lubricación suficiente, desgastarse rápidamente o averiarse. También puede aumentar el esfuerzo necesario para girar el volante. Si el depósito está muy bajo, **investiga la causa** en lugar de seguir rellenándolo sin reparar el problema.",
  },
  {
    question: "¿Cómo registro el mantenimiento de la dirección asistida?",
    answer: "Guarda la fecha, el kilometraje y las observaciones sobre el nivel, el color y el estado del líquido. Anota la especificación exacta si el coche requiere un tipo concreto. CarCare Diary permite registrar estas inspecciones y cambios para tener una referencia en futuras revisiones.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Cuándo cambiar el líquido de dirección asistida",
  hero: {
    category: "Mantenimiento",
    readTime: "4 min de lectura",
    title: "¿Cuándo hay que cambiar el líquido de la dirección asistida?",
    lede: "Los intervalos de cambio del líquido de la dirección asistida varían mucho de un vehículo a otro. Algunos fabricantes indican un plazo específico, mientras que otros recomiendan revisar el nivel y el estado del líquido y actuar solo si hay señales de deterioro. Antes de seguir recomendaciones generales, comprueba que tu coche tenga **dirección asistida hidráulica**: muchos modelos modernos utilizan asistencia eléctrica y no llevan este líquido.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Comprueba primero si tu coche lleva dirección asistida hidráulica. Muchos vehículos modernos tienen dirección eléctrica y **no utilizan líquido**. Si el sistema es hidráulico, puede que el fabricante no establezca un intervalo fijo de cambio. Revisa su estado, atiende a los síntomas y consulta el manual del vehículo.",
  },
  blocks: [
    { type: "primaryCta" },
    { type: "heading", text: "Dirección asistida hidráulica frente a eléctrica" },
    { type: "paragraph", text: "Antes de buscar un intervalo de mantenimiento, identifica qué sistema equipa tu coche:" },
    { type: "subheading", text: "Dirección asistida hidráulica (HPS)" },
    { type: "paragraph", text: "Utiliza una bomba, normalmente accionada por correa, y líquido a presión para facilitar el giro del volante. Suele tener un depósito de líquido en el compartimento del motor. Requiere comprobar periódicamente el nivel y, en algunos casos, sustituir el líquido. Es menos habitual en vehículos recientes." },
    { type: "subheading", text: "Dirección asistida eléctrica (EPS)" },
    { type: "paragraph", text: "Un motor eléctrico ayuda a girar la dirección. No hay depósito ni circuito hidráulico de dirección y **no se necesita líquido de dirección asistida**. Es muy habitual en vehículos fabricados desde aproximadamente la década de 2010." },
    { type: "heading", text: "Intervalos habituales del líquido de dirección asistida" },
    { type: "paragraph", text: "En los sistemas hidráulicos, el mantenimiento es menos uniforme que en el caso del aceite del motor o el refrigerante." },
    { type: "subheading", text: "Sin intervalo de sustitución programado" },
    { type: "paragraph", text: "Es lo más habitual en muchos fabricantes. El manual puede limitarse a indicar que se revise el nivel y el estado del líquido periódicamente y se rellene cuando sea necesario. Este fluido no se degrada tan rápido como el aceite del motor." },
    { type: "subheading", text: "Cambio según el estado del líquido" },
    { type: "paragraph", text: "Si aparece muy oscuro, huele a quemado o presenta contaminación, conviene valorar una sustitución o renovación del líquido, independientemente de los kilómetros. Un fluido deteriorado puede acelerar el desgaste de la bomba y las juntas." },
    { type: "subheading", text: "Recomendación preventiva de algunos mecánicos: 48.000-80.000 km (aprox. 30.000-50.000 millas)" },
    { type: "paragraph", text: "Algunos talleres sugieren este rango para vehículos antiguos o con mucho kilometraje. **No es un intervalo universal del fabricante**, sino una recomendación preventiva. El manual y la especificación del vehículo tienen prioridad." },
    { type: "heading", text: "Señales de que el líquido o el sistema de dirección necesitan atención" },
    { type: "paragraph", text: "Estas señales pueden estar relacionadas con el fluido, pero también con la bomba, las juntas o la cremallera. No basta con cambiar el líquido sin investigar la causa." },
    { type: "subheading", text: "Zumbidos o gemidos al girar el volante" },
    { type: "paragraph", text: "Un silbido o gemido agudo procedente del compartimento del motor, especialmente cerca del tope de giro, puede indicar bajo nivel de líquido, aire en el circuito o una bomba que está fallando." },
    { type: "subheading", text: "Dirección notablemente dura" },
    { type: "paragraph", text: "Si el volante exige bastante más esfuerzo del habitual, puede haber poco líquido, un problema de presión, una avería de la bomba o líquido muy degradado. **Una dirección de repente muy pesada es un problema de seguridad: hay que diagnosticar la causa, no limitarse a rellenar.**" },
    { type: "subheading", text: "Líquido oscuro o con olor a quemado" },
    { type: "paragraph", text: "El fluido suele ser transparente, ámbar o rojizo claro, según su formulación. Si al revisar el depósito se observa marrón muy oscuro o tiene olor a quemado, puede estar deteriorado." },
    { type: "subheading", text: "Espuma o burbujas en el depósito" },
    { type: "paragraph", text: "La espuma puede indicar entrada de aire, a menudo porque el nivel bajo permite a la bomba aspirarlo. Es necesario comprobar el sistema: un simple cambio de líquido puede no resolverlo." },
    { type: "subheading", text: "Fugas de líquido" },
    { type: "paragraph", text: "Las manchas aceitosas bajo la parte delantera o las zonas húmedas alrededor de la cremallera, la bomba, los manguitos o el depósito pueden indicar una fuga. Hay que localizar y reparar su origen; **no cubras una pérdida repetida solo rellenando.**" },
    { type: "heading", text: "Qué ocurre si se descuida este mantenimiento" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "El líquido degradado puede acelerar el desgaste de la bomba y de los retenes de la cremallera.",
        "Una fuga persistente puede dejar la bomba sin lubricación suficiente y provocar su avería.",
        "Sustituir una bomba de dirección asistida puede resultar costoso.",
        "Una dirección demasiado dura o que no responde con normalidad puede dificultar el control del vehículo en una emergencia.",
      ],
    },
    { type: "paragraph", text: "Si la dirección se vuelve repentinamente muy dura o el vehículo se controla de manera insegura, detente en un lugar seguro y solicita asistencia profesional." },
    { type: "heading", text: "Cómo registrar el mantenimiento de la dirección asistida" },
    { type: "paragraph", text: "CarCare Diary permite anotar inspecciones y trabajos de dirección asistida con fecha, kilometraje y observaciones, incluso cuando no hace falta cambiar el líquido. Guarda:" },
    {
      type: "list",
      variant: "check",
      items: [
        "Fecha de la inspección o sustitución.",
        "Estado observado: color, olor y nivel.",
        "Tipo y especificación del líquido utilizado, si el vehículo lo requiere.",
        "Síntomas detectados y otros trabajos realizados en el sistema.",
      ],
    },
    { type: "paragraph", text: "Un historial ordenado ayuda a comprobar si el nivel ha bajado entre revisiones y a recuperar la especificación correcta en la siguiente visita al taller." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Control del mantenimiento del coche", href: "/es/app-mantenimiento-coche" },
        { label: "Historial de mantenimiento", href: "/es/app-historial-mantenimiento-coche" },
        { label: "Cuándo cambiar el líquido de frenos", href: "/es/blog/cuando-cambiar-liquido-frenos" },
        { label: "Cuándo cambiar el refrigerante", href: "/es/blog/cuando-cambiar-liquido-refrigerante" },
        { label: "Cuándo cambiar el líquido de transmisión", href: "/es/blog/cuando-cambiar-aceite-transmision" },
        { label: "Mantenimiento por kilometraje", href: "/es/blog/mantenimiento-coche-por-kilometros" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "cuando-cambiar-liquido-direccion-asistida",
  cta: {
    kind: "interval",
    headline: "Registra el mantenimiento de la dirección asistida",
    endHeadline: "Guarda el historial de la dirección asistida en un solo lugar",
    image: "log",
    subtitle: "Conserva fechas, kilometraje, tipo de líquido y observaciones para cada revisión.",
    endSubtitle: "Consulta inspecciones, cambios de líquido y observaciones en un mismo historial.",
    imageAlt: "Pantalla de CarCare Diary para registrar un mantenimiento de dirección asistida",
  },
  seo: {
    title: "Cuándo cambiar el líquido de dirección asistida | CarCare Diary",
    description: "Descubre si tu coche utiliza líquido de dirección asistida, cuándo revisarlo, qué señales de desgaste vigilar y cómo registrar su mantenimiento.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-change-power-steering-fluid" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-liquide-direction-assistee" },
      { hreflang: "de", path: "/de/blog/wann-servolenkungsoel-wechseln" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-change-power-steering-fluid" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whenToChangePowerSteeringFluidEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
