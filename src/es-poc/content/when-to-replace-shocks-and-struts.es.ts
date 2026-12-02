import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/cuando-cambiar-amortiguadores-coche";

const faqs = [
  {
    question: "¿Cuánto duran los amortiguadores y puntales?",
    answer: "No existe un intervalo fijo. Muchos talleres recomiendan revisarlos alrededor de los **80.000-100.000 km**, pero los baches, caminos de grava, badenes y el tipo de conducción pueden acelerar el desgaste. Es más fiable tener en cuenta su estado y los síntomas que sustituirlos automáticamente a una cifra determinada.",
  },
  {
    question: "¿Cuál es la diferencia entre un amortiguador y un puntal?",
    answer: "El amortiguador es una unidad de control del movimiento que trabaja junto a un muelle separado. El puntal es parte estructural de la suspensión e integra amortiguación y, normalmente, el muelle; puede influir en la geometría de dirección. Por eso sustituir un puntal suele ser más complejo. Algunos coches llevan puntales delante y amortiguadores independientes detrás, aunque no es una regla universal.",
  },
  {
    question: "¿Hay que cambiarlos por parejas?",
    answer: "Sí, normalmente se sustituyen los dos del mismo eje: los dos delanteros o los dos traseros. Si solo uno es nuevo, puede haber diferencias de amortiguación entre las ruedas, con efectos sobre la estabilidad. El componente del lado contrario suele haber soportado condiciones parecidas y puede estar desgastado también.",
  },
  {
    question: "¿Un amortiguador desgastado aumenta la distancia de frenado?",
    answer: "Puede hacerlo. Los amortiguadores ayudan a mantener las ruedas en contacto con el firme. Si un neumático rebota o pierde apoyo de forma repetida, la frenada se vuelve menos eficaz, especialmente en superficies irregulares. Su estado afecta a la seguridad, no solo a la comodidad.",
  },
  {
    question: "¿Puedo revisar los amortiguadores por mi cuenta?",
    answer: "Una prueba orientativa consiste en presionar firmemente una esquina del coche y soltarla: si rebota demasiadas veces antes de estabilizarse, podría haber desgaste. También puedes buscar fugas visibles. Esta prueba de rebote es preliminar y **no sustituye una inspección profesional**, que debe incluir soportes, casquillos y otros componentes de la suspensión.",
  },
  {
    question: "¿Es necesaria una alineación después de cambiarlos?",
    answer: "Al sustituir puntales suele recomendarse comprobar la alineación, porque se altera parte de la geometría de suspensión. Cambiar amortiguadores independientes, especialmente los traseros, no siempre obliga a hacerlo. Pregunta al taller si procede revisarla en tu modelo.",
  },
  {
    question: "¿Cómo registro la reparación en CarCare Diary?",
    answer: "Añade la fecha, el kilometraje, qué esquinas o ejes se repararon, las referencias de las piezas y el estado de las anteriores. Incluye si se revisó la alineación y los síntomas de desgaste de neumáticos. Así podrás consultar el historial de suspensión de cada vehículo cuando sea necesario.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Amortiguadores y suspensión",
  hero: {
    category: "Mantenimiento",
    readTime: "5 min de lectura",
    title: "¿Cuándo hay que cambiar los amortiguadores del coche?",
    lede: "Los amortiguadores y los conjuntos de puntal de suspensión suelen desgastarse gradualmente a lo largo de decenas de miles de kilómetros. Los síntomas pueden pasar desapercibidos hasta que empeoran la estabilidad, el confort y el desgaste de los neumáticos. A diferencia del aceite, **su sustitución depende principalmente del estado**, aunque anotar el kilometraje ayuda a decidir cuándo conviene revisarlos.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  shortAnswer: {
    label: "Respuesta rápida",
    body: "No hay un kilometraje universal de sustitución: es una decisión **basada en el estado**. Es razonable revisar amortiguadores y puntales alrededor de los **80.000-100.000 km** o antes si aparecen rebotes excesivos, fugas de aceite, balanceo, ruidos o desgaste irregular de los neumáticos. Si se detecta un fallo, lo habitual es sustituir **los dos elementos del mismo eje** para mantener un comportamiento equilibrado.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "No sigas conduciendo en estos casos",
      body: "**Estabilidad gravemente comprometida:** grandes balanceos, dirección imprevisible o inseguridad evidente a velocidad. **Golpes o ruidos fuertes** de suspensión que aumentan de golpe. **Daños visibles** en una rueda o sospecha de suspensión estructuralmente comprometida después de un impacto. Detente en un lugar seguro y busca ayuda profesional antes de seguir.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Qué hacen los amortiguadores y los puntales" },
    { type: "paragraph", text: "Los muelles absorben los impactos comprimiéndose y recuperando su forma. Los amortiguadores y puntales controlan ese movimiento y transforman su energía en calor, para que la rueda vuelva a apoyarse sobre el asfalto sin rebotar varias veces. Si se pierde la capacidad de amortiguación, el coche rebota, se inclina más en curvas, hunde el morro al frenar y puede perder contacto efectivo entre las ruedas y la carretera." },
    { type: "paragraph", text: "Un **amortiguador** es un elemento de amortiguación independiente que trabaja con un muelle separado. Un **puntal** o conjunto tipo *strut* integra el amortiguador en un conjunto estructural de la suspensión y puede formar parte de la geometría de dirección. Cambiar puntales suele requerir una comprobación de la alineación; cambiar amortiguadores traseros independientes no siempre." },
    { type: "heading", text: "Señales de desgaste" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Rebotes excesivos:** tras un bache, la carrocería sigue oscilando más de lo normal.",
        "**Balanceo en curvas:** el coche se inclina demasiado y tarda en estabilizarse.",
        "**Hundimiento del morro al frenar:** la carrocería se inclina hacia delante y el comportamiento puede resultar menos predecible.",
        "**Desgaste de neumáticos en forma de ondas o «copas»:** un contacto irregular con el asfalto puede producir zonas alternas de desgaste; también hay otras causas posibles.",
        "**Vibraciones en el volante:** a velocidades de carretera, un neumático que pierde apoyo por falta de amortiguación puede transmitir vibraciones a la dirección. También pueden deberse al equilibrado de ruedas u otras causas.",
        "**Fuga de aceite en el cuerpo del amortiguador:** puede indicar pérdida de fluido y de capacidad de amortiguación.",
        "**Golpes o traqueteos:** pueden proceder del puntal, sus soportes, casquillos o de otros componentes de suspensión; necesitan inspección.",
      ],
    },
    { type: "heading", text: "Cuándo dejar de conducir y pedir asistencia" },
    { type: "paragraph", text: "No continúes circulando si observas cualquiera de estas situaciones:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "La estabilidad está gravemente comprometida: grandes balanceos, comportamiento imprevisible de la dirección o inseguridad evidente a velocidad.",
        "Un golpe o ruido fuerte de suspensión aumenta rápidamente.",
        "Después de un impacto, una rueda presenta daños visibles o sospechas que la suspensión está estructuralmente comprometida.",
      ],
    },
    { type: "paragraph", text: "En esos casos, detente en un lugar seguro y busca ayuda profesional antes de seguir." },
    { type: "heading", text: "Orientaciones para la sustitución" },
    {
      type: "table",
      headers: ["Situación", "Qué hacer"],
      rows: [
        ["Vehículo con más de 100.000 km", "Revisar amortiguadores y puntales en el próximo servicio si no se han inspeccionado recientemente."],
        ["Desgaste ondulado en los neumáticos", "Revisar la suspensión; puede ser una señal de amortiguación deficiente."],
        ["Fuga de aceite visible en el amortiguador", "Inspección y sustitución del componente defectuoso según el diagnóstico."],
        ["Más de uno o dos rebotes tras un bache", "Una prueba de rebote es preliminar y puede indicar desgaste: pedir una inspección profesional."],
        ["Sustitución de puntales", "Comprobar la alineación de las ruedas después del trabajo."],
        ["Solo un lado presenta fallo", "Lo habitual es cambiar los dos componentes del mismo eje para equilibrar la amortiguación."],
      ],
    },
    { type: "heading", text: "Qué datos del historial ayudan" },
    {
      type: "list",
      variant: "check",
      items: [
        "Kilometraje de las últimas inspecciones y sustituciones de amortiguadores o puntales.",
        "Observaciones sobre desgaste de neumáticos al rotarlos, especialmente desgaste ondulado.",
        "Reparaciones anteriores de brazos, silentblocks, rótulas o rodamientos.",
        "Historial de impactos fuertes: baches, bordillos o uso por pistas en mal estado.",
      ],
    },
    { type: "heading", text: "Cómo registrar el mantenimiento de la suspensión" },
    { type: "paragraph", text: "Guarda la fecha y el kilometraje de cada inspección o cambio, las ruedas afectadas, el estado de los componentes retirados y trabajos relacionados como alineación, soportes, guardapolvos o topes. CarCare Diary permite añadir estos detalles como notas a los registros de mantenimiento de cada coche." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Por qué vibra el coche", href: "/blog/why-is-my-car-shaking" },
        { label: "Por qué vibra el volante", href: "/blog/why-is-my-steering-wheel-shaking" },
        { label: "Desgaste irregular de neumáticos", href: "/blog/why-are-my-tires-wearing-unevenly" },
        { label: "Cuándo hacer una alineación", href: "/es/blog/cuando-hacer-alineacion-ruedas" },
        { label: "Rotación de neumáticos", href: "/blog/when-to-rotate-tires" },
        { label: "Plan de mantenimiento por kilómetros", href: "/es/blog/mantenimiento-coche-por-kilometros" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "cuando-cambiar-amortiguadores-coche",
  cta: {
    kind: "replacement",
    headline: "Registra los cambios de amortiguadores",
    endHeadline: "Conserva el historial de suspensión de tu coche",
    image: "log",
    subtitle: "Guarda fecha, kilómetros, piezas y controles de alineación.",
    endSubtitle: "Registra inspecciones y reparaciones de suspensión en CarCare Diary.",
    imageAlt: "Pantalla de CarCare Diary para registrar un cambio de amortiguadores",
  },
  seo: {
    title: "Cuándo cambiar los amortiguadores: señales y revisión | CarCare Diary",
    description: "Descubre las señales de amortiguadores desgastados, cuándo revisarlos y por qué influyen en frenado, estabilidad y neumáticos.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-shocks-and-struts" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-amortisseurs-voiture" },
      { hreflang: "de", path: "/de/blog/wann-stossdaempfer-federbeine-wechseln" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-shocks-and-struts" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whenToReplaceShocksAndStrutsEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
