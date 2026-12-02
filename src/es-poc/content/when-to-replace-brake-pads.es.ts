import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/cuando-cambiar-pastillas-freno";

const faqs = [
  {
    question: "¿Cuánto duran las pastillas de freno?",
    answer: "La duración es muy variable. A menudo se cita un rango de 40.000-80.000 km (25.000-50.000 millas), pero depende del estilo de conducción, el terreno, el material y el peso del vehículo. Las frenadas bruscas, las cargas elevadas y las carreteras de montaña aceleran el desgaste. Revisarlas regularmente es más fiable que usar un intervalo fijo.",
  },
  {
    question: "¿Qué síntomas indican que hay que cambiar las pastillas?",
    answer: "Chirridos agudos al frenar, raspado de metal contra metal, vibraciones en el pedal, mayor distancia de frenado o un testigo de advertencia. Cualquiera de estos síntomas merece una revisión rápida; si el frenado ha empeorado, evita seguir conduciendo hasta comprobar el sistema.",
  },
  {
    question: "¿Se desgastan antes las pastillas delanteras?",
    answer: "Sí, en la mayoría de los vehículos. Al frenar, el peso se transfiere hacia delante y los frenos delanteros realizan más trabajo. Por eso suelen sustituirse más a menudo.",
  },
  {
    question: "¿Puedo comprobar yo mismo el grosor de las pastillas?",
    answer: "En algunos coches se ve parte de la pastilla a través de los radios de la llanta. Si las ranuras de desgaste han desaparecido o queda muy poco material, necesita inspección. Para medirlo con precisión, un profesional utiliza un calibre. Muchos fabricantes recomiendan cambiarlas cuando el material llega a unos 2-3 mm.",
  },
  {
    question: "¿Hay que cambiar las pastillas de ambos lados a la vez?",
    answer: "Sí. Se sustituyen por parejas del mismo eje, ambas delanteras o ambas traseras. Cambiar solo un lado puede desequilibrar la frenada y hacer que el vehículo se desvíe.",
  },
  {
    question: "¿Cómo saber cuándo cambié por última vez las pastillas?",
    answer: "Registra la fecha, el kilometraje, el eje intervenido, la marca de las pastillas y cualquier nota útil. CarCare Diary permite guardar estos datos y configurar un recordatorio por tiempo o distancia para la siguiente revisión.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Cambiar las pastillas de freno",
  hero: {
    category: "Mantenimiento",
    readTime: "5 min de lectura",
    title: "¿Cuándo cambiar las pastillas de freno?",
    lede: "La duración de las pastillas de freno varía más que la de casi cualquier otro componente de mantenimiento: pueden durar menos de 30.000 km en un vehículo pesado que circula por ciudad o superar ampliamente los 70.000 km en un coche que recorre autopistas con poca carga. Influyen la forma de conducir, el material de las pastillas, el peso y el terreno. Una inspección visual es más fiable que el kilometraje por sí solo, pero conocer las señales de desgaste ayuda a actuar antes de poner en riesgo la seguridad.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Las pastillas suelen durar aproximadamente **40.000-80.000 km (25.000-50.000 millas)**, aunque el rango puede variar muchísimo. Las delanteras normalmente se desgastan antes. Revísalas cada vez que se roten las ruedas o al menos una vez al año; no te fíes únicamente de los kilómetros.",
    footnote: "Estas cifras son orientativas. Consulta el manual y las indicaciones del fabricante.",
  },
  blocks: [
    { type: "primaryCta" },
    { type: "heading", text: "Vida útil habitual de las pastillas de freno" },
    { type: "paragraph", text: "Es uno de los intervalos más difíciles de predecir. Las mismas pastillas, en el mismo coche, pueden durar mucho más o menos según las condiciones de uso." },
    { type: "subheading", text: "Autopista y frenadas suaves" },
    { type: "paragraph", text: "**Estimación:** cerca del extremo superior del rango." },
    { type: "paragraph", text: "Las frenadas progresivas generan menos desgaste. Quienes apenas frenan bruscamente pueden conseguir una mayor duración." },
    { type: "subheading", text: "Ciudad y paradas frecuentes" },
    { type: "paragraph", text: "**Estimación:** cerca del extremo inferior del rango." },
    { type: "paragraph", text: "El tráfico de arranque y parada exige frenar continuamente. En uso urbano intenso, el desgaste suele acelerarse." },
    { type: "subheading", text: "Montaña o carreteras con pendientes" },
    { type: "paragraph", text: "**Estimación:** bastante menos que la media." },
    { type: "paragraph", text: "El freno motor ayuda, pero las bajadas pronunciadas exigen un uso sostenido de los frenos. Conviene revisar las pastillas con mayor frecuencia." },
    { type: "subheading", text: "Remolque o cargas pesadas" },
    { type: "paragraph", text: "**Estimación:** menor que la media." },
    { type: "paragraph", text: "Cuanto mayor es la masa del vehículo, más energía deben disipar los frenos. Remolcar habitualmente acelera el desgaste de pastillas y discos." },
    { type: "paragraph", text: "Por eso muchos fabricantes aconsejan revisar los frenos cuando se revisan o rotan los neumáticos, o cada dos cambios de aceite, en lugar de establecer una cifra rígida de kilometraje." },
    { type: "heading", text: "Señales de que las pastillas necesitan sustitución" },
    { type: "subheading", text: "Chirridos agudos al frenar" },
    { type: "paragraph", text: "Muchas pastillas incorporan un avisador metálico que emite un sonido agudo cuando queda poco material de fricción. Es una advertencia diseñada para que no la ignores." },
    { type: "subheading", text: "Raspado o ruido de metal contra metal" },
    { type: "paragraph", text: "Si el desgaste supera la fase del chirrido, el soporte metálico de la pastilla puede rozar directamente el disco. Esto lo daña rápidamente y requiere atención inmediata." },
    { type: "subheading", text: "Vibración o pulsaciones en el pedal" },
    { type: "paragraph", text: "Puede indicar desgaste irregular de las pastillas o problemas en el disco relacionados con el calor. Aunque quede material, el sistema necesita inspección." },
    { type: "subheading", text: "Mayor distancia de frenado" },
    { type: "paragraph", text: "Si el coche tarda perceptiblemente más en detenerse que antes, podría haber desgaste u otro fallo en los frenos. **Es un problema de seguridad: solicita una revisión cuanto antes.**" },
    { type: "subheading", text: "Testigo de frenos encendido" },
    { type: "paragraph", text: "Algunos vehículos llevan sensores de desgaste que activan un aviso en el cuadro. Consulta el manual para identificar qué significa el testigo en tu modelo." },
    { type: "heading", text: "Consecuencias de ignorar las pastillas desgastadas" },
    { type: "paragraph", text: "El mantenimiento de los frenos es fundamental para la seguridad. Aplazarlo cuando aparecen señales de desgaste puede provocar:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Daños en los discos:** el contacto de metal contra metal raya la superficie y puede obligar a cambiar discos y pastillas.",
        "**Daños en las pinzas:** el roce continuado puede deteriorarlas y encarecer la reparación.",
        "**Menor eficacia de frenado:** más distancia para detenerse en una emergencia.",
        "**Pérdida de eficacia por temperatura:** las pastillas deterioradas frenan peor cuando se calientan.",
        "**Frenada desigual:** si un lado está más desgastado, el coche puede desviarse al frenar.",
      ],
    },
    { type: "paragraph", text: "Las pastillas suelen costar bastante menos que los discos y las pinzas. Prestar atención al primer aviso permite evitar daños mayores." },
    { type: "heading", text: "Frenos delanteros y traseros: diferencias de desgaste" },
    { type: "paragraph", text: "En la mayoría de los vehículos, el eje delantero soporta una mayor parte del esfuerzo de frenado porque el peso se desplaza hacia delante al desacelerar. Por eso:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Las pastillas delanteras pueden desgastarse alrededor de un 30-50 % más rápido que las traseras.",
        "Es habitual cambiar las delanteras con mayor frecuencia.",
        "Las traseras pueden durar notablemente más en algunos coches.",
        "**Sustituye las pastillas por parejas del mismo eje:** izquierda y derecha a la vez.",
      ],
    },
    { type: "heading", text: "Cómo registrar los cambios de pastillas de freno" },
    { type: "paragraph", text: "Guarda un registro por cada trabajo de frenos, indicando el eje y el kilometraje. Así tendrás una referencia para futuras revisiones y datos útiles para cualquier taller." },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Fecha y kilometraje de cada sustitución.",
        "Eje intervenido: delantero, trasero o ambos.",
        "Marca o tipo de pastilla, si lo conoces.",
        "Observaciones sobre el estado de los discos.",
      ],
    },
    { type: "paragraph", text: "CarCare Diary permite registrar cambios de pastillas en una categoría específica de frenos, con fecha, kilometraje y notas. Puedes crear un recordatorio por kilometraje para la próxima inspección." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "App de mantenimiento del coche", href: "/es/app-mantenimiento-coche" },
        { label: "App de historial de revisiones", href: "/es/app-historial-mantenimiento-coche" },
        { label: "¿Cuándo cambiar el aceite del motor?", href: "/es/blog/cuando-cambiar-aceite-motor" },
        { label: "Cuándo rotar los neumáticos", href: "/blog/when-to-rotate-tires" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "cuando-cambiar-pastillas-freno",
  cta: {
    kind: "replacement",
    headline: "Registra cada cambio de pastillas de freno",
    endHeadline: "El historial de tus frenos, siempre organizado",
    image: "log",
    subtitle: "Guarda la pieza, la fecha, el kilometraje y las notas de cada sustitución para consultar el historial desde el móvil.",
    endSubtitle: "Registra el mantenimiento, controla el kilometraje y consulta el historial de tu coche desde el móvil.",
    imageAlt: "Pantalla de CarCare Diary para registrar un mantenimiento",
  },
  seo: {
    title: "Cuándo cambiar las pastillas de freno: señales y kilómetros | CarCare Diary",
    description: "Aprende cuándo revisar y cambiar las pastillas de freno, qué ruidos y síntomas indican desgaste y cómo registrar los mantenimientos de frenos.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-brake-pads" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-plaquettes-frein" },
      { hreflang: "de", path: "/de/blog/wann-bremsbelaege-wechseln" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-brake-pads" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whenToReplaceBrakePadsEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
