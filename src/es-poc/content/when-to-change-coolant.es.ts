import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/cuando-cambiar-liquido-refrigerante";

const faqs = [
  {
    question: "¿Cada cuánto se cambia el líquido refrigerante?",
    answer: "Depende del vehículo y de la formulación. En coches antiguos con líquido convencional era habitual cambiarlo cada 2 años o 48.000 km (30.000 millas). Muchos modelos actuales utilizan refrigerantes OAT o de larga duración con intervalos de 5 años o más de 160.000 km (100.000 millas). Algunos fabricantes recomiendan inspecciones en vez de cambios fijos. Consulta el manual.",
  },
  {
    question: "¿Para qué sirve exactamente el refrigerante?",
    answer: "Transporta el calor del motor hacia el radiador para evitar el sobrecalentamiento. Además, protege de la congelación y contiene aditivos contra el óxido y las incrustaciones. Con el tiempo esos aditivos se agotan, incluso cuando el líquido parece limpio.",
  },
  {
    question: "¿Cuáles son las señales de que hay que revisar el refrigerante?",
    answer: "Temperatura del motor superior a la normal, bajada del nivel, líquido marrón o con residuos, olor dulce que pueda indicar una fuga o calefacción menos eficaz. Cualquiera de estas señales merece una revisión.",
  },
  {
    question: "¿Puedo rellenar yo mismo el refrigerante?",
    answer: "Puedes añadir líquido compatible al depósito de expansión, pero **solo con el motor completamente frío**. Nunca abras el tapón del radiador ni el del depósito en caliente: el circuito está presurizado. Utiliza únicamente la formulación especificada por el fabricante.",
  },
  {
    question: "¿Importa el tipo de refrigerante?",
    answer: "Sí. Los refrigerantes convencionales, OAT, HOAT y otros contienen distintos paquetes de inhibidores y no son necesariamente compatibles. Un producto inadecuado puede reducir la protección o dañar componentes. Consulta la especificación del manual o del depósito.",
  },
  {
    question: "¿Cómo registrar cuándo cambié el refrigerante?",
    answer: "Guarda la fecha, el kilometraje y el tipo de líquido utilizado. El intervalo puede depender del tiempo y de la distancia, así que conviene conservar ambos datos. CarCare Diary permite guardar ese mantenimiento con notas y configurar recordatorios.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Cambiar el líquido refrigerante",
  hero: {
    category: "Mantenimiento",
    readTime: "5 min de lectura",
    title: "¿Cuándo cambiar el líquido refrigerante del coche?",
    lede: "El líquido refrigerante (o anticongelante) protege el motor del sobrecalentamiento, las heladas y la corrosión interna. Los intervalos varían mucho según el vehículo y la formulación: los refrigerantes antiguos solían durar menos, mientras que muchos productos modernos de larga duración aguantan varios años. El manual del propietario es la referencia fiable para conocer el calendario de tu coche.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Los intervalos son muy variables. Los vehículos antiguos con refrigerante convencional suelen seguir un plazo de **unos 2 años o 48.000 km (aprox. 30.000 millas)**. Muchos coches modernos con refrigerante de larga duración especifican **5 años o más de 160.000 km (aprox. 100.000 millas)**. La formulación y la antigüedad del vehículo determinan el intervalo correcto: consulta el manual.",
    footnote: "Estas cifras son orientativas. Sigue siempre las indicaciones específicas del fabricante.",
  },
  blocks: [
    { type: "callout", tone: "danger", title: "Importante: seguridad", body: "**Nunca abras el tapón del radiador ni el del depósito de refrigerante con el motor caliente o templado.** El circuito trabaja a presión y el líquido puede superar los 100 °C. Deja que el motor se enfríe completamente antes de comprobar o añadir refrigerante." },
    { type: "primaryCta" },
    { type: "heading", text: "Para qué sirve el refrigerante y por qué hay que sustituirlo" },
    { type: "paragraph", text: "El líquido refrigerante circula por el motor y el radiador, absorbiendo y liberando calor para evitar el sobrecalentamiento. Contiene componentes anticongelantes que protegen el circuito en invierno e inhibidores de corrosión que ayudan a evitar óxido, incrustaciones y corrosión electroquímica en las piezas metálicas." },
    { type: "paragraph", text: "Los inhibidores se agotan con el tiempo y los kilómetros. Cuando pierden eficacia, el circuito deja de estar suficientemente protegido aunque el líquido siga pareciendo limpio y conserve su color. Por eso es necesario cambiarlo según el calendario, incluso si la refrigeración parece funcionar con normalidad." },
    { type: "heading", text: "Intervalos habituales para cambiar el refrigerante" },
    { type: "subheading", text: "Refrigerante convencional (aditivos inorgánicos)" },
    { type: "paragraph", text: "**Intervalo:** cada 2 años o unos 48.000 km (30.000 millas)." },
    { type: "paragraph", text: "Se encuentra en muchos vehículos antiguos. Sus inhibidores duran menos, por lo que requiere cambios más frecuentes. A menudo es verde o amarillo, pero el color no identifica de forma fiable el tipo." },
    { type: "subheading", text: "Refrigerante OAT (tecnología de ácidos orgánicos)" },
    { type: "paragraph", text: "**Intervalo:** cada 5 años o unos 160.000 km (100.000 millas)." },
    { type: "paragraph", text: "Es habitual en coches modernos. Su formulación proporciona una protección anticorrosión más prolongada. Suele verse naranja, rojo o rosa. No debe mezclarse con un refrigerante convencional incompatible." },
    { type: "subheading", text: "Refrigerante HOAT (OAT híbrido)" },
    { type: "paragraph", text: "**Intervalo:** generalmente 5 años, pero varía." },
    { type: "paragraph", text: "Combina tecnologías tradicionales y orgánicas. Lo utilizan distintos fabricantes, y tanto la duración como la compatibilidad dependen de la formulación exacta. Sigue las especificaciones del vehículo." },
    { type: "callout", tone: "warning", title: "Importante", body: "**No identifiques el refrigerante únicamente por su color.** Distintos fabricantes pueden teñir de forma diferente la misma formulación, y mezclar líquidos también altera el color. Usa siempre la especificación indicada en el manual." },
    { type: "heading", text: "Señales de que el refrigerante necesita atención antes" },
    { type: "subheading", text: "Temperatura del motor más alta de lo habitual" },
    { type: "paragraph", text: "Un aumento de la temperatura normal puede indicar que el circuito está perdiendo eficacia. Comprueba el nivel cuando el motor esté completamente frío y revisa posibles fugas o problemas con el termostato." },
    { type: "subheading", text: "Nivel por debajo del mínimo" },
    { type: "paragraph", text: "Un circuito estanco no debería perder líquido. Una bajada recurrente suele indicar una fuga externa (manguera, radiador o depósito) o interna (por ejemplo, junta de culata). Rellenar sin encontrar la causa no resuelve el problema." },
    { type: "subheading", text: "Líquido marrón, oxidado o con residuos" },
    { type: "paragraph", text: "Si los inhibidores pierden eficacia, pueden aparecer óxido e incrustaciones. Un refrigerante turbio, marrón o con sedimentos puede indicar corrosión y necesidad de revisar y limpiar el sistema." },
    { type: "subheading", text: "Olor dulce cerca del motor" },
    { type: "paragraph", text: "El refrigerante tiene un olor dulce característico. Si aparece fuera del coche o dentro del habitáculo, puede indicar una fuga. No lo ignores: una pérdida de refrigerante puede acabar en sobrecalentamiento." },
    { type: "subheading", text: "La calefacción calienta menos" },
    { type: "paragraph", text: "La calefacción utiliza el calor del refrigerante del motor. Una reducción importante puede deberse a un nivel bajo, aire en el circuito o un termostato averiado. Conviene investigar la causa." },
    { type: "subheading", text: "Humo blanco o vapor persistente por el escape" },
    { type: "paragraph", text: "Un poco de vapor por condensación con el escape frío es normal. El humo blanco persistente puede indicar entrada de refrigerante en los cilindros, a menudo por un problema de junta de culata. Requiere una revisión mecánica pronta." },
    { type: "heading", text: "Qué puede pasar si no cambias el refrigerante" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Corrosión en radiador, bomba de agua, radiador de calefacción y culata.",
        "Acumulación de depósitos que reduce la eficacia de refrigeración.",
        "Sobrecalentamiento y, en casos graves, daños del motor o de la junta de culata.",
        "Deterioro de las juntas de la bomba por un líquido ácido o agotado.",
        "Obstrucción del radiador de calefacción por residuos antiguos.",
      ],
    },
    { type: "heading", text: "Cómo llevar el registro de cambios de refrigerante" },
    { type: "paragraph", text: "Anota el cambio o limpieza del circuito con la fecha, el kilometraje y el tipo exacto de refrigerante. En los líquidos de larga duración la fecha es especialmente importante, pero también conviene registrar la distancia recorrida." },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Fecha del cambio de refrigerante.",
        "Kilometraje al hacer el mantenimiento.",
        "Tipo utilizado (OAT, HOAT, convencional y especificación).",
        "Observaciones sobre el estado del líquido anterior.",
      ],
    },
    { type: "paragraph", text: "CarCare Diary permite registrar este mantenimiento en la categoría de líquidos o refrigeración, guardar fecha y kilometraje y configurar un recordatorio para la próxima intervención." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "App de mantenimiento del coche", href: "/es/app-mantenimiento-coche" },
        { label: "Recordatorios de mantenimiento", href: "/es/recordatorios-mantenimiento-coche" },
        { label: "Cuándo cambiar el aceite del motor", href: "/es/blog/cuando-cambiar-aceite-motor" },
        { label: "Cuándo cambiar el líquido de frenos", href: "/blog/when-to-change-brake-fluid" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "cuando-cambiar-liquido-refrigerante",
  cta: {
    kind: "interval",
    headline: "Controla los cambios de refrigerante por fecha y kilometraje",
    endHeadline: "Todo el mantenimiento del refrigerante en un solo lugar",
    image: "log",
    subtitle: "Guarda cada mantenimiento con su fecha y kilometraje y recibe recordatorios de lo que toca después.",
    endSubtitle: "Registra las revisiones, controla el kilometraje y lleva el historial del coche en el móvil.",
    imageAlt: "Pantalla de CarCare Diary para añadir un mantenimiento",
  },
  seo: {
    title: "Cuándo cambiar el líquido refrigerante: intervalos y señales | CarCare Diary",
    description: "Conoce cada cuánto cambiar el refrigerante según el tipo y la antigüedad del coche, qué señales indican problemas y cómo llevar un registro de los cambios.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-change-coolant" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-liquide-refroidissement" },
      { hreflang: "de", path: "/de/blog/wann-kuehlmittel-wechseln" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-change-coolant" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whenToChangeCoolantEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
