import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/cuando-cambiar-bateria-coche";

const faqs = [
  {
    question: "¿Cuántos años dura una batería de coche?",
    answer: "Muchas duran aproximadamente **entre 3 y 5 años**, pero el plazo varía. El calor acelera el deterioro interno; el frío reduce la potencia disponible para el arranque y hace más probable que falle una batería débil. La demanda eléctrica elevada y los recorridos cortos sin recarga completa también pueden reducir su vida útil.",
  },
  {
    question: "¿Cuáles son las señales de que una batería está fallando?",
    answer: "Arranque lento, luces tenues, clics sin arrancar, testigo de batería encendido, corrosión en los bornes y necesidad repetida de usar pinzas. No son síntomas exclusivos de la batería: fallos del alternador, motor de arranque o cableado pueden parecerse. Conviene hacer una prueba antes de concluir que hay que cambiarla.",
  },
  {
    question: "¿Cómo puedo comprobar el estado de una batería?",
    answer: "Muchos talleres y tiendas de recambios hacen pruebas con equipos de carga o conductancia. Un multímetro da una primera orientación: una batería plenamente cargada en reposo suele marcar alrededor de **12,6 V**, mientras que una bastante descargada puede mostrar **12,0 V o menos**. Estas tensiones son indicadores aproximados en reposo, no un diagnóstico definitivo: **una prueba de carga profesional informa mejor que medir solo el voltaje en reposo**. También debe revisarse el sistema de carga.",
  },
  {
    question: "¿Es mejor cambiarla antes del invierno o del verano?",
    answer: "Comprobarla antes de una temporada exigente es prudente, especialmente si tiene más de tres años. El frío reduce la corriente disponible para arrancar, por lo que una batería débil en otoño puede fallar en una mañana invernal. El calor del verano también acelera su envejecimiento y puede dejarla debilitada para el invierno siguiente.",
  },
  {
    question: "¿Por qué aparece corrosión en los bornes?",
    answer: "El polvo blanco o blanquiazul puede aparecer por procesos químicos propios de la batería. Una ligera corrosión puede limpiarse y no significa automáticamente que haya que sustituirla. Si es intensa, persiste o reaparece rápidamente, conviene revisar el sistema de carga para descartar sobrecarga o ventilación excesiva.",
  },
  {
    question: "¿Cómo registro una batería nueva en CarCare Diary?",
    answer: "Anota fecha, kilometraje, marca, referencia y, si es posible, especificaciones. El registro facilita calcular la antigüedad y saber cuándo valorar una nueva prueba o sustitución. Puedes añadir notas sobre síntomas anteriores y resultados del taller.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Cuándo cambiar la batería del coche",
  hero: {
    category: "Mantenimiento",
    readTime: "5 min de lectura",
    title: "¿Cuándo cambiar la batería del coche?",
    lede: "Muchas baterías de coche duran aproximadamente **entre 3 y 5 años**, pero el calor, la forma de conducir y la carga eléctrica pueden reducir esa vida útil. Aunque una batería débil suele fallar al arrancar en invierno, el calor es una de las principales causas de su deterioro. Saber cuándo se instaló y reconocer las señales tempranas permite sustituirla de forma planificada, antes de quedarse sin arrancar en un aparcamiento o al borde de la carretera.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Una batería puede durar aproximadamente **3-5 años**, pero las temperaturas extremas, los trayectos cortos frecuentes y un consumo eléctrico elevado pueden acortar ese plazo. Si tiene más de tres años y aparecen síntomas, lo razonable es pedir una prueba de estado antes de decidir su sustitución.",
  },
  blocks: [
    { type: "primaryCta" },
    { type: "heading", text: "Cuánto dura normalmente una batería" },
    { type: "paragraph", text: "No todas envejecen de la misma manera. Los factores siguientes influyen en su duración:" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Clima",
          items: [
            "**El calor acelera el desgaste interno**: favorece reacciones químicas y la evaporación de líquido en determinadas baterías. El frío degrada menos rápidamente los componentes, pero reduce mucho la potencia disponible para arrancar. Por eso una batería ya debilitada puede fallar con temperaturas bajas.",
          ],
          variant: "bullet",
        },
        {
          title: "Hábitos de conducción",
          items: [
            "Los recorridos cortos frecuentes pueden no dar tiempo al alternador a recuperar toda la carga consumida al arrancar. Cuando la batería funciona durante largos periodos parcialmente descargada, envejece antes. Los trayectos más largos, en condiciones adecuadas, suelen facilitar su recarga.",
          ],
          variant: "bullet",
        },
        {
          title: "Consumo eléctrico",
          items: [
            "Los coches con muchos accesorios, calefacción de asientos, equipos de sonido añadidos o numerosos dispositivos conectados pueden exigir más al sistema eléctrico. Dejar consumidores encendidos con el motor parado también puede descargar la batería.",
          ],
          variant: "bullet",
        },
        {
          title: "Calidad y diseño de la batería",
          items: [
            "Las baterías de mayor calidad y las AGM (fibra de vidrio absorbente) pueden ofrecer más resistencia en determinados usos que las convencionales de plomo-ácido. Sin embargo, lo fundamental es instalar una batería de **tipo y especificación compatibles** con las exigencias eléctricas de tu vehículo.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Señales de que la batería puede estar fallando" },
    { type: "paragraph", text: "Estas señales pueden apuntar a una batería débil, pero no son exclusivas: fallos del alternador, del motor de arranque o del cableado pueden parecerse. Conviene probar la batería y el sistema de carga juntos." },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "El motor gira lentamente al arrancar",
          items: [
            "Si el motor de arranque mueve el motor más despacio de lo habitual o hacen falta varios intentos, puede haberse reducido la capacidad disponible de la batería.",
          ],
          variant: "bullet",
        },
        {
          title: "Faros o luces interiores más tenues",
          items: [
            "Una iluminación menos intensa de lo normal, especialmente con el motor parado, puede indicar que la batería no conserva toda su carga.",
          ],
          variant: "bullet",
        },
        {
          title: "Clics al girar la llave o pulsar el arranque",
          items: [
            "Varios clics rápidos sin que arranque el motor suelen indicar carga insuficiente para accionar el motor de arranque. Un único clic fuerte también puede señalar un problema del propio motor de arranque.",
          ],
          variant: "bullet",
        },
        {
          title: "Testigo de batería encendido",
          items: [
            "Puede señalar una avería del **sistema de carga**, por ejemplo del alternador, y no necesariamente de la batería. **Este aviso no diagnostica por sí solo un fallo de la batería.** Debe investigarse pronto.",
          ],
          variant: "bullet",
        },
        {
          title: "Corrosión en los bornes",
          items: [
            "Los depósitos blanquecinos o azulados aparecen a veces como consecuencia de las reacciones químicas. Una cantidad pequeña puede limpiarse, pero si la corrosión es intensa o vuelve rápidamente podría haber sobrecarga o problemas de ventilación.",
          ],
          variant: "bullet",
        },
        {
          title: "Necesidad de arrancar con pinzas repetidamente",
          items: [
            "Una descarga accidental aislada no significa siempre que haya que cambiarla. Si necesitas ayuda para arrancar una y otra vez sin un consumidor evidente, puede que ya no retenga suficiente carga.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Qué pasa si se retrasa la sustitución" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "El coche puede no arrancar de manera inesperada, incluso lejos de casa.",
        "Las descargas profundas repetidas pueden sobrecargar el trabajo del sistema de carga con el tiempo.",
        "Una batería puede fallar de forma relativamente repentina y dejarte inmovilizado.",
        "Puede ser necesario pagar una asistencia, un arranque auxiliar o una grúa.",
      ],
    },
    { type: "paragraph", text: "Cuando aparece un testigo de carga o fallos eléctricos repetidos, comprueba tanto la batería como el alternador y las conexiones antes de sustituir piezas sin diagnóstico." },
    { type: "heading", text: "Cómo registrar el cambio de batería" },
    { type: "paragraph", text: "CarCare Diary permite guardar la fecha y los detalles de la batería instalada para controlar su antigüedad. Anota:" },
    {
      type: "list",
      variant: "check",
      items: [
        "Fecha de sustitución.",
        "Marca, modelo y especificaciones (tamaño, capacidad y corriente de arranque en frío, CCA, si procede).",
        "Kilometraje al instalarla.",
        "Síntomas previos y resultados de las pruebas realizadas.",
      ],
    },
    { type: "paragraph", text: "Algunas baterías llevan en la etiqueta un código de fabricación. Conocer la fecha de instalación suele ser más útil para planificar la próxima comprobación." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Seguimiento del mantenimiento", href: "/es/app-mantenimiento-coche" },
        { label: "Recordatorios de mantenimiento", href: "/es/recordatorios-mantenimiento-coche" },
        { label: "Plan de mantenimiento por kilómetros", href: "/es/blog/mantenimiento-coche-por-kilometros" },
        { label: "Cuándo cambiar las escobillas", href: "/blog/when-to-replace-windshield-wipers" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "cuando-cambiar-bateria-coche",
  cta: {
    kind: "interval",
    headline: "Registra cuándo cambiaste la batería",
    endHeadline: "Mantén a mano el historial de la batería",
    image: "log",
    subtitle: "Guarda fecha, kilómetros, especificaciones y resultados de pruebas.",
    endSubtitle: "Registra cada sustitución y consulta el historial de la batería en CarCare Diary.",
    imageAlt: "Pantalla de CarCare Diary para registrar un cambio de batería",
  },
  seo: {
    title: "Cuándo cambiar la batería del coche: duración y señales | CarCare Diary",
    description: "Descubre cuánto dura una batería de coche, cómo detectar fallos, qué pruebas pedir y cómo registrar cada sustitución.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-car-battery" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-batterie-voiture" },
      { hreflang: "de", path: "/de/blog/wann-autobatterie-wechseln" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-car-battery" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whenToReplaceCarBatteryEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
