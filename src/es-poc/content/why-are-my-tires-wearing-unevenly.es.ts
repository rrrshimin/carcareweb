import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/desgaste-irregular-neumaticos-causas";

const faqs = [
  {
    question: "¿Una presión incorrecta puede causar desgaste desigual?",
    answer: "Sí. El exceso de presión puede acelerar el desgaste central y una presión baja, el de ambos hombros. Ninguna situación favorece la duración ni el comportamiento del neumático. Usa la presión recomendada en la puerta o el manual, no el máximo indicado en la goma.",
  },
  {
    question: "¿Cada cuánto debo rotar los neumáticos para evitar desgaste desigual?",
    answer: "Muchos fabricantes recomiendan rotarlos cada **8.000-12.000 km** o aproximadamente cada dos cambios de aceite, pero hay excepciones. El peso del coche y los esfuerzos de dirección y frenado hacen que cada eje se desgaste de manera distinta. La rotación periódica ayuda a repartirlo.",
  },
  {
    question: "¿La alineación de ruedas afecta al desgaste?",
    answer: "Mucho. Una caída o convergencia incorrecta hace que la rueda apoye inclinada o se arrastre ligeramente, acelerando el desgaste en determinadas zonas. Comprueba la alineación tras golpes importantes, reparaciones de suspensión o al detectar desgaste irregular.",
  },
  {
    question: "¿Unos amortiguadores desgastados pueden causar este problema?",
    answer: "Sí. Si los amortiguadores o puntales ya no mantienen la rueda firmemente apoyada, esta puede rebotar y producir un desgaste a ondas o escalonado. Si ves este patrón, especialmente en un coche con muchos kilómetros, conviene revisar la suspensión.",
  },
  {
    question: "¿Es seguro seguir conduciendo con neumáticos gastados de forma irregular?",
    answer: "Depende de la gravedad. Un desgaste leve, con suficiente dibujo, puede vigilarse mientras se corrige su causa. En cambio, una zona muy desgastada, próxima a los indicadores, o cualquier daño estructural exige sustitución. También pueden verse afectados el frenado, la estabilidad y el agarre sobre mojado.",
  },
  {
    question: "¿Cómo registro el mantenimiento de los neumáticos?",
    answer: "Anota cada rotación, comprobación de presión, alineación o sustitución con su fecha y kilometraje. Añadir una nota sobre el patrón de desgaste aporta información útil si reaparece. CarCare Diary permite guardar observaciones en cada intervención.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Desgaste irregular de neumáticos",
  hero: {
    category: "Diagnóstico de problemas",
    readTime: "5 min de lectura",
    title: "¿Por qué se desgastan los neumáticos de manera desigual?",
    lede: "Un neumático que se gasta más por el centro, los bordes o un solo lado suele estar indicando algo sobre la **presión, la alineación, la suspensión o el patrón de rotación**. La forma del desgaste ayuda a orientar la revisión, pero no sustituye el diagnóstico. Si quedan zonas muy gastadas, hay bultos o la estructura está dañada, no basta con corregir la presión: el neumático puede necesitar sustitución inmediata.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  prefaceCallout: {
    title: "Importante",
    body: "Las marcas de desgaste son pistas, no un diagnóstico definitivo. No sigas circulando con lonas visibles, bultos, daño estructural o una pérdida notable de estabilidad.",
  },
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Las causas más comunes de desgaste irregular son la **presión demasiado alta o baja, la alineación incorrecta, los amortiguadores desgastados y la falta de rotación**. El dibujo del neumático puede dar pistas: desgaste central suele apuntar a exceso de presión; desgaste de ambos hombros, a presión baja; desgaste en un solo borde, a problemas de geometría.",
  },
  blocks: [
    { type: "heading", text: "Patrones de desgaste y sus posibles causas" },
    {
      type: "table",
      headers: ["Patrón", "Posible causa", "Qué significa"],
      rows: [
        ["**Centro más gastado; bordes conservados**", "Exceso de presión", "Un neumático demasiado inflado tiende a apoyar más en la zona central, que se desgasta antes."],
        ["**Ambos hombros gastados; centro conservado**", "Presión insuficiente", "Un neumático poco inflado se deforma y apoya más sobre ambos bordes de la banda de rodadura."],
        ["**Borde interior muy gastado**", "Caída negativa o geometría fuera de tolerancia", "La parte superior de la rueda puede inclinarse hacia dentro. En algunos coches es parte del ajuste, pero también puede indicar silentblocks o rótulas desgastados o una alineación incorrecta."],
        ["**Borde exterior muy gastado**", "Caída positiva, curvas exigentes o suspensión", "Puede relacionarse con una inclinación incorrecta, conducción agresiva en curvas o desgaste de componentes de suspensión."],
        ["**Un lado de la banda de rodadura claramente más gastado**", "Convergencia/divergencia o caída incorrectas", "Si un lado entero se gasta más que el opuesto, conviene empezar por una revisión de alineación."],
        ["**Desgaste a ondas o escalonado, con zonas hundidas**", "Amortiguadores o puntales deficientes; desequilibrio", "La rueda puede perder contacto uniforme con el suelo y crear zonas alternadas altas y bajas. Puede haber vibraciones o ruido."],
        ["**Desgaste en dientes de sierra**", "Convergencia o divergencia incorrectas", "Cada taco queda liso en un lado y afilado en el otro porque el neumático se arrastra ligeramente de lado al avanzar."],
      ],
    },
    { type: "heading", text: "Cuándo dejar de conducir" },
    { type: "paragraph", text: "No continúes usando el vehículo sin inspección si:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "La profundidad del dibujo llega al indicador legal o el neumático debe sustituirse.",
        "Hay daños estructurales, bultos, grietas graves o cordones visibles.",
        "El coche se desvía con fuerza o su comportamiento ha cambiado de forma notable.",
        "Las vibraciones son intensas, especialmente a velocidad de carretera.",
      ],
    },
    {
      type: "callout",
      tone: "danger",
      title: "Importante: seguridad",
      body: "Los patrones de desgaste **sugieren causas posibles, no un diagnóstico**. Un **abultamiento en el flanco**, cordones visibles o inestabilidad grave exigen **no seguir circulando**. Los límites legales de dibujo dependen del país.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Qué comprobar primero" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Presión en frío:** compárala con la pegatina del vehículo, no con la presión máxima del lateral del neumático.",
        "**Última rotación:** si está vencida, programa una inspección y comprueba el desgaste durante el servicio.",
        "**Desviación al circular en línea recta:** observa si el coche tira hacia algún lado.",
        "**Vibraciones:** anota si aparecen a velocidades concretas.",
        "**Los cuatro neumáticos:** revisa visualmente cuál de los patrones anteriores aparece en cada uno.",
      ],
    },
    { type: "heading", text: "Qué puede revelar el historial de mantenimiento" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Fecha y kilometraje de la última rotación.",
        "Última alineación y posibles problemas detectados.",
        "Reparaciones recientes de suspensión o golpes contra baches y bordillos.",
        "Historial de revisiones de presión y periodos de presión insuficiente.",
      ],
    },
    { type: "heading", text: "Cómo registrar el mantenimiento de los neumáticos" },
    { type: "paragraph", text: "En CarCare Diary puedes anotar las rotaciones, revisiones de presión, alineaciones y sustituciones, junto con fecha, kilometraje y observaciones. Registrar el patrón de desgaste observado en cada revisión ayuda a identificar cuándo comenzó el problema." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Presión de los neumáticos", href: "/es/blog/cuando-revisar-presion-neumaticos" },
        { label: "Rotación de neumáticos", href: "/es/blog/cada-cuanto-rotar-neumaticos" },
        { label: "Alineación de ruedas", href: "/es/blog/cuando-hacer-alineacion-ruedas" },
        { label: "Cuándo cambiar los neumáticos", href: "/es/blog/cuando-cambiar-neumaticos-coche" },
        { label: "Mantenimiento por kilómetros", href: "/es/blog/mantenimiento-coche-por-kilometros" },
        { label: "Aplicación de mantenimiento del coche", href: "/es/app-mantenimiento-coche" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "desgaste-irregular-neumaticos-causas",
  cta: {
    kind: "symptom",
    headline: "Registra cada revisión de tus neumáticos",
    endHeadline: "Conserva todo el historial de ruedas y alineación",
    image: "log",
    subtitle: "Guarda rotaciones, presión, alineación y el patrón de desgaste observado.",
    endSubtitle: "Consulta el historial de neumáticos de cada vehículo en CarCare Diary.",
    imageAlt: "Pantalla de CarCare Diary para registrar el mantenimiento de neumáticos",
  },
  seo: {
    title: "Desgaste irregular de neumáticos: causas y señales | CarCare Diary",
    description: "Identifica el desgaste irregular de los neumáticos: presión incorrecta, alineación, amortiguadores y cuándo dejar de conducir.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/why-are-my-tires-wearing-unevenly" },
      { hreflang: "fr", path: "/fr/blog/usure-irreguliere-pneus-causes" },
      { hreflang: "de", path: "/de/blog/reifen-ungleichmaessig-abgefahren-ursachen" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/why-are-my-tires-wearing-unevenly" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whyAreMyTiresWearingUnevenlyEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
