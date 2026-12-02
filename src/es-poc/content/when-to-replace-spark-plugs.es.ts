import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/cuando-cambiar-bujias-coche";

const faqs = [
  {
    question: "¿Cada cuánto se cambian las bujías?",
    answer: "Depende del tipo y del motor. Algunas bujías convencionales pueden cambiarse alrededor de **48.000 km (30.000 millas)**; las de platino simple, hacia **97.000 km (60.000 millas)**; y algunas de iridio o doble platino, hacia **161.000 km (100.000 millas)** o más. El manual especifica la referencia y el intervalo válidos para tu vehículo; esas indicaciones tienen prioridad.",
  },
  {
    question: "¿Cuáles son los síntomas de bujías desgastadas?",
    answer: "Arranque difícil, ralentí inestable, vibraciones, tirones al acelerar, falta de potencia, aumento de consumo o testigo del motor encendido. Pueden ser síntomas de otros problemas de encendido o alimentación, por lo que conviene comprobarlas, pero no sustituirlas sin diagnóstico cuando existan otras causas posibles.",
  },
  {
    question: "¿Las bujías desgastadas pueden causar fallos de encendido?",
    answer: "Sí. Unos electrodos erosionados, depósitos o una separación incorrecta pueden impedir que la chispa salte correctamente. Eso provoca fallos de encendido en el cilindro afectado. El sistema de diagnóstico puede registrar códigos de error que ayudan a diferenciar un problema de bujía de uno de bobina, inyector o compresión.",
  },
  {
    question: "¿Pueden dañar el catalizador?",
    answer: "Sí. Si una bujía deteriorada provoca fallos continuos, parte del combustible puede llegar sin quemarse al escape. Allí puede elevar demasiado la temperatura del catalizador y dañarlo. Atender los fallos de encendido pronto evita que una reparación sencilla derive en una mucho más costosa.",
  },
  {
    question: "¿Hay que cambiar todas las bujías a la vez?",
    answer: "Normalmente sí. Lo habitual es sustituir el juego completo, porque todas han trabajado aproximadamente el mismo tiempo y bajo condiciones similares. Así se obtiene un encendido uniforme en todos los cilindros y se evita que otras bujías envejecidas fallen poco después.",
  },
  {
    question: "¿Cómo registro el cambio de bujías?",
    answer: "Anota la fecha, el kilometraje, el tipo y la referencia, además de cualquier síntoma o detalle relevante. Como las especificaciones y el intervalo dependen del motor, guardar la referencia exacta resulta útil. CarCare Diary permite registrar estos datos como notas y configurar un recordatorio de mantenimiento según el kilometraje.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Cambio de bujías",
  hero: {
    category: "Mantenimiento",
    readTime: "5 min de lectura",
    title: "¿Cada cuánto hay que cambiar las bujías?",
    lede: "El intervalo de cambio depende sobre todo del tipo de bujía. Las convencionales pueden necesitar sustitución antes que las de platino o iridio. Una bujía desgastada puede provocar fallos de encendido, ralentí irregular, arranques difíciles y mayor consumo. **Consulta el manual del vehículo** para determinar el modelo, la separación de los electrodos y el intervalo correctos, en vez de aplicar una cifra genérica.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Los intervalos varían según el material y el motor. Como referencia orientativa: bujías de cobre o níquel alrededor de **48.000 km (unas 30.000 millas)**, platino simple unos **97.000 km (unas 60.000 millas)** y doble platino o iridio unos **161.000 km (unas 100.000 millas)**. Estos valores no sustituyen las especificaciones del fabricante.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Importante: seguridad",
      body: "Si el testigo de avería del motor **parpadea** o hay fallos de encendido intensos, reduce la carga del motor, detente de forma segura y solicita diagnóstico. Seguir conduciendo puede dañar el catalizador.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Intervalos habituales según el tipo de bujía" },
    {
      type: "table",
      headers: ["Tipo de bujía", "Referencia orientativa", "Características"],
      rows: [
        ["Cobre o aleación de níquel", "Unos **48.000 km (30.000 millas)**", "Frecuentes en coches antiguos y algunas aplicaciones de origen; sus electrodos se desgastan antes y requieren cambios más frecuentes."],
        ["Platino simple", "Unos **97.000 km (60.000 millas)**", "El platino resiste mejor la erosión; se utiliza en numerosos motores desde la década de 1990 y también en algunos actuales."],
        ["Doble platino o iridio", "Unos **161.000 km (100.000 millas)**", "Materiales resistentes a altas temperaturas; habituales en motores modernos. Algunos fabricantes indican intervalos superiores."],
      ],
      caption: "Valores orientativos convertidos a partir de millas. El tipo de bujía y el intervalo del fabricante tienen prioridad.",
    },
    { type: "paragraph", text: "Es fundamental elegir las bujías adecuadas para tu motor: **grado térmico, rosca, longitud, referencia y separación de electrodos** deben cumplir las especificaciones del fabricante. Instalar una bujía incorrecta puede generar problemas de funcionamiento o daños en el motor." },
    { type: "heading", text: "Señales de que podrían necesitar un cambio antes" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Dificultad para arrancar:** una chispa débil puede complicar el arranque en frío o exigir varios intentos. También podría deberse a batería, motor de arranque o bobinas.",
        "**Ralentí irregular o vibraciones:** los fallos intermitentes de encendido hacen que el motor funcione de forma desigual cuando el coche está parado.",
        "**Tirones al acelerar:** bajo carga, un cilindro que no enciende correctamente puede producir vacíos de potencia. La alimentación de combustible y los sensores también pueden causar estos síntomas.",
        "**Consumo de combustible más alto:** una combustión incompleta puede desperdiciar combustible; si el consumo sube de forma notable sin otra explicación, conviene investigar.",
        "**Testigo de avería del motor:** pueden registrarse códigos de fallos de encendido, como **P0300** (aleatorio) y **P0301-P0312** (cilindro concreto). Un lector de diagnóstico ayuda a localizar el problema.",
      ],
    },
    { type: "paragraph", text: "Estos signos no demuestran por sí solos que las bujías sean culpables: también pueden existir problemas de bobinas, inyectores, compresión o sensores." },
    { type: "heading", text: "Qué ocurre si se retrasa la sustitución" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "El funcionamiento puede volverse cada vez más irregular y aumentar los fallos de encendido.",
        "El combustible sin quemar puede llegar al escape y **sobrecalentar o dañar el catalizador**.",
        "Puede aumentar el consumo y las emisiones.",
        "Las bobinas pueden soportar un esfuerzo adicional si las bujías están deterioradas.",
        "En situaciones graves y prolongadas, los fallos de encendido pueden contribuir a daños internos del motor.",
      ],
    },
    {
      type: "callout",
      tone: "danger",
      title: "Importante",
      body: "Si el testigo de avería del motor parpadea o hay fallos de encendido intensos, reduce la carga del motor, detente de forma segura y solicita diagnóstico. Seguir conduciendo puede dañar el catalizador.",
    },
    { type: "heading", text: "Cómo registrar el cambio de bujías" },
    { type: "paragraph", text: "En CarCare Diary puedes registrar cada sustitución y añadir un recordatorio por kilometraje basado en las bujías instaladas. Guarda:" },
    {
      type: "list",
      variant: "check",
      items: [
        "Fecha y kilometraje de la sustitución.",
        "Tipo, marca y referencia de las bujías nuevas.",
        "Número de cilindros atendidos y bujías sustituidas.",
        "Estado de las antiguas y síntomas que motivaron la revisión.",
      ],
    },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Seguimiento del mantenimiento", href: "/es/app-mantenimiento-coche" },
        { label: "Recordatorios de mantenimiento", href: "/es/recordatorios-mantenimiento-coche" },
        { label: "Cuándo cambiar el aceite del motor", href: "/es/blog/cuando-cambiar-aceite-motor" },
        { label: "Mantenimiento por kilómetros", href: "/es/blog/mantenimiento-coche-por-kilometros" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "cuando-cambiar-bujias-coche",
  cta: {
    kind: "replacement",
    headline: "Registra cada cambio de bujías",
    endHeadline: "Lleva al día el mantenimiento de encendido",
    image: "log",
    subtitle: "Conserva fechas, kilómetros y referencias de las piezas.",
    endSubtitle: "Registra el cambio de bujías y programa el próximo intervalo en CarCare Diary.",
    imageAlt: "Pantalla de CarCare Diary para registrar un cambio de bujías",
  },
  seo: {
    title: "Cuándo cambiar las bujías: intervalos y síntomas | CarCare Diary",
    description: "Descubre cuándo cambiar las bujías según su tipo, qué síntomas produce su desgaste y cómo registrar el mantenimiento del motor.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-spark-plugs" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-bougies-allumage" },
      { hreflang: "de", path: "/de/blog/wann-zuendkerzen-wechseln" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-spark-plugs" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whenToReplaceSparkPlugsEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
