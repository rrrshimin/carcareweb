import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/volante-vibra-causas";

const faqs = [
  {
    question: "¿Es peligroso que el volante vibre?",
    answer: "Depende de la intensidad y el origen. Una vibración leve causada por ruedas desequilibradas puede no ser una emergencia inmediata, pero conviene corregirla. Si ocurre al frenar, después de un golpe o por un rodamiento deteriorado, el problema es relevante para la seguridad. Un rodamiento gravemente dañado puede fallar de forma peligrosa.",
  },
  {
    question: "¿La presión baja de los neumáticos puede hacer vibrar el volante?",
    answer: "No suele causar la vibración rítmica típica de un desequilibrio. Sin embargo, una presión muy baja empeora el agarre y la estabilidad, favorece el desgaste irregular y puede cambiar la sensación en la dirección. Comprobarla es siempre una buena primera medida.",
  },
  {
    question: "¿Equilibrar las ruedas puede eliminar la vibración?",
    answer: "Si ocurre sobre todo a alta velocidad y no durante la frenada, el desequilibrio es una causa frecuente. El taller añade pequeños contrapesos para compensar la distribución de masa. Si continúa, debe revisar también el estado de los neumáticos, rodamientos, suspensión y alineación.",
  },
  {
    question: "¿Cuál es la diferencia entre equilibrado y alineación?",
    answer: "El **equilibrado** compensa la distribución de peso de rueda y neumático para reducir vibraciones al girar. La **alineación** ajusta los ángulos de las ruedas y afecta a la trayectoria recta, el desgaste y el comportamiento del coche. Son servicios distintos y a veces ambos son necesarios.",
  },
  {
    question: "¿Los discos de freno gastados pueden hacer vibrar el volante?",
    answer: "Sí. Las variaciones de espesor o depósitos irregulares pueden causar pulsaciones durante la frenada. A menudo se notan en el pedal y también pueden transmitirse al volante. Un mecánico debe revisar discos y pastillas antes de decidir entre reparación y sustitución.",
  },
  {
    question: "¿Cómo registro las revisiones de ruedas y frenos?",
    answer: "Guarda en CarCare Diary las rotaciones, equilibrados, alineaciones y cambios de pastillas o discos con fecha, kilometraje y observaciones. Ese historial facilita investigar una vibración que aparece después de una intervención.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Vibración del volante",
  hero: {
    category: "Diagnóstico de problemas",
    readTime: "5 min de lectura",
    title: "¿Por qué vibra el volante de mi coche?",
    lede: "Una vibración del volante suele indicar algún problema que merece atención. La mejor pista es **cuándo aparece: a velocidad de autopista, al frenar, después de un bache o constantemente**. Algunas causas se resuelven con un equilibrado de ruedas, pero otras afectan a frenos, rodamientos o dirección y pueden ser peligrosas.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  prefaceCallout: {
    title: "Importante",
    body: "Este texto enumera causas posibles, no identifica tu avería. Si la vibración afecta a frenos o dirección, aparece repentinamente o comienza tras un golpe, detente de forma segura y solicita una revisión antes de continuar.",
  },
  shortAnswer: {
    label: "Respuesta rápida",
    body: "**A velocidad de carretera:** desequilibrio de ruedas, neumático dañado o rodamiento desgastado. **Al frenar:** discos con variaciones de superficie o espesor, o pinza que no libera bien. **Después de un bache o bordillo:** alineación alterada, llanta doblada o daño interno del neumático.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Cuándo dejar de conducir",
      body: "El volante comienza a temblar de forma intensa o repentina, especialmente después de un impacto. El coche frena peor, se desvía mucho o tiene una dirección claramente inestable. La vibración viene acompañada de un fuerte zumbido o ruido de rozamiento metálico. Ves una llanta deformada, un bulto o daños en el neumático.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Causas habituales según la situación" },
    { type: "subheading", text: "El volante vibra a velocidad de autopista (aproximadamente 70-120 km/h)" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Ruedas desequilibradas:** una pequeña diferencia de peso en una rueda genera oscilaciones que crecen con la velocidad y se transmiten al volante. Un equilibrado profesional corrige el desequilibrio.",
        "**Neumático deformado o dañado:** un plano por estacionamiento prolongado, un bulto o un daño estructural interno pueden causar vibraciones rítmicas. La cubierta debe inspeccionarse y sustituirse si está dañada.",
        "**Rodamiento desgastado o con holgura:** puede producir vibración acompañada de zumbido o ruido de rozamiento que crece con la velocidad. Es un componente de seguridad y un fallo grave puede provocar pérdida de control de la rueda.",
      ],
    },
    { type: "subheading", text: "El volante vibra al frenar" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Discos de freno con espesor desigual o depósitos en la superficie:** al frenar, la pastilla entra en contacto de manera irregular y produce pulsaciones en el pedal y a veces en el volante, más perceptibles en frenadas medias o fuertes.",
        "**Pinza de freno agarrotada:** una pinza que queda parcialmente aplicada genera una fuerza de frenado desigual y puede provocar que el vehículo se desvíe o que el volante tiemble.",
      ],
    },
    { type: "subheading", text: "Vibra después de golpear un bache o bordillo" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Alineación alterada:** un impacto fuerte puede cambiar los ángulos de las ruedas, causar desviación, vibraciones o desgaste desigual.",
        "**Llanta doblada o neumático dañado:** un golpe puede deformar la llanta o dañar el interior del neumático incluso sin marcas evidentes por fuera. Se necesita inspección.",
        "**Palier o junta homocinética dañados:** algunas averías provocan tirones al acelerar o al girar lentamente.",
      ],
    },
    { type: "subheading", text: "Vibra junto con un desgaste irregular de neumáticos" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Desgaste en ondas o dientes de sierra:** la banda de rodadura deja de ser uniforme y puede generar vibraciones al girar.",
        "**Amortiguadores o puntales desgastados:** una rueda que rebota demasiado puede producir desgaste a parches y transmitir vibraciones a la dirección.",
      ],
    },
    { type: "heading", text: "Qué comprobar primero" },
    { type: "paragraph", text: "Revisa la presión recomendada y observa neumáticos y llantas sin manipular componentes calientes. Anota la velocidad y las circunstancias de la vibración, pero **no hagas pruebas peligrosas para reproducirla**. Un taller puede comprobar equilibrado, neumáticos, alineación, frenos y suspensión según el patrón." },
    { type: "heading", text: "Qué puede revelar el historial de mantenimiento" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Cuándo se equilibraron las ruedas por última vez.",
        "Rotaciones de neumáticos y comprobaciones de alineación.",
        "Cambios de discos y pastillas de freno.",
        "Golpes, reparaciones de llantas o daños de neumáticos anteriores.",
        "Trabajos en rodamientos, amortiguadores y otros componentes de suspensión.",
      ],
    },
    { type: "heading", text: "Cómo registrar trabajos de neumáticos y frenos" },
    { type: "paragraph", text: "CarCare Diary permite registrar rotaciones, equilibrados, alineaciones, neumáticos y reparaciones de frenos con fecha, kilometraje y notas. Puedes consultar qué se cambió antes de que apareciera la vibración y compartir esa información con el taller." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Por qué vibra todo el coche", href: "/es/blog/coche-vibra-causas" },
        { label: "Alineación de ruedas", href: "/es/blog/cuando-hacer-alineacion-ruedas" },
        { label: "Cambiar discos de freno", href: "/es/blog/cuando-cambiar-discos-freno" },
        { label: "Desgaste irregular de neumáticos", href: "/es/blog/desgaste-irregular-neumaticos-causas" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "volante-vibra-causas",
  cta: {
    kind: "symptom",
    headline: "Lleva un historial de neumáticos, frenos y alineación",
    endHeadline: "Consulta cuándo revisaste las ruedas y los frenos",
    image: "log",
    subtitle: "Guarda equilibrados, alineaciones y cambios de discos con kilometraje.",
    endSubtitle: "Consulta el historial de cada vehículo en CarCare Diary.",
    imageAlt: "Pantalla de CarCare Diary para registrar el mantenimiento de ruedas y frenos",
  },
  seo: {
    title: "Por qué vibra el volante del coche | CarCare Diary",
    description: "Descubre por qué tiembla el volante a alta velocidad, al frenar o después de un bache. Causas en ruedas, discos y suspensión.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/why-is-my-steering-wheel-shaking" },
      { hreflang: "fr", path: "/fr/blog/volant-voiture-tremble-causes" },
      { hreflang: "de", path: "/de/blog/lenkrad-vibriert-ursachen" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/why-is-my-steering-wheel-shaking" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whyIsMySteeringWheelShakingEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
