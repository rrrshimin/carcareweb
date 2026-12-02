import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/coche-se-desvia-hacia-un-lado";

const faqs = [
  {
    question: "¿Es peligroso que el coche se desvíe hacia un lado?",
    answer: "Depende de la causa y de cuánto se desvía. Un pequeño tirón por presión desigual o una ligera desalineación puede no ser una emergencia, pero debe corregirse. Si el coche tira con fuerza, de repente o especialmente al frenar, puede existir un problema de frenado o dirección: detente con seguridad y solicita revisión.",
  },
  {
    question: "¿La presión de los neumáticos puede hacer que el coche tire hacia un lado?",
    answer: "Sí. Si las ruedas izquierda y derecha del mismo eje tienen presiones muy diferentes, su resistencia a la rodadura también cambia. El coche puede tender hacia la rueda con menos presión. Revisar y ajustar la presión es una de las primeras comprobaciones útiles.",
  },
  {
    question: "¿Qué es la alineación y cómo provoca que el coche se desvíe?",
    answer: "La alineación ajusta los ángulos de las ruedas respecto al vehículo y la carretera. Cuando están fuera de especificación, especialmente la convergencia, las ruedas no avanzan exactamente en la dirección prevista y puede aparecer una desviación junto con desgaste irregular. Baches, bordillos y desgaste de piezas pueden alterar esos ángulos.",
  },
  {
    question: "¿Una pinza de freno atascada puede causar el problema?",
    answer: "Sí. Una pinza que queda parcialmente frenada mantiene la pastilla presionada contra el disco incluso cuando sueltas el pedal. La resistencia adicional de una rueda puede hacer que el coche tire hacia ese lado y generar calor o un olor anormal. Requiere inspección.",
  },
  {
    question: "¿Por qué el coche se desvía solo cuando freno?",
    answer: "Puede existir una diferencia de fuerza de frenado entre las ruedas por una pinza, pastillas, discos o un problema hidráulico. También pueden influir neumáticos y suspensión. Al afectar al frenado, es más urgente revisarlo que una ligera desviación durante la marcha.",
  },
  {
    question: "¿La inclinación de la carretera puede hacer que el coche tire?",
    answer: "Sí. Una carretera con caída lateral para evacuar el agua puede provocar una tendencia leve hacia el borde. Pero si el desvío es fuerte, aparece en superficies distintas o ocurre al frenar, no debe atribuirse sin más a la carretera.",
  },
  {
    question: "¿Cómo registro las alineaciones y las revisiones de neumáticos?",
    answer: "Anota fecha, kilometraje, cambio o rotación de neumáticos, alineación, piezas sustituidas y cuándo se notó la desviación. CarCare Diary permite registrar estas intervenciones con observaciones en el historial de cada coche.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Coche que se desvía",
  hero: {
    category: "Diagnóstico de problemas",
    readTime: "5 min de lectura",
    title: "¿Por qué mi coche tira hacia un lado?",
    lede: "Si un coche se desvía de su trayectoria al soltar ligeramente el volante en una carretera segura y recta, puede haber diferencias de presión entre neumáticos, problemas de alineación, desgaste desigual o una avería de frenos o suspensión. **El momento en que ocurre importa:** si tira especialmente al frenar, la causa puede ser más peligrosa que una pequeña desviación al circular.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  prefaceCallout: {
    title: "Importante",
    body: "Estas son causas posibles, no un diagnóstico. Si el desvío es fuerte, repentino, empeora o afecta al frenado, detente cuando sea seguro y no continúes sin revisar el vehículo. No hagas pruebas peligrosas soltando el volante en tráfico.",
  },
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Las causas habituales son **presión desigual en neumáticos, alineación fuera de tolerancia, desgaste irregular, pinza de freno agarrotada o daños en un neumático o componente de suspensión**. Empieza por comprobar la presión, que es sencillo y no requiere desmontar nada. Si el coche tira bruscamente al frenar, solicita una inspección cuanto antes.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Importante: seguridad",
      body: "Un **tirón acusado durante la frenada** es un problema de seguridad. Evita seguir circulando y busca una revisión profesional. Lo mismo si el desvío es fuerte, repentino o la dirección se siente inestable.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Si el coche se desvía al circular sin frenar" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Presión distinta entre ruedas del mismo eje:** una rueda con mucha menos presión ofrece mayor resistencia a la rodadura y el coche puede desplazarse hacia ese lado. Comprueba la presión en frío siguiendo la etiqueta del fabricante.",
        "**Alineación incorrecta:** los ángulos de convergencia y caída pueden haberse alterado tras un bache, un golpe contra un bordillo o por desgaste de la suspensión. Además de tirar hacia un lado, pueden acelerar el desgaste de los neumáticos.",
        "**Desgaste desigual de neumáticos:** diferencias importantes de dibujo o estado entre ruedas pueden hacer que el coche tienda a un lado.",
        "**Neumático o rueda dañados:** una deformación, un bulto, una llanta doblada o daños internos pueden modificar el comportamiento y producir vibraciones.",
        "**Componentes de dirección o suspensión desgastados:** rótulas, silentblocks, brazos u otras piezas con holgura pueden impedir que el coche mantenga una trayectoria estable.",
        "**Inclinación transversal de la carretera:** muchas carreteras tienen pendiente lateral para evacuar el agua. Una desviación leve siempre hacia el lado de la pendiente no demuestra por sí sola una avería; compárala con otras condiciones seguras.",
      ],
    },
    { type: "heading", text: "Si el coche se desvía al frenar" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Pinza de freno atascada:** una pinza que no libera correctamente las pastillas puede ejercer más fuerza en una rueda y generar una desviación. Puede acompañarse de calor u olor a quemado.",
        "**Frenada desigual entre ruedas:** problemas de pastillas, discos, latiguillos o componentes hidráulicos pueden hacer que una rueda frene más que la otra.",
        "**Neumáticos o suspensión en mal estado:** las diferencias de agarre o las holguras pueden manifestarse más claramente durante una frenada.",
      ],
    },
    { type: "heading", text: "Qué revisar primero" },
    {
      type: "list",
      variant: "steps",
      items: [
        "Comprueba la presión de los cuatro neumáticos **en frío**.",
        "Observa si hay diferencias claras de desgaste, cortes, deformaciones o bultos.",
        "Piensa si el problema apareció después de un bache, golpe o cambio de neumáticos.",
        "Anota si se desvía al circular, al acelerar o únicamente cuando frenas. No hagas pruebas peligrosas en tráfico.",
        "Revisa cuándo se realizó la última alineación y si se sustituyeron piezas de frenos o suspensión.",
      ],
    },
    { type: "heading", text: "Qué puede aportar el historial de mantenimiento" },
    { type: "paragraph", text: "Es útil conocer las fechas y kilometrajes de la última alineación, rotación y sustitución de neumáticos, las reparaciones de frenos o suspensión y los golpes importantes que se documentaron. Una desviación que comienza justo después de una intervención puede orientar la revisión." },
    { type: "heading", text: "Cómo registrar alineaciones y mantenimiento de ruedas" },
    { type: "paragraph", text: "En CarCare Diary puedes guardar alineaciones, cambios de neumáticos, trabajos de frenos y reparaciones de suspensión con fecha, kilometraje y notas sobre el síntoma. La información ayuda a explicar al taller cuándo comenzó y qué se había hecho antes." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Cuándo hacer una alineación", href: "/es/blog/cuando-hacer-alineacion-ruedas" },
        { label: "Desgaste irregular de neumáticos", href: "/es/blog/desgaste-irregular-neumaticos-causas" },
        { label: "Presión de neumáticos", href: "/es/blog/cuando-revisar-presion-neumaticos" },
        { label: "Vibración del volante", href: "/es/blog/volante-vibra-causas" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "coche-se-desvia-hacia-un-lado",
  cta: {
    kind: "symptom",
    headline: "Registra alineaciones y revisiones de neumáticos",
    endHeadline: "Ten a mano el historial de dirección, frenos y suspensión",
    image: "log",
    subtitle: "Guarda el síntoma, el kilometraje y lo que reparó el taller.",
    endSubtitle: "Consulta el historial de cada vehículo en CarCare Diary.",
    imageAlt: "Pantalla de CarCare Diary para registrar una alineación de ruedas",
  },
  seo: {
    title: "El coche tira hacia un lado: causas | CarCare Diary",
    description: "¿Tu coche se desvía a un lado al circular o frenar? Revisa presión, alineación, neumáticos y frenos, y descubre cuándo detenerte.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/why-is-my-car-pulling-to-one-side" },
      { hreflang: "fr", path: "/fr/blog/voiture-tire-droite-gauche-causes" },
      { hreflang: "de", path: "/de/blog/auto-zieht-zur-seite-ursachen" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/why-is-my-car-pulling-to-one-side" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whyIsMyCarPullingToOneSideEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
