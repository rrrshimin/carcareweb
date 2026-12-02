import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/cuando-cambiar-discos-freno";

const faqs = [
  {
    question: "¿Cuánto duran los discos de freno?",
    answer: "No existe un kilometraje universal. La vida útil depende del estilo de conducción, el peso del coche, el terreno, el material y la calidad de las piezas. La referencia decisiva es el espesor mínimo marcado por el fabricante y el estado real del disco. Por eso se revisan durante el cambio de pastillas o cuando aparecen síntomas.",
  },
  {
    question: "¿Hay que cambiar discos y pastillas a la vez?",
    answer: "No siempre, pero sí conviene inspeccionar ambos componentes juntos. Si los discos tienen espesor suficiente y superficie adecuada, quizá puedan seguir usándose con pastillas nuevas. Si están por debajo del mínimo, agrietados o muy dañados, deben cambiarse. Un taller debe valorar el conjunto y seguir las recomendaciones del fabricante.",
  },
  {
    question: "¿Se pueden rectificar los discos en vez de sustituirlos?",
    answer: "En algunos casos, un disco con suficiente material puede mecanizarse para corregir irregularidades superficiales. Sin embargo, después del rectificado debe seguir por encima del espesor mínimo y cumplir las tolerancias del fabricante. Muchos discos modernos disponen de poco margen; en ellos puede ser preferible o necesario sustituirlos.",
  },
  {
    question: "¿Por qué se deforman o «alabean» los discos?",
    answer: "Lo que suele describirse como alabeo puede ser una variación de espesor o depósitos desiguales del material de las pastillas sobre el disco. El calor intenso, las frenadas exigentes y los problemas de pinzas también pueden contribuir. La causa concreta debe comprobarse mediante inspección y medición.",
  },
  {
    question: "¿Se desgastan igual los discos delanteros y traseros?",
    answer: "No necesariamente. En muchos coches los frenos delanteros realizan más trabajo y sus discos pueden desgastarse antes, pero depende del reparto de frenada, el sistema y el uso. No hay que asumir que ambos ejes necesitan sustitución al mismo tiempo sin medirlos.",
  },
  {
    question: "¿Cómo registro el cambio de discos de freno?",
    answer: "Anota fecha, kilometraje, eje reparado, discos instalados, si se cambiaron también las pastillas y cualquier síntoma previo. CarCare Diary te permite conservar todos los trabajos en el historial de mantenimiento para consultar qué se hizo y cuándo.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Cuándo cambiar los discos de freno",
  hero: {
    category: "Mantenimiento",
    readTime: "5 min de lectura",
    title: "¿Cuándo cambiar los discos de freno?",
    lede: "Los discos de freno se sustituyen según su **desgaste, espesor medido, estado y síntomas**, no únicamente por un kilometraje fijo. Normalmente se inspeccionan cuando se cambian las pastillas. Los frenos son un sistema esencial para la seguridad: cualquier vibración anormal al frenar, ruido de rozamiento metálico, desvío o aumento apreciable de la distancia de frenado requiere una revisión profesional sin demora.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Cambia los discos cuando estén **por debajo del espesor mínimo**, presenten surcos profundos, grietas o daños importantes, o cuando aparezcan síntomas como **vibraciones, rechinidos o desvíos al frenar**. Un profesional debe medirlos y valorar su estado durante la revisión del sistema.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Importante",
      body: "Si el coche frena mal, tira bruscamente hacia un lado o produce un fuerte ruido metálico, no lo utilices como si fuera un problema menor. **Haz revisar los frenos antes de seguir conduciendo.**",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Cuándo deben sustituirse los discos de freno" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Cuando están por debajo del espesor mínimo",
          items: [
            "Cada disco tiene un espesor mínimo especificado en la pieza o en la documentación técnica. Por debajo de ese valor no queda suficiente material para disipar el calor de forma segura y **debe sustituirse**. El taller lo comprueba con un micrómetro.",
          ],
          variant: "bullet",
        },
        {
          title: "Durante el cambio de pastillas",
          items: [
            "Cuando se sustituyen las pastillas, deben inspeccionarse y medirse también los discos. En ese momento se determina si pueden seguir utilizándose, si un rectificado es admisible o si es necesaria la sustitución.",
          ],
          variant: "bullet",
        },
        {
          title: "Cuando aparecen síntomas al frenar",
          items: [
            "Vibración, pulsaciones en el pedal, chirridos metálicos, desviación del coche o una distancia de frenado mayor exigen una revisión inmediata. No son síntomas que deban limitarse a anotar para la siguiente visita al taller.",
          ],
          variant: "bullet",
        },
        {
          title: "Cuando hay daños visibles",
          items: [
            "Los surcos profundos por contacto de metal con metal, las grietas, la corrosión intensa con picaduras en la superficie de fricción o la coloración azulada por sobrecalentamiento pueden justificar un cambio.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Señales de que los discos necesitan atención" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Vibraciones o pulsaciones en el pedal",
          items: [
            "Se notan como sacudidas rítmicas al frenar, especialmente a mayor velocidad. Pueden indicar irregularidades en la superficie o diferencias de espesor del disco, a menudo descritas como discos «alabeados». También pueden transmitirse al volante.",
          ],
          variant: "bullet",
        },
        {
          title: "Ruido de rozamiento metálico",
          items: [
            "Un rechinido intenso puede significar que las pastillas están gastadas y su soporte metálico está rozando directamente el disco. El daño avanza rápidamente y debe revisarse **de inmediato**.",
          ],
          variant: "bullet",
        },
        {
          title: "Mayor distancia de frenado",
          items: [
            "Si el coche tarda claramente más en detenerse, necesita una inspección profesional del sistema de frenos. Es un problema directo de seguridad.",
          ],
          variant: "bullet",
        },
        {
          title: "El coche tira hacia un lado al frenar",
          items: [
            "Una pinza agarrotada, un desgaste desigual de pastillas o diferencias en el estado de los discos pueden generar una fuerza de frenado distinta entre lados y hacer que el vehículo se desvíe.",
          ],
          variant: "bullet",
        },
        {
          title: "Surcos o rayas profundas visibles",
          items: [
            "El soporte metálico de una pastilla gastada puede marcar profundamente la superficie del disco. Una ligera capa superficial de óxido que desaparece tras unas frenadas suele ser normal; los surcos profundos no.",
          ],
          variant: "bullet",
        },
        {
          title: "Chirridos agudos persistentes",
          items: [
            "Algunos provienen de las pastillas o de sus avisadores de desgaste, pero los chirridos continuos o intermitentes también pueden indicar problemas de superficie o cristalización del material de fricción.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Qué ocurre si se ignoran unos discos desgastados" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "El contacto continuado entre pastilla y disco puede deteriorar rápidamente ambos componentes.",
        "La capacidad de frenado puede disminuir y aumentar el riesgo de colisión.",
        "Los discos muy desgastados pueden agrietarse por esfuerzo térmico y provocar una avería grave.",
        "Retrasar la reparación suele elevar el coste, incluso por daños adicionales en las pinzas.",
      ],
    },
    {
      type: "paragraph",
      text: "**Seguridad:** si el coche frena mal, tira bruscamente hacia un lado o produce un fuerte ruido metálico, no lo utilices como si fuera un problema menor. Haz revisar los frenos antes de seguir conduciendo.",
    },
    { type: "heading", text: "Cómo registrar la sustitución de los discos" },
    { type: "paragraph", text: "Con CarCare Diary puedes documentar los trabajos de frenos, incluyendo:" },
    {
      type: "list",
      variant: "check",
      items: [
        "Fecha de la revisión o reparación.",
        "Kilometraje del vehículo.",
        "Eje intervenido: **delantero, trasero o ambos**.",
        "Marca y especificación de las piezas instaladas.",
        "Si se sustituyeron también las pastillas.",
        "Síntomas que motivaron la inspección y observaciones del taller.",
      ],
    },
    { type: "paragraph", text: "Un historial de discos y pastillas facilita explicar el mantenimiento realizado y planificar futuras inspecciones." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Seguimiento de mantenimiento", href: "/es/app-mantenimiento-coche" },
        { label: "Cuándo cambiar las pastillas de freno", href: "/es/blog/cuando-cambiar-pastillas-freno" },
        { label: "Cuándo cambiar el líquido de frenos", href: "/es/blog/cuando-cambiar-liquido-frenos" },
        { label: "Mantenimiento por kilometraje", href: "/es/blog/mantenimiento-coche-por-kilometros" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "cuando-cambiar-discos-freno",
  cta: {
    kind: "interval",
    headline: "Registra cada cambio de discos de freno",
    endHeadline: "Lleva al día el historial de reparación de frenos",
    image: "log",
    subtitle: "Guarda fecha, kilometraje, eje intervenido y piezas sustituidas.",
    endSubtitle: "Conserva un historial claro de las reparaciones de frenos de tu coche.",
    imageAlt: "Pantalla de CarCare Diary para registrar un cambio de discos de freno",
  },
  seo: {
    title: "Cuándo cambiar los discos de freno: desgaste y señales | CarCare Diary",
    description: "Aprende cuándo sustituir los discos de freno, qué síntomas requieren revisión y cómo registrar las reparaciones de frenos de tu coche.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-brake-rotors" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-disques-frein" },
      { hreflang: "de", path: "/de/blog/wann-bremsscheiben-wechseln" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-brake-rotors" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whenToReplaceBrakeRotorsEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
