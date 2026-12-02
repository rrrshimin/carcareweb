import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/cuando-cambiar-liquido-frenos";

const faqs = [
  {
    question: "¿Cada cuánto tiempo se debe cambiar el líquido de frenos?",
    answer: "Muchos fabricantes recomiendan hacerlo cada dos años, sin importar el kilometraje. Otros establecen intervalos más largos o cortos. Depende del coche y del líquido especificado (DOT 3, DOT 4, DOT 5.1 o DOT 5). Consulta siempre el manual: es un fluido esencial para la seguridad y prevalece el calendario del fabricante.",
  },
  {
    question: "¿Por qué hay que cambiar el líquido de frenos?",
    answer: "La mayoría de los líquidos DOT 3, DOT 4 y DOT 5.1 absorben humedad del aire. Con más agua, su punto de ebullición disminuye. Si el líquido se sobrecalienta durante una frenada exigente, puede formarse vapor y producir una caída importante de eficacia, con un pedal blando. Un líquido en buen estado mantiene un punto de ebullición más alto y un tacto más constante.",
  },
  {
    question: "¿Qué señales indican que el líquido necesita atención?",
    answer: "Un pedal blando o esponjoso, especialmente tras frenar intensamente; un testigo de frenos encendido; líquido muy oscuro; o un cambio apreciable en la firmeza del pedal. Si el pedal se hunde hasta el fondo o el coche frena de manera insegura, **no sigas conduciendo y solicita una revisión inmediata**.",
  },
  {
    question: "¿Puedo comprobar el líquido de frenos por mi cuenta?",
    answer: "Puedes observar su nivel y color en el depósito, normalmente un recipiente translúcido en el vano motor. El líquido nuevo suele ser transparente o ligeramente amarillo; un color marrón muy oscuro indica que necesita revisión. Para medir correctamente la humedad se requiere un equipo de prueba. La inspección visual no ofrece un resultado preciso.",
  },
  {
    question: "¿Es seguro circular con líquido de frenos viejo?",
    answer: "El líquido degradado supone un riesgo. En conducción suave quizá no notes cambios, pero en bajadas de montaña, frenadas de emergencia o remolcando puede alcanzar una temperatura que forme vapor y reduzca la capacidad de frenado. Es un sistema crítico para la seguridad, por lo que no conviene retrasar mucho su mantenimiento.",
  },
  {
    question: "¿Cómo llevo un registro de los cambios?",
    answer: "Apunta la fecha, el tipo de líquido y cualquier observación. Como suele ser una revisión basada en tiempo, un recordatorio para dos años después del último cambio puede ser especialmente útil. CarCare Diary permite guardar el mantenimiento y configurar el próximo aviso por fecha.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Cuándo cambiar el líquido de frenos",
  hero: {
    category: "Mantenimiento",
    readTime: "5 min de lectura",
    title: "¿Cuándo cambiar el líquido de frenos?",
    lede: "En los programas de mantenimiento de muchos fabricantes, el líquido de frenos se cambia **por tiempo y no por kilometraje**. Esto se debe a que absorbe humedad del aire incluso si apenas utilizas el coche. Cuanta más humedad contiene, menor es su punto de ebullición, lo que puede comprometer la frenada en condiciones exigentes. En muchos vehículos se recomienda cambiarlo **cada dos años**, pero debes seguir el intervalo indicado en el manual del tuyo.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  shortAnswer: {
    label: "Respuesta rápida",
    body: "En muchos coches se cambia **cada 2 años**, independientemente del kilometraje, porque el líquido absorbe humedad con el paso del tiempo aunque el vehículo permanezca aparcado. Algunos fabricantes establecen intervalos distintos. Consulta el manual para conocer el plazo exacto.",
  },
  blocks: [
    { type: "callout", tone: "danger", title: "Importante: seguridad", body: "Si el pedal se hunde hasta el fondo o el coche frena de manera insegura, **no sigas conduciendo**. Detente en un lugar seguro y solicita una revisión profesional." },
    { type: "primaryCta" },
    { type: "heading", text: "Por qué se cambia por tiempo y no por kilómetros" },
    { type: "paragraph", text: "La mayoría de los líquidos de frenos, como **DOT 3, DOT 4 y DOT 5.1**, son *higroscópicos*: absorben humedad del aire a través de la micropermeabilidad de manguitos y juntas. Ocurre tanto si conduces todos los días como si el coche pasa meses parado. A medida que aumenta la cantidad de agua, disminuye el punto de ebullición del líquido." },
    { type: "paragraph", text: "Durante frenadas suaves puede que no se note nada. Pero en descensos prolongados, al remolcar o después de varias frenadas intensas, el líquido puede calentarse demasiado y formar vapor. El vapor se comprime, mientras que el líquido prácticamente no; el resultado puede ser un pedal esponjoso que se hunde más de lo normal y una pérdida de eficacia de frenado. **Es un riesgo para la seguridad.**" },
    { type: "heading", text: "Intervalos habituales de sustitución del líquido de frenos" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Recomendaciones comunes de los fabricantes",
          badge: "Cada 2 años",
          variant: "bullet",
          items: [
            "Se aplica independientemente de los kilómetros recorridos y es habitual entre muchos fabricantes europeos y japoneses. Algunos fabricantes no han especificado tradicionalmente un intervalo fijo: comprueba el manual del tuyo. El calendario del fabricante prevalece.",
          ],
        },
        {
          title: "Conducción deportiva o temperaturas elevadas",
          badge: "Cada año o incluso con mayor frecuencia",
          variant: "bullet",
          items: [
            "Los días de circuito, descensos de montaña, remolques habituales o vehículos de trabajo someten el líquido a un mayor esfuerzo térmico. Algunos conductores deportivos lo sustituyen antes de eventos exigentes.",
          ],
        },
        {
          title: "Líquidos especiales o DOT 5 de silicona",
          badge: "Según especificaciones",
          variant: "bullet",
          items: [
            "El DOT 5 a base de silicona no es higroscópico y tiene propiedades diferentes a los líquidos a base de glicol. **No es intercambiable con DOT 3, DOT 4 ni DOT 5.1.** Utiliza únicamente el tipo aprobado para el sistema del vehículo y sigue las instrucciones del fabricante.",
          ],
        },
      ],
    },
    { type: "heading", text: "Señales de que quizá debas revisar el líquido antes" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Pedal blando o esponjoso",
          variant: "bullet",
          items: [
            "Especialmente después de frenadas intensas o prolongadas. Un pedal menos firme que antes puede indicar formación de vapor por exceso de humedad en el líquido.",
          ],
        },
        {
          title: "Mayor recorrido del pedal",
          variant: "bullet",
          items: [
            "Si necesitas pisar más a fondo para conseguir la misma frenada, hace falta revisar el sistema. Puede deberse al líquido, al desgaste de las pastillas o a otro problema hidráulico.",
          ],
        },
        {
          title: "Testigo de frenos o ABS encendido",
          variant: "bullet",
          items: [
            "Puede indicar un nivel bajo o una avería del sistema. Si además cambia el tacto del pedal, solicita una inspección cuanto antes.",
          ],
        },
        {
          title: "Líquido muy oscuro, marrón o negro",
          variant: "bullet",
          items: [
            "El líquido nuevo suele ser transparente o amarillento. Un color muy oscuro puede indicar contaminación o envejecimiento. El aspecto visual orienta, pero **no permite medir con precisión la humedad**.",
          ],
        },
        {
          title: "Menor confianza al frenar",
          variant: "bullet",
          items: [
            "Cualquier cambio respecto al tacto habitual, como menor respuesta, distancias de frenado más largas o sensaciones extrañas en el pedal, merece una revisión profesional.",
          ],
        },
      ],
    },
    { type: "heading", text: "Qué puede pasar si retrasas el cambio" },
    { type: "paragraph", text: "Las consecuencias afectan principalmente a la seguridad, aunque la humedad también puede dañar componentes:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Pérdida de eficacia en frenadas repetidas: el pedal puede volverse blando cuando el sistema se calienta.",
        "Menor seguridad en una frenada de emergencia.",
        "Corrosión acelerada de pinzas, cilindro maestro y otros elementos internos.",
        "Anomalías del ABS relacionadas con líquido degradado dentro del conjunto hidráulico.",
        "En situaciones extremas de alta temperatura, una pérdida casi total de capacidad de frenado.",
      ],
    },
    { type: "paragraph", text: "Sustituir el líquido de frenos suele ser un mantenimiento relativamente económico. Dado que el riesgo afecta a la seguridad, no debe tratarse como algo opcional." },
    { type: "heading", text: "Cómo registrar los cambios de líquido de frenos" },
    { type: "paragraph", text: "Como el intervalo depende sobre todo del tiempo, lo más importante es anotar la **fecha del último cambio**. Guarda también:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Fecha de sustitución o purgado completo.",
        "Tipo de líquido utilizado (DOT 3, DOT 4, DOT 5.1 u otro indicado por el fabricante).",
        "Observaciones sobre el tacto del pedal o cualquier anomalía detectada.",
      ],
    },
    { type: "paragraph", text: "Con CarCare Diary puedes registrar el trabajo en la categoría de frenos y crear un recordatorio por fecha, por ejemplo para dentro de dos años si ese es el intervalo de tu vehículo." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "App de mantenimiento del coche", href: "/es/app-mantenimiento-coche" },
        { label: "Recordatorios de mantenimiento", href: "/es/recordatorios-mantenimiento-coche" },
        { label: "Cuándo cambiar las pastillas de freno", href: "/es/blog/cuando-cambiar-pastillas-freno" },
        { label: "Cuándo cambiar el líquido refrigerante", href: "/es/blog/cuando-cambiar-liquido-refrigerante" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "cuando-cambiar-liquido-frenos",
  cta: {
    kind: "interval",
    headline: "Registra los cambios de líquido de frenos por fecha",
    endHeadline: "Toda la información de tus frenos, organizada",
    image: "log",
    subtitle: "Conserva el historial de un mantenimiento esencial para la seguridad y configura el próximo recordatorio.",
    endSubtitle: "Guarda fechas, tipos de líquido y revisiones en un mismo historial.",
    imageAlt: "Pantalla de CarCare Diary para registrar un mantenimiento de frenos",
  },
  seo: {
    title: "Cuándo cambiar el líquido de frenos: plazo y señales | CarCare Diary",
    description: "Descubre cada cuánto cambiar el líquido de frenos, por qué absorbe humedad, qué señales vigilar y cómo registrar este mantenimiento.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-change-brake-fluid" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-liquide-de-frein" },
      { hreflang: "de", path: "/de/blog/wann-bremsfluessigkeit-wechseln" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-change-brake-fluid" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whenToChangeBrakeFluidEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
