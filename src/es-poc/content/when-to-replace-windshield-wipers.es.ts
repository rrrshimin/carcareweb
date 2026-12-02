import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/cuando-cambiar-escobillas-limpiaparabrisas";

const faqs = [
  {
    question: "¿Cada cuánto se cambian las escobillas del limpiaparabrisas?",
    answer: "Una orientación habitual es cada **6-12 meses**, pero el clima y la calidad de las escobillas influyen mucho. El sol intenso, el calor, el hielo y la suciedad pueden acortar su duración, mientras que en climas suaves unas escobillas de buena calidad pueden durar más. Si dejan marcas, saltan o no limpian determinadas zonas, conviene cambiarlas independientemente del tiempo que lleven instaladas.",
  },
  {
    question: "¿Qué señales indican que están gastadas?",
    answer: "Rayas o manchas de agua, vibraciones al barrer, chirridos, grietas o roturas en el borde de goma y zonas del parabrisas que quedan sin limpiar. Todos estos síntomas reducen la visibilidad con lluvia y deberían solucionarse cuanto antes. A veces basta con limpiar el cristal y la goma; si el deterioro persiste, sustituye las escobillas.",
  },
  {
    question: "¿Tengo que cambiar las delanteras y la trasera a la vez?",
    answer: "No necesariamente. Debes revisar las tres cuando corresponda, pero puedes cambiar solo las que estén desgastadas. La trasera de muchos familiares, SUV y coches con portón suele olvidarse, aunque envejece de forma parecida. Normalmente utiliza una pieza de longitud y diseño distintos de los limpiaparabrisas delanteros.",
  },
  {
    question: "¿El tipo de escobilla influye en su duración?",
    answer: "Sí. Las convencionales con estructura metálica suelen ser económicas. Las planas o *beam* no llevan un bastidor articulado y distribuyen la presión mediante una estructura flexible curvada; pueden funcionar mejor en algunas condiciones. Las híbridas combinan una estructura con cubierta aerodinámica. La calidad de fabricación importa en cualquier tipo, y una escobilla cara no garantiza que dure más en todos los climas.",
  },
  {
    question: "¿Puedo cambiarlas yo mismo?",
    answer: "Sí. Es una de las operaciones de mantenimiento más accesibles: muchas escobillas se fijan mediante un clip a un brazo en forma de gancho y se cambian en minutos sin herramientas. Consulta el manual o un catálogo para verificar la longitud y el tipo de fijación de cada lado, porque la del conductor, la del acompañante y la trasera pueden ser diferentes.",
  },
  {
    question: "¿Cómo registro el cambio en CarCare Diary?",
    answer: "Anota la fecha, qué escobillas cambiaste y la marca o tipo que instalaste. Puedes añadir observaciones para recordar si un modelo funcionó bien o se deterioró rápido. CarCare Diary conserva el registro de mantenimiento para que sepas cuándo se sustituyeron por última vez.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Cuándo cambiar las escobillas del limpiaparabrisas",
  hero: {
    category: "Mantenimiento",
    readTime: "4 min de lectura",
    title: "¿Cuándo hay que cambiar las escobillas del limpiaparabrisas?",
    lede: "Las escobillas son un componente sencillo y relativamente económico, pero son fundamentales para mantener la visibilidad y la seguridad. Muchos conductores las sustituyen cada **6-12 meses**, aunque el sol, el hielo, la suciedad, la calidad del caucho y la frecuencia de uso pueden acortar o alargar ese plazo. Lo más fiable es observar cómo limpian el cristal, no limitarse al calendario.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Revisa el estado de las escobillas regularmente y considera cambiarlas cada **6-12 meses** como orientación general. Sustitúyelas antes si dejan rayas, saltan, chirrían, presentan grietas o ya no limpian toda la superficie. La pérdida de visibilidad con lluvia requiere atención inmediata, aunque las hayas instalado recientemente.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Importante: seguridad",
      body: "Si no puedes mantener una visibilidad suficiente para conducir, **detente en un lugar seguro y resuelve el problema antes de continuar.**",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Cuánto duran según el clima y el uso" },
    { type: "paragraph", text: "El caucho se degrada por la radiación ultravioleta, las variaciones de temperatura, el ozono y el contacto repetido con el parabrisas. La velocidad de desgaste depende de dónde se utiliza el coche y de la frecuencia con que se accionan las escobillas." },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Climas calurosos y soleados",
          items: [
            "El sol y el calor aceleran el envejecimiento del caucho. Si el coche permanece a menudo al sol, el borde de limpieza puede endurecerse y agrietarse antes que en zonas templadas. Por eso puede ser necesario revisar y sustituir las escobillas con más frecuencia.",
          ],
          variant: "bullet",
        },
        {
          title: "Climas fríos con nieve y hielo",
          items: [
            "Despegar escobillas congeladas, usarlas sobre hielo o someterlas a temperaturas muy bajas puede dañar su borde. En ciertas condiciones, utilizar escobillas específicas de invierno protege las convencionales y puede mejorar su comportamiento.",
          ],
          variant: "bullet",
        },
        {
          title: "Climas suaves con uso moderado",
          items: [
            "Con lluvias moderadas y temperaturas templadas, las escobillas de buena calidad pueden acercarse a los doce meses o superarlos antes de mostrar un deterioro significativo. Aun así, su funcionamiento real debe decidir el momento del cambio.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Señales de que toca sustituirlas" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Rayas y manchas de agua",
          items: [
            "La escobilla aparta el agua, pero deja líneas o una película que dificulta la visión. Suele deberse a un borde endurecido o contaminado.",
          ],
          variant: "bullet",
        },
        {
          title: "Saltos o vibraciones",
          items: [
            "En vez de deslizarse suavemente, la goma se mueve a tirones. Puede deberse a deformación, suciedad o a una tensión inadecuada del brazo.",
          ],
          variant: "bullet",
        },
        {
          title: "Chirridos o ruidos",
          items: [
            "Un borde seco o endurecido, un cristal sucio o el contacto irregular pueden producir sonidos durante el funcionamiento.",
          ],
          variant: "bullet",
        },
        {
          title: "Daños visibles en la goma",
          items: [
            "Busca cortes, grietas, desgarros o partes de la goma desprendidas del soporte. Estos defectos empeoran la limpieza.",
          ],
          variant: "bullet",
        },
        {
          title: "Zonas sin limpiar",
          items: [
            "Si la escobilla deja siempre una franja del parabrisas sin contacto, puede haber deformación o pérdida de presión sobre el cristal.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Por qué son importantes para la seguridad" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Ver peor hacia delante con lluvia reduce el tiempo para reaccionar y puede aumentar la distancia necesaria para frenar de forma segura.",
        "Las rayas y manchas empeoran mucho los deslumbramientos nocturnos cuando reflejan los faros de otros vehículos.",
        "Una tormenta intensa con escobillas gastadas puede dejarte sin visibilidad cuando más la necesitas.",
        "Cambiarlas cuesta relativamente poco en comparación con el impacto que tienen sobre la seguridad.",
      ],
    },
    {
      type: "paragraph",
      text: "Si no puedes mantener una visibilidad suficiente para conducir, detente en un lugar seguro y resuelve el problema antes de continuar.",
    },
    { type: "heading", text: "Cómo registrar el cambio de escobillas" },
    { type: "paragraph", text: "CarCare Diary permite guardar las sustituciones con fecha y notas. Así puedes comprobar cuándo instalaste el último juego y planificar una revisión futura. Anota:" },
    {
      type: "list",
      variant: "check",
      items: [
        "Fecha de sustitución.",
        "Si cambiaste las delanteras, la trasera o todas.",
        "Tipo, marca y referencia, especialmente si quieres volver a comprar el mismo modelo.",
        "Condiciones estacionales o motivo del cambio, como rayas, ruido o caucho deteriorado.",
      ],
    },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Seguimiento del mantenimiento", href: "/es/app-mantenimiento-coche" },
        { label: "Cuándo cambiar la batería", href: "/es/blog/cuando-cambiar-bateria-coche" },
        { label: "Cuándo revisar la presión de los neumáticos", href: "/es/blog/cuando-revisar-presion-neumaticos" },
        { label: "Plan por kilómetros", href: "/es/blog/mantenimiento-coche-por-kilometros" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "cuando-cambiar-escobillas-limpiaparabrisas",
  cta: {
    kind: "replacement",
    headline: "Registra cada cambio de escobillas",
    endHeadline: "Guarda el historial de tus limpiaparabrisas",
    image: "log",
    subtitle: "Anota fechas, marcas y el motivo de la sustitución.",
    endSubtitle: "Consulta cuándo cambiaste las escobillas delanteras o traseras en CarCare Diary.",
    imageAlt: "Pantalla de CarCare Diary para registrar un cambio de escobillas",
  },
  seo: {
    title: "Cuándo cambiar las escobillas del limpiaparabrisas | CarCare Diary",
    description: "Descubre cada cuánto cambiar las escobillas, cómo detectar desgaste y qué factores afectan a su duración para conducir con buena visibilidad.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-windshield-wipers" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-essuie-glaces-voiture" },
      { hreflang: "de", path: "/de/blog/wann-scheibenwischer-wechseln" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-windshield-wipers" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whenToReplaceWindshieldWipersEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
