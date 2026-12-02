import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/cuando-cambiar-correa-distribucion-coche";

const faqs = [
  {
    question: "¿Cada cuánto se cambia la correa de distribución?",
    answer: "Depende del motor. Muchos fabricantes especifican intervalos dentro de un rango orientativo de **97.000-161.000 km (unas 60.000-100.000 millas)** y además un límite de años, a menudo **5-7**. La sustitución corresponde al alcanzar primero cualquiera de los límites que indiquen las instrucciones del fabricante. **No uses estas cifras como sustituto del manual de tu modelo.**",
  },
  {
    question: "¿En qué se diferencia de una cadena de distribución?",
    answer: "La correa está fabricada con caucho reforzado y requiere cambios programados. La cadena es metálica y, en numerosos motores, está diseñada para funcionar durante mucho tiempo con lubricación adecuada, sin un intervalo de sustitución establecido. No significa que las cadenas no puedan fallar. Consulta la documentación del vehículo o su código de motor para saber qué sistema tiene.",
  },
  {
    question: "¿Qué es un motor de interferencia?",
    answer: "Es un motor en el que válvulas y pistones ocupan el mismo espacio en distintos momentos, coordinados por la distribución. Si la correa se rompe y se pierde la sincronización, pueden chocar y causar daños internos graves. En los motores sin interferencia existe suficiente separación para evitar ese choque en muchas situaciones, aunque el motor se detenga y necesite reparación.",
  },
  {
    question: "¿La correa avisa antes de romperse?",
    answer: "Muchas veces no. Puede romperse sin ningún ruido ni síntoma previo. Algunos motores desarrollan tictac, funcionamiento irregular o dificultad para arrancar, pero esas señales no siempre aparecen y pueden tener otras causas. Por eso es fundamental respetar las instrucciones de mantenimiento basadas en años y kilómetros.",
  },
  {
    question: "¿Conviene cambiar el kit de distribución completo?",
    answer: "A menudo sí. Talleres y fabricantes suelen recomendar sustituir junto a la correa los tensores, rodillos y, cuando la bomba de agua comparte acceso o accionamiento, también la bomba. Ahorras desmontajes repetidos y reduces el riesgo de que falle después otra pieza de edad similar. Confirma el contenido del kit adecuado para el motor.",
  },
  {
    question: "¿Cómo registro el cambio de correa en CarCare Diary?",
    answer: "Crea un registro con fecha, kilometraje y notas sobre las piezas sustituidas. Indica si se cambiaron bomba de agua, rodillos y tensores, y si había fugas o daños asociados. Configura recordatorios tanto por antigüedad como por kilómetros basados en el intervalo correcto para tu vehículo.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Correa de distribución",
  hero: {
    category: "Mantenimiento",
    readTime: "5 min de lectura",
    title: "¿Cuándo hay que cambiar la correa de distribución?",
    lede: "La correa de distribución sincroniza el movimiento de los pistones y las válvulas del motor. Su rotura puede provocar daños internos graves, especialmente en motores de interferencia. A diferencia de otros elementos de mantenimiento, **no conviene esperar a escuchar ruidos o notar síntomas**: en muchos motores puede romperse sin aviso. Comprueba siempre el intervalo de kilómetros y años indicado por el fabricante para tu motor concreto.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  shortAnswer: {
    label: "Respuesta rápida",
    body: "El plazo depende del motor. Muchos fabricantes citan intervalos orientativos de **97.000-161.000 km (unas 60.000-100.000 millas)** y, en numerosos modelos, límites de **5-7 años**. Son ejemplos, no una norma universal: algunos motores exigen intervalos más cortos o diferentes. Se cambia al alcanzar **primero** el límite de kilometraje o el de antigüedad que corresponda según el fabricante.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Importante",
      body: "Si desconoces cuándo se cambió la correa y el coche **podría haber superado su intervalo**, verifica el historial y consulta a un taller **antes de seguir utilizándolo como si estuviera al día**.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Correa de distribución frente a cadena de distribución" },
    { type: "paragraph", text: "Antes de buscar un intervalo de cambio, confirma qué sistema lleva tu motor. No todas las correas del vano motor son de distribución." },
    {
      type: "cardGrid",
      cols: 2,
      cards: [
        {
          title: "Correa de distribución",
          items: [
            "Está fabricada con caucho reforzado y debe sustituirse según un programa definido por edad y kilometraje. Suele hacer menos ruido que una cadena. El material envejece aunque el coche recorra pocos kilómetros.",
          ],
          variant: "bullet",
        },
        {
          title: "Cadena de distribución",
          items: [
            "Está formada por eslabones metálicos. Con una lubricación correcta, muchos fabricantes la diseñan para durar gran parte o toda la vida útil del motor y, normalmente, no establecen un intervalo fijo de sustitución. Aun así, puede desgastarse y causar problemas en ciertos motores.",
          ],
          variant: "bullet",
        },
      ],
    },
    {
      type: "callout",
      tone: "warning",
      title: "No es la correa de accesorios",
      body: "La correa de distribución sincroniza cigüeñal y árboles de levas. No la confundas con la **correa de accesorios** (poli-V o serpentina), que mueve el alternador, el aire acondicionado u otros auxiliares y tiene otro intervalo y otras señales de desgaste.",
    },
    { type: "heading", text: "Intervalos habituales: kilómetros, años y kit" },
    { type: "paragraph", text: "Kilometraje y antigüedad cuentan a la vez: se cambia al alcanzar **primero** cualquiera de los dos límites. Las cifras siguientes son ejemplos; **el programa del fabricante para tu motor concreto prevalece**." },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Por kilometraje",
          badge: "97.000-161.000 km · 60.000-100.000 millas",
          items: [
            "Algunos fabricantes indican alrededor de **97.000-161.000 km (60.000-100.000 millas)**, pero hay motores antiguos con límites inferiores y otros con límites superiores. El manual de mantenimiento del motor concreto es la referencia.",
          ],
          variant: "bullet",
        },
        {
          title: "Por antigüedad",
          badge: "5-7 años",
          items: [
            "Muchos fabricantes indican **5-7 años**, independientemente de los kilómetros, porque el caucho puede endurecerse y degradarse. Un coche que recorre poco también puede necesitar el cambio por edad.",
          ],
          variant: "bullet",
        },
        {
          title: "Kit de distribución",
          items: [
            "A menudo se recomienda cambiar tensor, rodillos y bomba de agua junto con la correa cuando el diseño lo aconseje. Estas piezas tienen vidas útiles relacionadas y pueden compartir mano de obra de desmontaje; hacer todo de una vez puede evitar duplicar el coste más adelante.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Señales que pueden indicar problemas" },
    { type: "paragraph", text: "La correa de distribución **a menudo no avisa antes de fallar**. El intervalo vencido es la señal más fiable. Aun así, investiga estos indicios:" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Tictac rítmico o golpeteo en el motor",
          items: [
            "Puede deberse a una correa envejecida o con tensión incorrecta, aunque también hay otras causas, como problemas de lubricación o del tren de válvulas.",
          ],
          variant: "bullet",
        },
        {
          title: "Dificultad para arrancar",
          items: [
            "Si la correa salta dientes, puede alterar la sincronización y provocar problemas de arranque o un ralentí muy irregular.",
          ],
          variant: "bullet",
        },
        {
          title: "Fallos de encendido",
          items: [
            "Una distribución fuera de punto puede producirlos; también pueden proceder del encendido o del sistema de combustible.",
          ],
          variant: "bullet",
        },
        {
          title: "Fuga de aceite cerca de la tapa de distribución",
          items: [
            "Los retenes del cigüeñal o del árbol de levas pueden contaminar la correa y acortar drásticamente su vida útil. Hay que revisar conjuntamente fuga y correa.",
          ],
          variant: "bullet",
        },
        {
          title: "Intervalo vencido por años o kilómetros",
          items: [
            "Es la señal más fiable para decidir el cambio incluso si el motor funciona sin síntomas. Si se ha superado el límite del fabricante, planifica la sustitución.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Qué pasa si se retrasa el cambio" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "La correa puede romperse repentinamente, sin una advertencia previa.",
        "**Motor de interferencia:** pistones y válvulas pueden chocar, doblando válvulas y dañando pistones o culata; puede producirse una avería muy costosa.",
        "**Motor sin interferencia:** normalmente se detiene y no vuelve a arrancar hasta reparar el sistema, aunque no suele haber choque interno entre pistones y válvulas.",
        "Pueden añadirse los gastos de grúa y reparación de emergencia.",
        "Si el motor se para inesperadamente en marcha, puede aumentar el riesgo de un incidente de tráfico.",
      ],
    },
    { type: "heading", text: "Cómo registrar la sustitución" },
    { type: "paragraph", text: "Como importan tanto los años como los kilómetros, guarda los dos datos:" },
    {
      type: "list",
      variant: "check",
      items: [
        "Fecha exacta del cambio para controlar la antigüedad.",
        "Kilometraje registrado durante la sustitución.",
        "Si se cambiaron también tensor, rodillos y bomba de agua.",
        "Notas sobre retenes, fugas y otros trabajos realizados al acceder a la distribución.",
      ],
    },
    { type: "paragraph", text: "CarCare Diary permite guardar estos detalles y configurar recordatorios por fecha y kilometraje, según el intervalo recomendado para el vehículo." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Seguimiento del mantenimiento", href: "/es/app-mantenimiento-coche" },
        { label: "Aplicación de historial de mantenimiento", href: "/es/app-historial-mantenimiento-coche" },
        { label: "Cuándo cambiar las bujías", href: "/es/blog/cuando-cambiar-bujias-coche" },
        { label: "Plan de mantenimiento por kilómetros", href: "/es/blog/mantenimiento-coche-por-kilometros" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "cuando-cambiar-correa-distribucion-coche",
  cta: {
    kind: "interval",
    headline: "Registra el cambio de la correa de distribución",
    endHeadline: "Ten a mano la fecha y los kilómetros del último cambio",
    image: "log",
    subtitle: "Guarda el historial y revisa los próximos intervalos recomendados.",
    endSubtitle: "Registra fecha, kilometraje y piezas sustituidas, y consulta el historial en CarCare Diary.",
    imageAlt: "Pantalla de CarCare Diary para registrar un cambio de correa de distribución",
  },
  seo: {
    title: "Cuándo cambiar la correa de distribución: años y kilómetros | CarCare Diary",
    description: "Descubre cuándo cambiar la correa de distribución, qué diferencias hay con la cadena y qué riesgos tiene retrasar su sustitución.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-timing-belt" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-courroie-distribution" },
      { hreflang: "de", path: "/de/blog/wann-zahnriemen-wechseln" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-timing-belt" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whenToReplaceTimingBeltEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
