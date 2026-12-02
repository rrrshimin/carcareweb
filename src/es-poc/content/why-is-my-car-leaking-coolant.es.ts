import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/perdida-liquido-refrigerante-coche";

const faqs = [
  {
    question: "¿De qué color es el refrigerante y cómo identifico una fuga?",
    answer: "Puede ser verde, naranja, rosa, azul, amarillo o morado, según su composición; muchos productos tienen olor dulzón. Un charco de líquido coloreado cerca del motor o del radiador puede ser refrigerante. El agua transparente que gotea por la condensación del aire acondicionado en días cálidos suele ser normal. No los confundas.",
  },
  {
    question: "¿Puedo conducir si el coche pierde refrigerante?",
    answer: "Una humedad muy pequeña que no hace descender el nivel puede vigilarse temporalmente, pero una fuga que sí lo reduce necesita reparación antes de causar sobrecalentamiento. Si el testigo se enciende o la aguja alcanza la zona roja, detente de forma segura y no continúes conduciendo.",
  },
  {
    question: "¿Puedo añadir refrigerante por mi cuenta?",
    answer: "Puedes rellenar el vaso de expansión **solo con el motor frío** y siguiendo las instrucciones del fabricante. Nunca abras un tapón con el motor caliente: el circuito está presurizado y puede expulsar líquido hirviendo o vapor. Utiliza la especificación adecuada; mezclar refrigerantes incompatibles puede provocar problemas.",
  },
  {
    question: "¿De dónde viene el olor dulce del refrigerante?",
    answer: "Muchos anticongelantes, especialmente los que contienen etilenglicol, desprenden un olor característico dulce o parecido al jarabe cuando se escapan o se calientan. Si el refrigerante entra en la cámara de combustión, puede producir humo blanco con un olor similar. Es una pista, no una prueba definitiva.",
  },
  {
    question: "¿Cómo sé si el nivel de refrigerante es bajo?",
    answer: "Consulta el vaso de expansión, normalmente un depósito de plástico translúcido con marcas MIN y MAX. Comprueba el nivel con el motor frío y sin abrir un tapón caliente. Si baja constantemente y necesitas rellenarlo con frecuencia, probablemente existe una pérdida que debe investigarse.",
  },
  {
    question: "¿Cómo registro los cambios de refrigerante y las fugas?",
    answer: "Anota fecha, kilometraje y especificación del líquido en cada cambio. Añade los rellenos, la frecuencia con la que baja el nivel, las reparaciones y cualquier episodio de sobrecalentamiento. CarCare Diary permite incorporar observaciones al historial de cada vehículo.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Pérdida de refrigerante",
  hero: {
    category: "Diagnóstico de problemas",
    readTime: "5 min de lectura",
    title: "¿Por qué pierde líquido refrigerante mi coche?",
    lede: "Una mancha bajo el coche, un nivel de refrigerante que desciende o un olor dulce pueden indicar una fuga del circuito de refrigeración. Algunas averías son relativamente sencillas de reparar y otras pueden provocar sobrecalentamiento y daños graves. **No ignores un nivel bajo de refrigerante ni un testigo de temperatura.**",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  prefaceCallout: {
    title: "Importante",
    body: "Este artículo describe causas posibles, no establece un diagnóstico. Si sube la temperatura, aparece una alerta o el motor echa vapor, detente en un lugar seguro y solicita asistencia. **No abras nunca el tapón de un sistema de refrigeración caliente**: el líquido a presión puede causar quemaduras graves.",
  },
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Las fuentes habituales de pérdida son el **radiador, los manguitos, la bomba de agua, la carcasa del termostato, el vaso de expansión, el tapón o el radiador de calefacción**. Una junta de culata dañada también puede causar pérdida interna sin dejar un charco. El refrigerante puede ser verde, rosa, naranja, azul, amarillo u otros colores según la fórmula, y muchos tienen olor dulzón.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Importante: seguridad",
      body: "Si el motor se sobrecalienta, hay vapor o el testigo de temperatura se enciende, **deja de conducir** en cuanto puedas detenerte con seguridad. **Nunca abras el tapón** de un sistema caliente. Circular con poco refrigerante puede destruir el motor en poco tiempo.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Dónde puede perder refrigerante el coche" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Radiador:** las grietas, la corrosión, los depósitos laterales de plástico dañados o sus conexiones pueden provocar gotas en la parte delantera del coche. A veces solo quedan residuos secos de refrigerante.",
        "**Manguitos y abrazaderas:** los tubos envejecen, se agrietan, se ablandan o pierden estanqueidad en sus uniones. Busca zonas húmedas y depósitos secos **solo con el motor frío**.",
        "**Bomba de agua:** puede perder por una junta o un retén deteriorado. Si deja de hacer circular el refrigerante correctamente, el motor puede calentarse demasiado.",
        "**Carcasa del termostato:** la junta o la propia carcasa, especialmente si es de plástico, pueden deformarse o agrietarse. La fuga suele aparecer cerca de su unión con el motor.",
        "**Vaso de expansión y tapón:** un depósito agrietado o un tapón que no mantiene la presión adecuada puede dejar escapar líquido, especialmente cuando el sistema se calienta.",
        "**Radiador de calefacción:** una fuga dentro del habitáculo puede producir olor dulce, cristales que se empañan y humedad en la zona de los pies.",
        "**Junta de culata:** el refrigerante puede entrar en los cilindros o mezclarse con otros fluidos. Puede haber humo blanco persistente por el escape, burbujas en el depósito o pérdida de nivel sin manchas visibles. Requiere diagnóstico profesional.",
      ],
    },
    { type: "heading", text: "Señales que no debes ignorar" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "El nivel del vaso de expansión disminuye repetidamente y necesitas rellenarlo a menudo.",
        "El testigo de temperatura se enciende o la aguja entra en la zona roja.",
        "Aparece vapor por la zona del motor.",
        "Hay un olor dulzón persistente en el compartimento del motor o en el habitáculo.",
        "Se forman manchas de líquido coloreado debajo del vehículo.",
        "Sale humo blanco espeso por el escape una vez caliente el motor.",
      ],
    },
    { type: "heading", text: "Qué comprobar primero" },
    {
      type: "list",
      variant: "steps",
      items: [
        "Deja que el motor se enfríe por completo antes de revisar el sistema.",
        "Observa el nivel en el vaso de expansión translúcido y compáralo con sus marcas MIN y MAX **en frío**.",
        "Busca manchas recientes bajo el coche y restos secos cerca de tubos, conexiones, radiador y bomba de agua.",
        "Distingue el refrigerante del agua de condensación del aire acondicionado: esta suele ser transparente y sin olor.",
        "Si el nivel baja con frecuencia, la temperatura sube o hay humo blanco, solicita una inspección antes de seguir circulando.",
      ],
    },
    { type: "heading", text: "Qué puede revelar el historial de mantenimiento" },
    { type: "paragraph", text: "Conviene saber cuándo se cambió el refrigerante, qué tipo se utilizó y si hubo mezclas de productos, sustituciones de manguitos, radiador, bomba de agua o termostato. Los antecedentes de sobrecalentamiento son especialmente relevantes si se sospecha de la junta de culata." },
    { type: "heading", text: "Cómo registrar las averías del sistema de refrigeración" },
    { type: "paragraph", text: "CarCare Diary permite anotar cambios de refrigerante con fecha, kilometraje y tipo de líquido, además de observaciones sobre rellenos, fugas o reparaciones. También es útil guardar los episodios de sobrecalentamiento: esa información ayuda al taller a investigar una posible avería interna." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Cuándo cambiar el refrigerante", href: "/es/blog/cuando-cambiar-liquido-refrigerante" },
        { label: "Por qué se calienta el motor", href: "/es/blog/motor-coche-se-calienta-causas" },
        { label: "Lista de mantenimiento del coche", href: "/es/blog/lista-mantenimiento-coche" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "perdida-liquido-refrigerante-coche",
  cta: {
    kind: "symptom",
    headline: "Documenta los cambios de refrigerante y las reparaciones",
    endHeadline: "Conserva el historial del sistema de refrigeración",
    image: "log",
    subtitle: "Guarda tipo de líquido, rellenos, fugas y episodios de temperatura.",
    endSubtitle: "Consulta el historial de cada vehículo en CarCare Diary.",
    imageAlt: "Pantalla de CarCare Diary para registrar un cambio de refrigerante",
  },
  seo: {
    title: "Pérdida de refrigerante del coche: causas | CarCare Diary",
    description: "¿Pierde refrigerante tu coche? Conoce las posibles fugas, las señales de sobrecalentamiento y qué revisar de forma segura.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/why-is-my-car-leaking-coolant" },
      { hreflang: "fr", path: "/fr/blog/fuite-liquide-refroidissement-voiture" },
      { hreflang: "de", path: "/de/blog/kuehlmittelverlust-auto-ursachen" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/why-is-my-car-leaking-coolant" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whyIsMyCarLeakingCoolantEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
