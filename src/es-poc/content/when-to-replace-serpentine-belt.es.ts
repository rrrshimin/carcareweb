import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/cuando-cambiar-correa-accesorios-coche";

const SAFETY_OVERHEAT =
  "Si se enciende la advertencia de temperatura o el motor se está sobrecalentando, **detente en un lugar seguro y apaga el motor**. **No sigas conduciendo para «llegar al taller»**. Si la dirección se vuelve inusualmente dura o se pierde la carga eléctrica, para en cuanto sea seguro y solicita asistencia.";

const faqs = [
  {
    question: "¿Cuánto dura una correa de accesorios?",
    answer: "No existe una cifra válida para todos los motores. El intervalo depende del material, el fabricante, el uso y el estado de los tensores y poleas. Las correas de EPDM modernas pueden durar más que las antiguas, pero también desgastarse sin grietas obvias. Consulta el manual y solicita una inspección cuando aparezcan ruidos, deslizamiento o daños visibles.",
  },
  {
    question: "¿Qué componentes acciona la correa de accesorios?",
    answer: "Habitualmente el alternador y el compresor del aire acondicionado. En algunos vehículos también la bomba de dirección asistida hidráulica o la de agua. La configuración varía por motor: la bomba de agua puede usar otro sistema de accionamiento y algunos coches tienen dirección eléctrica. Comprueba el esquema de tu vehículo para conocer las consecuencias concretas de una rotura.",
  },
  {
    question: "¿Qué síntomas indican que hay que cambiarla?",
    answer: "Chirridos en el compartimento del motor, grietas, nervaduras deterioradas, superficie brillante y endurecida, bordes deshilachados, problemas de carga eléctrica o, en motores donde mueve la bomba de agua, sobrecalentamiento. Los mismos síntomas pueden deberse también a poleas o tensores defectuosos, por lo que conviene revisar el conjunto.",
  },
  {
    question: "¿Puede romperse sin avisar?",
    answer: "Sí. Aunque a veces aparecen ruidos o daños antes de una rotura, no siempre hay una advertencia clara. Una correa de EPDM puede haber perdido material sin grandes grietas visibles. Inspeccionarla y seguir las recomendaciones del fabricante es más seguro que esperar a que chirríe.",
  },
  {
    question: "¿Conviene cambiar el tensor al mismo tiempo?",
    answer: "Depende de su estado y de las indicaciones del fabricante. Un tensor desgastado, poleas con holgura o rodamientos ruidosos pueden hacer que una correa nueva falle prematuramente. Muchos talleres revisan estos componentes en cada sustitución y los cambian cuando presentan desgaste; en ciertos vehículos se recomienda sustituir el conjunto.",
  },
  {
    question: "¿Cómo registro el cambio en CarCare Diary?",
    answer: "Añade el tipo de servicio, la fecha, el kilometraje, la referencia de la correa y cualquier trabajo realizado en tensores o poleas. Registra también el estado de la pieza anterior. Con esa información podrás consultar el historial y preparar la próxima inspección o sustitución según los intervalos adecuados para tu coche.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Cuándo cambiar la correa de accesorios",
  hero: {
    category: "Mantenimiento",
    readTime: "5 min de lectura",
    title: "¿Cuándo hay que cambiar la correa de accesorios?",
    lede: "La correa de accesorios, también llamada correa Poly-V o *serpentine belt*, mueve muchos de los sistemas auxiliares del motor: normalmente el alternador y el compresor del aire acondicionado y, en ciertos coches, la bomba de dirección asistida o la de agua. Si mueve la bomba de agua y se rompe, el motor puede sobrecalentarse rápidamente. Para decidir si toca cambiarla, **inspeccionar su estado** suele ser más útil que fijarse solo en el kilometraje.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Comprueba periódicamente la correa y sustitúyela cuando presente **grietas, zonas brillantes o endurecidas, bordes deshilachados, nervaduras dañadas o deslizamiento**. Sigue el intervalo específico del fabricante si existe. Revisa también tensores y poleas: pueden causar ruidos o desgaste incluso con una correa relativamente nueva.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Importante",
      body: SAFETY_OVERHEAT,
    },
    { type: "primaryCta" },
    { type: "heading", text: "Qué mueve la correa de accesorios" },
    { type: "paragraph", text: "Según el motor, suele accionar el alternador y el compresor del aire acondicionado. **La bomba de dirección asistida hidráulica y la bomba de agua solo van accionadas por esta correa en algunos vehículos.**" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Alternador",
          items: [
            "Recarga la batería y alimenta el sistema eléctrico mientras el motor funciona. Si la correa se rompe, el alternador deja de producir energía y la batería empieza a descargarse.",
          ],
          variant: "bullet",
        },
        {
          title: "Compresor del aire acondicionado",
          items: [
            "Acciona el sistema de climatización. Una correa que patina o falla puede dejar el aire acondicionado sin funcionar antes de que se manifiesten síntomas más graves.",
          ],
          variant: "bullet",
        },
        {
          title: "Bomba hidráulica de dirección asistida",
          items: [
            "En coches con dirección asistida hidráulica accionada por correa, mueve la bomba. Si la correa falla, el volante puede endurecerse de forma repentina. **No ocurre así en los sistemas de dirección asistida eléctrica.**",
          ],
          variant: "bullet",
        },
        {
          title: "Bomba de agua en algunos motores",
          items: [
            "No todos los coches accionan la bomba de agua con la correa de accesorios; algunos usan una correa de distribución u otro sistema. **Si depende de la correa de accesorios, su rotura puede detener la circulación del refrigerante y provocar un sobrecalentamiento rápido.**",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Señales de desgaste o fallo" },
    { type: "paragraph", text: "Estas seis señales pueden indicar una correa desgastada, un tensor defectuoso o una polea desalineada. Conviene revisar el conjunto, no solo la correa." },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Chirridos, silbidos o pequeños pitidos",
          items: [
            "Un ruido agudo al arrancar en frío o encender el aire acondicionado puede indicar deslizamiento, desgaste o problemas en el tensor. Puede ser intermitente.",
          ],
          variant: "bullet",
        },
        {
          title: "Grietas en las nervaduras",
          items: [
            "Las grietas transversales muestran degradación del caucho y justifican revisar o sustituir la correa sin esperar al intervalo de kilómetros.",
          ],
          variant: "bullet",
        },
        {
          title: "Superficie brillante o endurecida",
          items: [
            "El caucho puede vitrificarse y perder adherencia. Las correas modernas de EPDM pueden desgastarse sin mostrar grietas evidentes.",
          ],
          variant: "bullet",
        },
        {
          title: "Bordes deshilachados o nervaduras ausentes",
          items: [
            "Pueden indicar desalineación de una polea o un recorrido incorrecto; el agarre y la integridad de la correa se ven comprometidos.",
          ],
          variant: "bullet",
        },
        {
          title: "Testigo de batería o alternador",
          items: [
            "Si la correa patina sobre la polea del alternador, puede dejar de cargar correctamente la batería.",
          ],
          variant: "bullet",
        },
        {
          title: "Temperatura del motor demasiado alta",
          items: [
            "Si esta correa acciona la bomba de agua, un fallo puede interrumpir la refrigeración.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Qué ocurre si ignoras el desgaste" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Una rotura completa puede dejar al coche sin carga eléctrica, **dirección asistida hidráulica** y aire acondicionado.",
        "Si mueve la bomba de agua, el motor puede sobrecalentarse en cuestión de minutos y sufrir daños graves.",
        "Una correa rota puede soltarse y golpear otros componentes del compartimento del motor.",
        "La avería puede ocurrir de forma repentina y dejarte inmovilizado.",
      ],
    },
    {
      type: "callout",
      tone: "danger",
      title: "Importante",
      body: SAFETY_OVERHEAT,
    },
    { type: "heading", text: "Cómo registrar el cambio de la correa" },
    { type: "paragraph", text: "CarCare Diary permite guardar la fecha, el kilometraje y las notas del cambio. Puedes configurar el próximo control o recordatorio de acuerdo con el manual y el resultado de las inspecciones. Incluye:" },
    {
      type: "list",
      variant: "check",
      items: [
        "Fecha de sustitución.",
        "Kilometraje del vehículo.",
        "Marca o especificación de la correa, si se conoce.",
        "Si se cambiaron también tensor y poleas guía.",
        "Estado de la correa retirada: grietas, vitrificación o bordes dañados.",
      ],
    },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "App de mantenimiento del coche", href: "/es/app-mantenimiento-coche" },
        { label: "Cuándo cambiar la correa de distribución", href: "/es/blog/cuando-cambiar-correa-distribucion-coche" },
        { label: "Cuándo cambiar la batería", href: "/es/blog/cuando-cambiar-bateria-coche" },
        { label: "Cuándo cambiar el refrigerante", href: "/es/blog/cuando-cambiar-liquido-refrigerante" },
        { label: "Mantenimiento del coche por kilómetros", href: "/es/blog/mantenimiento-coche-por-kilometros" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "cuando-cambiar-correa-accesorios-coche",
  cta: {
    kind: "replacement",
    headline: "Registra cada cambio de correa de accesorios",
    endHeadline: "No pierdas de vista el mantenimiento de las correas",
    image: "log",
    subtitle: "Guarda fecha, kilometraje y piezas sustituidas.",
    endSubtitle: "Registra cada sustitución y consulta el historial de correas en CarCare Diary.",
    imageAlt: "Pantalla de CarCare Diary para registrar un cambio de correa de accesorios",
  },
  seo: {
    title: "Cuándo cambiar la correa de accesorios: síntomas y riesgos | CarCare Diary",
    description: "Aprende a detectar desgaste de la correa de accesorios, qué componentes mueve y cómo registrar su sustitución.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-serpentine-belt" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-courroie-accessoires" },
      { hreflang: "de", path: "/de/blog/wann-keilrippenriemen-wechseln" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-serpentine-belt" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whenToReplaceSerpentineBeltEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
