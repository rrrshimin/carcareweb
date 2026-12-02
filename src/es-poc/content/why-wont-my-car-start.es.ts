import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/por-que-mi-coche-no-arranca";

const faqs = [
  {
    question: "¿Si el coche hace clic al arrancar, siempre es la batería?",
    answer: "No necesariamente. Los clics rápidos son un signo habitual de batería descargada o débil: no llega suficiente corriente al arranque. Un solo clic fuerte puede indicar un fallo del motor de arranque o, en casos raros, un motor bloqueado. Si la batería está bien cargada, revisa también conexiones, masa y motor de arranque.",
  },
  {
    question: "¿Un alternador defectuoso puede impedir que arranque el coche?",
    answer: "Sí, indirectamente. El alternador recarga la batería mientras el motor funciona. Si falla, la batería puede descargarse progresivamente hasta que no tenga energía para arrancar. Si vuelve a descargarse después de cargarla o arrancar con ayuda, conviene comprobar el alternador.",
  },
  {
    question: "¿Las bujías en mal estado pueden impedir el arranque?",
    answer: "Sí. Si están desgastadas o sucias, la chispa puede ser insuficiente. Es más común que provoquen dificultad para arrancar, especialmente en frío, o ralentí irregular, pero un deterioro grave puede impedir el arranque por completo.",
  },
  {
    question: "¿Por qué arranca el coche y se apaga inmediatamente?",
    answer: "Entre las posibles causas figuran la mariposa de admisión, el control del ralentí, una fuga de vacío, la presión de combustible o un problema de inmovilizador. Si ocurre repetidamente, una lectura de códigos con un escáner OBD puede ayudar al diagnóstico.",
  },
  {
    question: "¿La llave o el inmovilizador pueden impedir el arranque?",
    answer: "Sí. Muchos coches modernos usan un chip transpondedor en la llave. Si falla el chip, la lectura del transpondedor o, en algunos sistemas, la pila del mando, el inmovilizador puede bloquear el arranque. Una pista es que el motor gira sin encenderse y aparece un testigo de seguridad.",
  },
  {
    question: "¿Cómo llevar el historial de reparaciones por problemas de arranque?",
    answer: "Registra la fecha, el kilometraje, los síntomas, el diagnóstico y la reparación realizada. Anota también cuándo se sustituyó la batería. CarCare Diary permite guardar todo esto con notas en el historial de cada vehículo.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "¿Por qué mi coche no arranca?",
  hero: {
    category: "Diagnóstico de problemas",
    readTime: "5 min de lectura",
    title: "¿Por qué mi coche no arranca?",
    lede: "Lo que ocurre al girar la llave o pulsar el botón de arranque suele ser la pista más útil. Si no se escucha nada, puede haber un problema de batería, fusible o contacto. Si se oyen clics rápidos, la batería puede estar débil o descargada. Si el motor gira pero no llega a encenderse, conviene revisar la alimentación de combustible, el encendido y el inmovilizador. Cada síntoma apunta a una zona distinta del vehículo.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  prefaceCallout: {
    title: "Importante",
    body: "Esta guía presenta causas frecuentes, **no es un diagnóstico**. Muchos problemas de arranque exigen inspección directa y herramientas apropiadas. Si hay riesgos de seguridad o no se identifica la causa, consulta a un mecánico cualificado.",
  },
  shortAnswer: {
    label: "Respuesta rápida",
    body: "**¿Qué hace el coche al intentar arrancar?** Sin luces ni sonido: batería descargada o mala conexión. Clics rápidos: batería débil o bornes corroídos. Un solo clic fuerte: posible fallo del motor de arranque. El motor gira pero no enciende: combustible, chispa o inmovilizador. Arranca y se apaga: ralentí, presión de combustible o sistema antirrobo.",
  },
  blocks: [
    { type: "heading", text: "Causas habituales según el síntoma" },
    { type: "subheading", text: "No hay luces ni sonido" },
    { type: "subheading", text: "Batería completamente descargada", level: 4 },
    { type: "paragraph", text: "No llega energía a los sistemas del vehículo. La batería puede haberse descargado por sí sola o por un consumo eléctrico anómalo. Puedes intentar un arranque auxiliar si sabes hacerlo de forma segura; si funciona, solicita una prueba de la batería y del sistema de carga." },
    { type: "subheading", text: "Fusible principal o enlace fusible fundido", level: 4 },
    { type: "paragraph", text: "Puede cortar la alimentación de todo el vehículo. Es menos frecuente, pero puede producirse después de una avería eléctrica." },
    { type: "subheading", text: "Batería desconectada o conexión defectuosa", level: 4 },
    { type: "paragraph", text: "Un cable flojo, desconectado o con corrosión puede impedir la alimentación. Comprueba primero el estado de las conexiones de los bornes." },
    { type: "subheading", text: "Clics rápidos, pero no arranca" },
    { type: "subheading", text: "Batería descargada o debilitada", level: 4 },
    { type: "paragraph", text: "Es una de las causas más comunes. El motor de arranque recibe algo de corriente, pero no la suficiente; el solenoide produce clics repetidos. El primer paso suele ser cargar la batería o intentar un arranque auxiliar de forma segura." },
    { type: "subheading", text: "Bornes de batería corroídos", level: 4 },
    { type: "paragraph", text: "La corrosión aumenta la resistencia eléctrica y puede impedir que llegue corriente suficiente al arranque incluso cuando la batería conserva carga. Limpia y revisa las conexiones antes de volver a intentarlo." },
    { type: "subheading", text: "Un clic fuerte, pero el motor no gira" },
    { type: "subheading", text: "Fallo del motor de arranque", level: 4 },
    { type: "paragraph", text: "Un solo clic puede indicar que el solenoide se activa, pero el motor de arranque no logra girar. El propio motor de arranque podría estar averiado o bloqueado." },
    { type: "subheading", text: "Motor gripado", level: 4 },
    { type: "paragraph", text: "Es poco frecuente, pero un motor bloqueado por falta grave de aceite o daños por sobrecalentamiento no podrá girar. El clic puede ser el arranque intentando moverlo sin éxito." },
    { type: "subheading", text: "El motor gira, pero no llega a arrancar" },
    { type: "subheading", text: "Problema de suministro de combustible", level: 4 },
    { type: "paragraph", text: "Puede que no llegue combustible: depósito vacío, bomba averiada o filtro muy obstruido, cuando exista. En algunos vehículos se escucha brevemente la bomba al poner el contacto antes de accionar el arranque." },
    { type: "subheading", text: "Falta de chispa: bujías desgastadas o bobina averiada", level: 4 },
    { type: "paragraph", text: "Si la alimentación de combustible funciona, el sistema de encendido es otra posible causa. Los códigos de avería pueden ayudar a identificar el cilindro o componente afectado." },
    { type: "subheading", text: "Inmovilizador o sistema de seguridad", level: 4 },
    { type: "paragraph", text: "El inmovilizador puede impedir que el motor funcione aunque gire. Comprueba si aparece un testigo de seguridad y prueba, si es posible, la llave de repuesto correcta." },
    { type: "subheading", text: "Motor ahogado por exceso de combustible (gasolina)", level: 4 },
    { type: "paragraph", text: "Después de muchos intentos fallidos, un exceso de combustible puede mojar las bujías. Dejar reposar el motor puede ayudar; en ciertos modelos hay un procedimiento de arranque con el acelerador pisado, pero sigue el manual o consulta a un taller antes de intentarlo." },
    { type: "subheading", text: "Arranca, pero se apaga enseguida" },
    { type: "subheading", text: "Problema de mariposa o control del ralentí", level: 4 },
    { type: "paragraph", text: "Si el motor no consigue mantener las revoluciones mínimas, se cala. Puede deberse a una mariposa sucia, una válvula de ralentí averiada o una fuga de vacío." },
    { type: "subheading", text: "El inmovilizador corta la alimentación", level: 4 },
    { type: "paragraph", text: "Algunos sistemas permiten arrancar durante uno o dos segundos y luego interrumpen el combustible si la llave no está autorizada." },
    { type: "subheading", text: "Caída de presión de combustible", level: 4 },
    { type: "paragraph", text: "Una bomba deficiente o un regulador que pierde presión puede permitir un arranque inicial y provocar que el motor se apague poco después." },
    { type: "primaryCta" },
    { type: "heading", text: "Qué datos del historial de mantenimiento ayudan a identificar el problema" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Cuándo se cambió por última vez la batería: una de más de 3-5 años puede ser sospechosa.",
        "Historial de bujías: unas bujías muy desgastadas pueden dificultar el arranque.",
        "Problemas de arranque anteriores y su diagnóstico.",
        "Trabajos eléctricos recientes o desconexiones de batería.",
        "Historial de cambios de aceite: una falta grave de mantenimiento puede contribuir a problemas del motor.",
      ],
    },
    { type: "heading", text: "Cómo registrar reparaciones de batería y arranque" },
    { type: "paragraph", text: "CarCare Diary permite guardar las sustituciones de batería con fecha y notas, los cambios de bujías y los incidentes relacionados con el arranque. Saber la antigüedad de la batería suele ser muy útil para investigar un fallo posterior." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Cuándo cambiar la batería del coche", href: "/blog/when-to-replace-car-battery" },
        { label: "Cuándo cambiar las bujías", href: "/blog/when-to-replace-spark-plugs" },
        { label: "Cuándo cambiar el filtro de combustible", href: "/blog/when-to-change-fuel-filter" },
        { label: "Qué significa el testigo de motor", href: "/blog/what-does-check-engine-light-mean" },
        { label: "App de mantenimiento del coche", href: "/es/app-mantenimiento-coche" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "por-que-mi-coche-no-arranca",
  cta: {
    kind: "symptom",
    headline: "Registra las reparaciones de batería y arranque",
    endHeadline: "Conserva el historial de cada reparación",
    image: "log",
    subtitle: "Guarda reparaciones, piezas, kilometraje y notas en un solo lugar para tener el historial a mano en el taller.",
    endSubtitle: "Registra las revisiones, controla el kilometraje y consulta el historial del coche desde el móvil.",
    imageAlt: "Pantalla de CarCare Diary para añadir un registro de mantenimiento",
  },
  seo: {
    title: "Mi coche no arranca: causas según el síntoma | CarCare Diary",
    description: "¿Tu coche no arranca? Identifica posibles causas según haga clic, no se encienda nada o el motor gire sin arrancar. Revisa batería, arranque, combustible e inmovilizador.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/why-wont-my-car-start" },
      { hreflang: "fr", path: "/fr/blog/voiture-ne-demarre-pas-causes" },
      { hreflang: "de", path: "/de/blog/auto-springt-nicht-an-ursachen" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/why-wont-my-car-start" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whyWontMyCarStartEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
