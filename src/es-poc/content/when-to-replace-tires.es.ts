import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/cuando-cambiar-neumaticos-coche";

const faqs = [
  {
    question: "¿Cómo sé cuándo debo cambiar los neumáticos?",
    answer: "Mide la profundidad de los surcos y comprueba los testigos de desgaste. Revisa también flancos, grietas, cortes, abultamientos, edad y comportamiento sobre mojado. Un neumático puede necesitar sustitución incluso con dibujo suficiente si presenta daños estructurales. Si tienes dudas, pide una inspección profesional.",
  },
  {
    question: "¿Cuántos kilómetros duran los neumáticos?",
    answer: "No hay una cifra fiable para todos. Influyen el compuesto, el vehículo, los caminos, la presión, la alineación y la conducción. Dos neumáticos del mismo modelo pueden recorrer distancias muy distintas. Conviene controlar el desgaste, la presión y la antigüedad en lugar de decidir el cambio solo por kilometraje.",
  },
  {
    question: "¿Cuál es la profundidad mínima segura del dibujo?",
    answer: "En España y numerosos países europeos, **1,6 mm** es el mínimo legal general para neumáticos de turismo, **no un umbral universal**. El límite de uso y las normas para neumáticos de invierno pueden variar según el país. Para conducir con lluvia, muchos recomiendan cambiar alrededor de **3 mm** por motivos de seguridad, sin esperar al límite legal. Comprueba la normativa de tu ubicación.",
  },
  {
    question: "¿Cuál es el límite de edad de un neumático?",
    answer: "Muchos fabricantes y organismos de seguridad aconsejan no usar neumáticos de más de aproximadamente **diez años** desde su fabricación, independientemente del dibujo, y revisarlos de forma regular a partir de cinco años. **Diez años no es una vida útil garantizada:** el desgaste, un daño o unas malas condiciones de conservación pueden exigir el cambio antes. El fabricante puede recomendar otro límite.",
  },
  {
    question: "¿Debo cambiar los cuatro neumáticos a la vez?",
    answer: "Depende del desgaste, las recomendaciones del vehículo y del tipo de tracción. En muchos coches se sustituyen por parejas en el mismo eje para equilibrar el comportamiento. En ciertos vehículos con tracción total puede ser necesario mantener profundidades muy similares en las cuatro ruedas para proteger la transmisión. Consulta el manual y la recomendación de un especialista.",
  },
  {
    question: "¿Cómo registro los cambios en CarCare Diary?",
    answer: "Anota fecha, kilometraje, marca, modelo, dimensiones y posición de las ruedas. Registra también rotaciones, equilibrados, comprobaciones de presión, alineaciones y observaciones sobre el desgaste. Esto permite reconstruir el historial de los neumáticos y detectar patrones con el tiempo.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Cuándo cambiar los neumáticos",
  hero: {
    category: "Mantenimiento",
    readTime: "5 min de lectura",
    title: "¿Cuándo hay que cambiar los neumáticos?",
    lede: "Debes sustituir los neumáticos cuando la profundidad del dibujo sea insuficiente, aparezcan daños visibles, la antigüedad sea motivo de preocupación o empeoren claramente el agarre y la estabilidad. No hay un kilometraje fijo: la vida útil depende del compuesto, el estilo de conducción, la alineación, la presión, el estado de las carreteras y el clima. Los neumáticos son un componente de seguridad: su estado afecta a la frenada, las curvas y la resistencia al aquaplaning.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Cámbialos cuando lleguen a los **testigos de desgaste**, presenten abultamientos, cortes graves o daños estructurales, o cuando su estado y antigüedad lo aconsejen. **1,6 mm** es el mínimo general de profundidad del dibujo para neumáticos de turismo en numerosos países, incluida España, pero hay reglas distintas según país, temporada y tipo de neumático. Para mejorar la frenada sobre mojado, muchos especialistas recomiendan anticipar el cambio alrededor de **3 mm** en lugar de esperar al límite legal.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Importante: seguridad",
      body: "Un **abultamiento visible en el flanco** puede indicar daño estructural y riesgo de reventón. **No sigas circulando** con ese neumático: solicita asistencia o una revisión en un lugar seguro.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Cuatro motivos habituales para cambiarlos" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "El dibujo llega a los testigos de desgaste",
          items: [
            "Los testigos son pequeños relieves situados en los surcos y marcan un umbral mínimo de profundidad. Si la banda de rodadura está al nivel de los testigos, el neumático debe sustituirse. **1,6 mm** es el mínimo general en España y en muchos mercados para neumáticos de turismo, **no un valor universal**: los neumáticos de invierno y otros países pueden exigir más. No esperes al mínimo si conduces a menudo con lluvia: la evacuación de agua se reduce antes, y muchos especialistas recomiendan cambiar alrededor de **3 mm**.",
          ],
          variant: "bullet",
        },
        {
          title: "Se ven abultamientos, grietas o cortes",
          items: [
            "Un bulto en el flanco puede significar una rotura interna de la estructura y exige sustitución inmediata. Las grietas por antigüedad, ozono o exposición solar indican envejecimiento del caucho. Los cortes profundos y las perforaciones necesitan valoración profesional. Un pinchazo en la banda puede repararse en algunos casos; los daños en el flanco no suelen ser reparables.",
          ],
          variant: "bullet",
        },
        {
          title: "La edad empieza a ser un problema",
          items: [
            "Muchos fabricantes y organismos de seguridad recomiendan sustituir los neumáticos alrededor de **10 años desde su fabricación**, aunque todavía tengan dibujo, y revisarlos al menos anualmente desde aproximadamente los cinco años. **Eso no garantiza que un neumático sea seguro hasta los diez años:** el desgaste o un daño pueden exigir el cambio antes. La fecha de fabricación está en el código DOT del flanco. Sigue las recomendaciones de la marca y la normativa local.",
          ],
          variant: "bullet",
        },
        {
          title: "Hay desgaste irregular",
          items: [
            "El desgaste mayor en el borde interior, exterior, centro o en forma de dientes puede estar relacionado con presión incorrecta, alineación o suspensión. Antes de instalar neumáticos nuevos, conviene detectar y corregir el problema original para evitar repetir el desgaste.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Señales de que pueden necesitar sustitución antes" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Testigos al mismo nivel que la banda",
          items: [
            "Se ha alcanzado el umbral de desgaste indicado; revisa la profundidad y sustituye el neumático.",
          ],
          variant: "bullet",
        },
        {
          title: "Bulto o ampolla en el flanco",
          items: [
            "Posible fallo de la estructura interna. **No circules** con ese neumático.",
          ],
          variant: "bullet",
        },
        {
          title: "Grietas visibles",
          items: [
            "Las superficiales pueden ser menos graves, pero las profundas o extensas requieren sustitución o valoración urgente.",
          ],
          variant: "bullet",
        },
        {
          title: "Vibración persistente a velocidad",
          items: [
            "Si no desaparece al equilibrar, puede existir daño interno, deformación por inmovilización prolongada o desgaste irregular.",
          ],
          variant: "bullet",
        },
        {
          title: "Menos agarre con lluvia",
          items: [
            "Un dibujo gastado evacua peor el agua y empeora la frenada y el comportamiento en curvas.",
          ],
          variant: "bullet",
        },
        {
          title: "Perforación o daño por obstáculos",
          items: [
            "Un especialista puede valorar si un pinchazo pequeño y situado en la banda admite reparación; el daño en el flanco suele exigir cambiar el neumático.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Riesgos de retrasar el cambio" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Menor adherencia sobre mojado, mayor distancia de frenado y riesgo de aquaplaning.",
        "Mayor riesgo de reventón, especialmente con velocidad elevada o altas temperaturas.",
        "Peor comportamiento en curvas y menor estabilidad.",
        "Posibles multas, problemas en la inspección técnica o consecuencias para la cobertura del seguro si no se cumple la normativa aplicable.",
      ],
    },
    { type: "heading", text: "Cómo registrar los cambios de neumáticos" },
    { type: "paragraph", text: "CarCare Diary permite guardar cambios, rotaciones, comprobaciones de presión y observaciones de alineación en el historial del vehículo. Anota:" },
    {
      type: "list",
      variant: "check",
      items: [
        "Fecha de montaje.",
        "Kilometraje al instalarlos.",
        "Marca, modelo y medida.",
        "Fecha de fabricación DOT si quieres seguir su antigüedad.",
        "Fechas de rotación y revisión de presión.",
        "Equilibrados y alineaciones realizados.",
      ],
    },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Seguimiento del mantenimiento", href: "/es/app-mantenimiento-coche" },
        { label: "Cuándo rotar los neumáticos", href: "/blog/when-to-rotate-tires" },
        { label: "Cuándo revisar la presión", href: "/es/blog/cuando-revisar-presion-neumaticos" },
        { label: "Alineación de ruedas", href: "/es/blog/cuando-hacer-alineacion-ruedas" },
        { label: "Plan de mantenimiento por kilómetros", href: "/es/blog/mantenimiento-coche-por-kilometros" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "cuando-cambiar-neumaticos-coche",
  cta: {
    kind: "replacement",
    headline: "Registra los cambios de neumáticos",
    endHeadline: "Consulta todo el historial de tus neumáticos",
    image: "log",
    subtitle: "Guarda montajes, rotaciones, presiones y alineaciones.",
    endSubtitle: "Registra cada cambio con fecha y kilometraje en CarCare Diary.",
    imageAlt: "Pantalla de CarCare Diary para registrar un cambio de neumáticos",
  },
  seo: {
    title: "Cuándo cambiar los neumáticos: dibujo, edad y daños | CarCare Diary",
    description: "Aprende a reconocer cuándo sustituir neumáticos por desgaste, antigüedad o daños y cómo llevar un registro de sus cambios.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-tires" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-pneus-voiture" },
      { hreflang: "de", path: "/de/blog/wann-autoreifen-wechseln" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-tires" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whenToReplaceTiresEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
