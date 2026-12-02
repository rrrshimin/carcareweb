import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/cuando-cambiar-filtro-combustible";

const faqs = [
  {
    question: "¿Cada cuánto se cambia el filtro de combustible?",
    answer: "Depende del coche. Algunos fabricantes indican sustituir los filtros externos cada **32.000-48.000 km (aprox. 20.000-30.000 millas)**. Otros modelos con filtro dentro del depósito no establecen cambios periódicos y lo consideran un componente de larga duración hasta que se reemplace el conjunto de la bomba. El manual indica el procedimiento adecuado.",
  },
  {
    question: "¿Mi coche tiene un filtro de combustible accesible?",
    answer: "Muchos vehículos antiguos y algunos actuales utilizan filtros en línea, colocados bajo el capó, los bajos o cerca del cortafuegos. Suelen poder sustituirse por separado. Otros coches integran el filtro en el módulo de la bomba dentro del depósito y no se cambia como mantenimiento independiente. Consulta el manual o una guía de servicio específica del modelo.",
  },
  {
    question: "¿Qué síntomas provoca un filtro de combustible obstruido?",
    answer: "Puede causar dificultad para arrancar, sobre todo en frío; vacilaciones o tirones al acelerar; fallos de combustión o funcionamiento irregular; pérdida de potencia cuando exiges mucho al motor; o calados a baja velocidad o con poco combustible. Sin embargo, estos mismos síntomas pueden deberse a una bomba defectuosa, inyectores sucios, problemas de encendido o sensores. Conviene diagnosticar el sistema completo, no cambiar el filtro sin comprobarlo.",
  },
  {
    question: "¿Son diferentes los filtros de gasolina y diésel?",
    answer: "Sí. El gasóleo puede contener más partículas y los sistemas de inyección diésel de alta presión son sensibles a la contaminación, especialmente al agua. Por eso suelen llevar un filtro principal con separador de agua y, a veces, otro filtro adicional. Sus intervalos de mantenimiento pueden estar definidos con más precisión. Algunos vehículos muestran un aviso de agua en combustible cuando hay que vaciar el separador.",
  },
  {
    question: "¿Puedo cambiar el filtro de combustible por mi cuenta?",
    answer: "En muchos coches, sustituir un filtro externo es técnicamente posible, pero trabajar con combustible exige precauciones estrictas: **despresurizar correctamente el sistema antes de desconectar conductos, trabajar en una zona ventilada y alejada de fuentes de ignición**, y utilizar racores y herramientas adecuados. Si no conoces bien estos procedimientos, es más seguro acudir a un mecánico.",
  },
  {
    question: "¿Cómo puedo registrar los cambios del filtro de combustible?",
    answer: "Guarda fecha, kilometraje y motivos de la sustitución, tanto si fue preventiva como si respondió a síntomas. En CarCare Diary puedes registrar el mantenimiento y configurar un recordatorio por kilometraje cuando el fabricante prevea un intervalo periódico.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Cuándo cambiar el filtro de combustible",
  hero: {
    category: "Mantenimiento",
    readTime: "4 min de lectura",
    title: "¿Cuándo cambiar el filtro de combustible?",
    lede: "El mantenimiento del filtro de combustible varía mucho según el coche. Algunos vehículos tienen un filtro externo accesible, que se cambia periódicamente. Otros llevan uno integrado en el depósito, dentro del conjunto de la bomba, y no suelen requerir una sustitución programada independiente. Además, los síntomas de un filtro obstruido se parecen a los de otros fallos de alimentación y encendido, por lo que **diagnosticar la causa es tan importante como conocer el intervalo**.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Averigua si tu coche lleva un filtro de combustible externo y sustituible o uno integrado en el depósito. **No todos los vehículos modernos tienen un filtro de mantenimiento sustituible.** En algunos vehículos con filtro reemplazable, los fabricantes indican intervalos de **32.000-48.000 km (aprox. 20.000-30.000 millas)**, pero varían considerablemente. Muchos coches modernos no tienen sustitución periódica prevista. Consulta el manual.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Importante: seguridad",
      body: "Trabajar en el sistema de combustible es peligroso: el combustible puede estar a presión, es inflamable y puede fugarse si los racores no están bien. **Despresuriza el sistema según las indicaciones del fabricante antes de desconectar conductos, trabaja en una zona ventilada y mantente alejado de fuentes de ignición.** Si no conoces bien estos procedimientos, es más seguro acudir a un mecánico.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Tipos de filtros de combustible y su mantenimiento" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Filtro externo en línea, sustituible",
          items: [
            "Se instala en el conducto de combustible, a menudo bajo el capó, debajo del coche o cerca del cortafuegos. Puede cambiarse por separado. Muchos fabricantes especifican un intervalo para este tipo, habitual en vehículos antiguos y algunos modelos actuales.",
          ],
          variant: "bullet",
        },
        {
          title: "Filtro en el depósito, integrado en la bomba",
          items: [
            "Forma parte del módulo de la bomba de combustible dentro del depósito. Normalmente no se reemplaza como elemento de mantenimiento independiente: suele sustituirse si se cambia el conjunto de la bomba. Es frecuente en muchos vehículos modernos.",
          ],
          variant: "bullet",
        },
        {
          title: "Filtro principal diésel con separador de agua",
          items: [
            "Los motores diésel suelen incorporar un filtro principal con un separador de agua que puede necesitar vaciados periódicos, además de una sustitución programada del filtro. Los intervalos de los diésel suelen estar más definidos que los de gasolina. Un testigo puede indicar que el separador contiene demasiada agua.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Señales de que el filtro podría estar obstruido" },
    { type: "paragraph", text: "Estos síntomas también pueden proceder de otros problemas del sistema de combustible o encendido. Señalan que conviene investigar el circuito, **no que el filtro sea necesariamente la causa**." },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Dificultad para arrancar",
          items: [
            "Un filtro restringido puede reducir la presión disponible para los inyectores, provocando arranques lentos en frío o varios intentos. También puede deberse a una bomba de combustible deteriorada, inyectores defectuosos o fallos de encendido.",
          ],
          variant: "bullet",
        },
        {
          title: "Vacilaciones o tirones al acelerar",
          items: [
            "Cuando aumenta la demanda de combustible, un filtro obstruido puede limitar el caudal y provocar falta momentánea de respuesta, vacilaciones o tirones. Otros fallos de alimentación y encendido pueden causar exactamente lo mismo.",
          ],
          variant: "bullet",
        },
        {
          title: "Pérdida de potencia al exigir el motor",
          items: [
            "A revoluciones altas o al acelerar a fondo, la capacidad del filtro restringido puede resultar insuficiente. El motor puede dar la sensación de quedarse sin combustible durante unos instantes.",
          ],
          variant: "bullet",
        },
        {
          title: "Fallos de combustión o ralentí irregular",
          items: [
            "Una presión insuficiente puede provocar una mezcla demasiado pobre, fallos de combustión o ralentí inestable. Leer los códigos con un escáner ayuda a investigar si la alimentación de combustible es una causa probable.",
          ],
          variant: "bullet",
        },
        {
          title: "El motor se cala a baja velocidad o con poco combustible",
          items: [
            "Una restricción grave puede provocar paradas inesperadas. Circular con el depósito casi vacío también puede hacer más evidente un filtro parcialmente bloqueado. Si el coche se cala en circulación, busca un lugar seguro y solicita revisión.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Qué puede ocurrir si retrasas el cambio del filtro" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Una restricción progresiva obliga a trabajar más a la bomba de combustible y puede acelerar su desgaste o avería.",
        "Sustituir una bomba deteriorada suele costar bastante más que cambiar un filtro accesible.",
        "Una presión de combustible insuficiente puede perjudicar el funcionamiento del motor y contribuir a fallos de combustión.",
        "En vehículos diésel, el agua acumulada en un separador sin mantenimiento puede alcanzar los componentes de inyección y dañarlos.",
      ],
    },
    { type: "paragraph", text: "No todos los vehículos modernos tienen un filtro de mantenimiento sustituible. El intervalo correcto depende del sistema instalado y del programa del fabricante." },
    { type: "heading", text: "Cómo registrar los cambios del filtro de combustible" },
    { type: "paragraph", text: "Anota:" },
    {
      type: "list",
      variant: "check",
      items: [
        "Fecha de la sustitución.",
        "Kilometraje en el momento del cambio.",
        "Tipo de filtro (en línea o filtro principal diésel), marca y referencia si las conoces.",
        "Síntomas que motivaron el cambio o que desaparecieron después.",
      ],
    },
    { type: "paragraph", text: "CarCare Diary te permite guardar el cambio con fecha, kilometraje y notas. Si el fabricante establece un intervalo fijo, puedes configurar un recordatorio por kilometraje para la próxima sustitución." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "App de mantenimiento del coche", href: "/es/app-mantenimiento-coche" },
        { label: "Historial de mantenimiento", href: "/es/historial-mantenimiento-coche" },
        { label: "Cuándo cambiar el aceite del motor", href: "/es/blog/cuando-cambiar-aceite-motor" },
        { label: "Cuándo cambiar el filtro de aire del motor", href: "/blog/when-to-replace-engine-air-filter" },
        { label: "Mantenimiento del coche por kilómetros", href: "/es/blog/mantenimiento-coche-por-kilometros" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "cuando-cambiar-filtro-combustible",
  cta: {
    kind: "replacement",
    headline: "Registra los cambios del filtro de combustible",
    endHeadline: "Conserva el historial del sistema de combustible",
    image: "log",
    subtitle: "Guarda los kilómetros, la referencia y el motivo de cada sustitución.",
    endSubtitle: "Consulta los mantenimientos anteriores y programa el próximo cuando corresponda.",
    imageAlt: "Pantalla de CarCare Diary para registrar un cambio de filtro de combustible",
  },
  seo: {
    title: "Cuándo cambiar el filtro de combustible: señales y plazos | CarCare Diary",
    description: "Descubre cuándo sustituir el filtro de combustible, los síntomas de obstrucción y cómo registrar este mantenimiento en CarCare Diary.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-change-fuel-filter" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-filtre-carburant" },
      { hreflang: "de", path: "/de/blog/wann-kraftstofffilter-wechseln" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-change-fuel-filter" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whenToChangeFuelFilterEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
