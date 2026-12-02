import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/cuando-hacer-alineacion-ruedas";

const faqs = [
  {
    question: "¿Cada cuánto se recomienda hacer una alineación de ruedas?",
    answer: "No hay un intervalo universal comparable al cambio de aceite. Se comprueba sobre todo cuando el coche tira hacia un lado, el volante está descentrado o el desgaste es desigual. Algunos fabricantes y talleres recomiendan una revisión anual o al instalar neumáticos. Después de trabajos importantes en dirección o suspensión también suele ser conveniente.",
  },
  {
    question: "¿Qué es exactamente la alineación de ruedas?",
    answer: "Es el ajuste de los ángulos con los que las ruedas contactan con la carretera. Los principales son la **caída** (inclinación hacia dentro o fuera vista de frente), la **convergencia/divergencia** (hacia dónde apuntan las ruedas vistas desde arriba) y el **avance** (ángulo del eje de dirección visto de lado). Estos parámetros influyen en el desgaste, la estabilidad y la trayectoria recta. El taller utiliza valores específicos del modelo.",
  },
  {
    question: "¿Una mala alineación desgasta los neumáticos?",
    answer: "Sí. Incluso un desajuste pequeño puede hacer que la rueda se arrastre ligeramente en vez de rodar de forma limpia. Una convergencia incorrecta provoca desgaste en forma de plumas y un exceso de caída desgasta los bordes interior o exterior. Corregirlo a tiempo puede resultar mucho más económico que sustituir prematuramente un juego de neumáticos.",
  },
  {
    question: "¿Alineación y equilibrado son lo mismo?",
    answer: "No. La alineación corrige los **ángulos de las ruedas** respecto al vehículo. El equilibrado distribuye adecuadamente la masa del conjunto llanta-neumático y evita vibraciones que suelen notarse a ciertas velocidades. Son operaciones diferentes, aunque ambas influyen en la conducción y el desgaste. El equilibrado se realiza habitualmente al montar o cambiar de posición las ruedas.",
  },
  {
    question: "¿Necesito revisar la alineación después de un bache o bordillo?",
    answer: "Un impacto intenso, como pasar rápido por un bache profundo o golpear con fuerza un bordillo, puede desajustar componentes de suspensión. No todo golpe exige una revisión inmediata. Si después el coche se desvía, el volante queda torcido o aparece desgaste irregular, conviene comprobarla.",
  },
  {
    question: "¿Cómo registro una alineación en CarCare Diary?",
    answer: "Guarda la fecha y el kilometraje, el motivo de la comprobación, si el taller hizo alguna corrección y cualquier observación sobre neumáticos o suspensión. Tener las revisiones ordenadas facilita detectar patrones y recordar cuándo se hizo el último ajuste.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Alineación de ruedas",
  hero: {
    category: "Mantenimiento",
    readTime: "4 min de lectura",
    title: "¿Cuándo hay que hacer una alineación de ruedas?",
    lede: "La alineación suele revisarse cuando aparecen síntomas de desajuste, después de trabajar en la suspensión o la dirección, tras un golpe fuerte contra un bache o bordillo, o al montar neumáticos nuevos. Algunos conductores también la comprueban una vez al año como medida preventiva. Una alineación incorrecta puede acelerar el desgaste de los neumáticos y alterar el comportamiento del coche. Detectarla pronto evita gastos innecesarios.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Revisa la alineación si el coche **tira hacia un lado**, el volante queda descentrado o los neumáticos se desgastan de forma irregular. También conviene comprobarla tras un golpe importante contra un bache o bordillo, después de reparar elementos de suspensión o dirección y al instalar neumáticos nuevos. La revisión **anual** es una medida preventiva opcional.",
  },
  blocks: [
    { type: "primaryCta" },
    { type: "heading", text: "Cuándo conviene comprobar la alineación" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Cuando aparecen síntomas",
          items: [
            "Es el motivo más importante. Si el vehículo se desvía, el volante queda torcido o el dibujo de las ruedas se desgasta de manera desigual, comprueba la alineación independientemente del kilometraje recorrido.",
          ],
          variant: "bullet",
        },
        {
          title: "Después de un golpe fuerte en un bache o bordillo",
          items: [
            "Un impacto importante puede alterar los ajustes de la suspensión. No hace falta revisar la alineación tras cada pequeña irregularidad de la carretera, pero sí es recomendable si el golpe ha sido fuerte y especialmente si aparecen síntomas después.",
          ],
          variant: "bullet",
        },
        {
          title: "Después de reparar la suspensión, dirección o componentes de rueda",
          items: [
            "La sustitución de amortiguadores, brazos de suspensión, rótulas o terminales de dirección, cremallera y determinados componentes relacionados con las ruedas puede modificar los ángulos. La comprobación suele formar parte de esos trabajos.",
          ],
          variant: "bullet",
        },
        {
          title: "Al instalar neumáticos nuevos",
          items: [
            "Es un buen momento para comprobar la geometría, ya que cualquier desajuste existente comenzará a desgastar de forma irregular los neumáticos recién montados.",
          ],
          variant: "bullet",
        },
        {
          title: "Una vez al año, como precaución opcional",
          items: [
            "Algunos talleres aconsejan comprobarla anualmente aunque no haya síntomas, porque pequeños impactos y el uso habitual pueden modificar la geometría con el tiempo. No es una necesidad universal para todos los vehículos.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Señales de una alineación incorrecta" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "El coche se desvía hacia un lado en una recta",
          items: [
            "En una carretera recta y nivelada el coche debería mantener la trayectoria con correcciones mínimas. Una tendencia marcada hacia la izquierda o la derecha puede indicar desalineación o diferencias de presión entre neumáticos. **Comprueba primero las presiones**.",
          ],
          variant: "bullet",
        },
        {
          title: "Volante descentrado al circular recto",
          items: [
            "Si para mantener la trayectoria recta el volante debe permanecer claramente girado hacia un lado, es posible que los ajustes de alineación estén fuera de especificación.",
          ],
          variant: "bullet",
        },
        {
          title: "Desgaste irregular de la banda de rodadura",
          items: [
            "Una geometría incorrecta hace que el neumático roce el asfalto con un ángulo inadecuado. Puede provocar desgaste en forma de plumas por problemas de convergencia o desgaste en el borde interior o exterior por exceso de caída.",
          ],
          variant: "bullet",
        },
        {
          title: "Dirección imprecisa o sensación de que el coche va flotando",
          items: [
            "Si necesitas corregir continuamente la trayectoria o el vehículo parece inestable al tomar curvas, la causa puede estar en la alineación o en otros elementos de suspensión que también deben revisarse.",
          ],
          variant: "bullet",
        },
        {
          title: "Vibraciones en volante o ruedas",
          items: [
            "La alineación puede contribuir a ciertas vibraciones, aunque la causa más habitual es un **desequilibrio de las ruedas**. Si la vibración sigue después de equilibrarlas, conviene revisar también geometría y suspensión.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Qué ocurre si se ignora una mala alineación" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Desgaste más rápido y desigual de los neumáticos, que quizá deban sustituirse antes de tiempo.",
        "Posible aumento del consumo por mayor resistencia a la rodadura.",
        "Necesidad de corregir constantemente el volante, con más fatiga al conducir.",
        "Posible desgaste adicional de elementos de suspensión si se circula mucho tiempo fuera de especificación.",
      ],
    },
    { type: "heading", text: "Cómo registrar una alineación de ruedas" },
    { type: "paragraph", text: "En CarCare Diary puedes guardar tanto las comprobaciones como los ajustes realizados, con fecha y kilometraje. Resulta útil anotar:" },
    {
      type: "list",
      variant: "check",
      items: [
        "Fecha de la revisión o alineación.",
        "Kilometraje en ese momento.",
        "Si se hicieron ajustes o si los valores ya estaban dentro de tolerancias.",
        "Motivo de la revisión: síntomas, reparación de suspensión o neumáticos nuevos.",
        "Observaciones sobre el patrón de desgaste detectado.",
      ],
    },
    { type: "paragraph", text: "De este modo podrás comparar futuras revisiones y reconocer si un desgaste irregular es recurrente." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Control de mantenimiento", href: "/es/app-mantenimiento-coche" },
        { label: "Rotación de neumáticos", href: "/blog/when-to-rotate-tires" },
        { label: "Presión de neumáticos", href: "/es/blog/cuando-revisar-presion-neumaticos" },
        { label: "Cambio de pastillas de freno", href: "/es/blog/cuando-cambiar-pastillas-freno" },
        { label: "Mantenimiento por kilometraje", href: "/es/blog/mantenimiento-coche-por-kilometros" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "cuando-hacer-alineacion-ruedas",
  cta: {
    kind: "interval",
    headline: "Registra las alineaciones y revisiones de ruedas",
    endHeadline: "Conserva el historial de alineación de tu coche",
    image: "log",
    subtitle: "Guarda kilometraje, resultados y observaciones de cada comprobación.",
    endSubtitle: "Registra cada comprobación con fecha y kilometraje en CarCare Diary.",
    imageAlt: "Pantalla de CarCare Diary para registrar una alineación de ruedas",
  },
  seo: {
    title: "Cuándo hacer una alineación de ruedas: señales | CarCare Diary",
    description: "Descubre cuándo revisar la alineación de ruedas, qué síntomas indican desajuste y cómo evitar el desgaste irregular de los neumáticos.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-get-wheel-alignment" },
      { hreflang: "fr", path: "/fr/blog/quand-faire-geometrie-roues" },
      { hreflang: "de", path: "/de/blog/wann-achsvermessung-spureinstellung" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-get-wheel-alignment" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whenToGetWheelAlignmentEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
