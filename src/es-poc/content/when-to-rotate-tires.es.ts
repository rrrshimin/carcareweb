import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/cada-cuanto-rotar-neumaticos";

const faqs = [
  {
    question: "¿Cada cuánto tiempo o kilometraje se deben rotar los neumáticos?",
    answer: "Muchos fabricantes recomiendan cada **8.000-12.000 km (5.000-7.500 millas)**, o coincidiendo con el cambio de aceite si ese servicio se realiza dentro del intervalo. Algunos vehículos y neumáticos tienen requisitos diferentes, así que consulta el manual. La rotación puede ser especialmente importante en sistemas de tracción total para mantener un desgaste uniforme.",
  },
  {
    question: "¿Por qué es importante rotar los neumáticos?",
    answer: "Cada posición de la rueda produce un desgaste distinto. En coches de tracción delantera suelen sufrir más los neumáticos delanteros y, en los de tracción trasera, pueden hacerlo los traseros. Rotarlos regularmente reparte el desgaste, mejora el aprovechamiento del juego y ayuda a mantener un comportamiento más uniforme.",
  },
  {
    question: "¿Cuál es el patrón correcto de rotación?",
    answer: "Depende de la tracción y del tipo de neumático. Entre los patrones habituales están el cruce delantero (delanteros rectos atrás y traseros cruzados delante en algunos FWD), el cruce trasero (traseros rectos delante y delanteros cruzados atrás en algunos RWD/AWD) y el patrón en X. Los neumáticos direccionales normalmente solo pueden moverse de delante hacia atrás en el mismo lado. Respeta siempre el manual y las restricciones de montaje.",
  },
  {
    question: "¿Se nota al conducir que hace falta rotarlos?",
    answer: "A veces: vibraciones a alta velocidad, diferencias de dibujo o una ligera desviación hacia un lado pueden indicar desgaste irregular. Sin embargo, el equilibrado o la alineación también pueden ser responsables y muchos neumáticos necesitan rotación antes de mostrar síntomas. Es preferible respetar el intervalo recomendado.",
  },
  {
    question: "¿Hace falta ir a un taller para rotar los neumáticos?",
    answer: "Puede hacerse en un taller mecánico, de neumáticos o concesionario. Algunos servicios de aceite la incluyen. También puede hacerse en casa con herramientas adecuadas y un sistema seguro de elevación y apoyo, siempre respetando el patrón correcto y las especificaciones de apriete.",
  },
  {
    question: "¿Cómo llevo el control de las rotaciones?",
    answer: "Registra cada rotación con fecha y kilometraje. Así sabrás cuándo corresponde la siguiente y conservarás su historial. En CarCare Diary puedes guardar cada intervención y añadir un recordatorio basado en kilómetros.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Rotación de neumáticos",
  hero: {
    category: "Mantenimiento",
    readTime: "5 min de lectura",
    title: "¿Cuándo hay que rotar los neumáticos?",
    lede: "La rotación de neumáticos consiste en cambiarlos de posición para repartir el desgaste. En un coche de tracción delantera, por ejemplo, los neumáticos delanteros soportan gran parte del esfuerzo de dirección y frenado y suelen gastarse antes. Rotarlos ayuda a que los cuatro se desgasten de forma más uniforme. Muchos fabricantes indican intervalos de **8.000 a 12.000 km** (5.000 a 7.500 millas), aunque la frecuencia y el patrón correctos dependen del vehículo, su tracción y el tipo de neumático.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Por lo general, conviene rotar los neumáticos cada **8.000-12.000 km (5.000-7.500 millas)**, a veces coincidiendo con un cambio de aceite. Los vehículos de tracción total pueden necesitar rotaciones más frecuentes para mantener un desgaste parejo. Consulta el manual y las indicaciones del fabricante de los neumáticos: no todos los vehículos permiten el mismo patrón de rotación.",
  },
  blocks: [
    { type: "primaryCta" },
    { type: "heading", text: "Por qué es importante rotar los neumáticos" },
    { type: "paragraph", text: "Los neumáticos no se desgastan por igual si permanecen siempre en la misma posición. Influyen la distribución del peso, el eje motriz, la dirección y el frenado. Al intercambiar sus posiciones, cada uno soporta esfuerzos distintos, lo que ayuda a repartir el desgaste entre los cuatro." },
    { type: "paragraph", text: "El beneficio práctico es aprovechar mejor el juego completo. Además, una gran diferencia de profundidad de dibujo puede alterar el comportamiento del vehículo, especialmente al frenar o conducir sobre firme mojado." },
    { type: "heading", text: "Cómo influye el tipo de tracción" },
    {
      type: "table",
      headers: ["Tipo de tracción", "Tendencia de desgaste", "Por qué ocurre"],
      rows: [
        ["**Delantera (FWD)**", "Se gastan antes los delanteros", "Los neumáticos delanteros transmiten la fuerza del motor, giran para dirigir el coche y soportan gran parte del frenado."],
        ["**Trasera (RWD)**", "Se pueden gastar antes los traseros", "Los neumáticos traseros transmiten la potencia al asfalto. Una conducción con aceleraciones fuertes acelera su desgaste."],
        ["**Total o 4x4 (AWD/4WD)**", "Puede variar entre las cuatro ruedas", "La potencia se distribuye entre ejes. Incluso pequeñas diferencias de dibujo pueden exigir más a determinados sistemas de tracción total, por lo que se suele recomendar controlar y rotar los neumáticos con regularidad."],
      ],
    },
    { type: "heading", text: "Señales de que quizá necesiten rotación antes de tiempo" },
    { type: "paragraph", text: "Es mejor seguir un intervalo que esperar a que aparezcan síntomas. Aun así, estas señales sugieren que puede haber desgaste desigual:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Diferencias visibles de profundidad de dibujo:** si unas ruedas están claramente más gastadas que otras, revisa presión y alineación además de plantear la rotación.",
        "**Vibraciones a velocidad de carretera:** el desgaste irregular puede producirlas, aunque también puede tratarse de un problema de equilibrado.",
        "**El coche se desvía hacia un lado:** si tira a la izquierda o la derecha sin mover el volante, conviene inspeccionar los neumáticos y la geometría.",
        "**Ruido de rodadura en una o varias ruedas:** un zumbido que cambia con la velocidad puede indicar desgaste irregular o escalonado.",
        "**Desgaste en dientes de sierra, escalonado o a manchas:** puede señalar intervalos demasiado largos, amortiguadores deficientes o alineación incorrecta. Hay que investigar la causa, no limitarse a rotar.",
      ],
    },
    { type: "heading", text: "Qué ocurre si no los rotas" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Los neumáticos más exigidos se gastan mucho antes, lo que puede obligarte a sustituir solo un par.",
        "Disminuye la vida útil del juego completo.",
        "El comportamiento del coche puede volverse menos uniforme al aumentar las diferencias de desgaste.",
        "En algunos sistemas AWD, una diferencia considerable de dibujo entre ejes puede afectar a la transmisión.",
        "Los neumáticos más gastados ofrecen menos margen de seguridad sobre mojado.",
      ],
    },
    { type: "heading", text: "Comprueba la presión en cada rotación" },
    { type: "paragraph", text: "La rotación es un buen momento para revisar y ajustar la presión. Una presión demasiado baja puede desgastar más ambos hombros; una excesiva puede acelerar el desgaste central." },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Mide la presión **en frío**, antes de circular o tras un recorrido muy corto.",
        "Usa los valores del manual o de la pegatina del marco de la puerta, **no** la presión máxima grabada en el lateral del neumático.",
        "Revisa también la rueda de repuesto, si el coche tiene una.",
      ],
    },
    { type: "heading", text: "Cómo registrar cada rotación" },
    { type: "paragraph", text: "Anota la fecha y el kilometraje. El kilometraje permite saber cuándo corresponde la siguiente rotación sin hacer cálculos de memoria. Con CarCare Diary puedes registrar la rotación dentro del mantenimiento de neumáticos y configurar un recordatorio por kilometraje para la siguiente intervención." },
    {
      type: "list",
      variant: "check",
      items: [
        "Fecha de la rotación.",
        "Kilometraje del vehículo en ese momento.",
        "Patrón de intercambio utilizado, si lo conoces.",
        "Notas sobre profundidad de dibujo, presión o diferencias de desgaste.",
      ],
    },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Cuándo cambiar el aceite del motor", href: "/es/blog/cuando-cambiar-aceite-motor" },
        { label: "Cuándo cambiar las pastillas de freno", href: "/es/blog/cuando-cambiar-pastillas-freno" },
        { label: "Aplicación de mantenimiento del coche", href: "/es/app-mantenimiento-coche" },
        { label: "Recordatorios de mantenimiento", href: "/es/recordatorios-mantenimiento-coche" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "cada-cuanto-rotar-neumaticos",
  cta: {
    kind: "interval",
    headline: "Registra cada rotación de neumáticos",
    endHeadline: "Todo el historial de tus neumáticos en un solo lugar",
    image: "log",
    subtitle: "Guarda el kilometraje y revisa cuándo toca la siguiente rotación.",
    endSubtitle: "Conserva fechas, kilómetros y notas de cada intervención en CarCare Diary.",
    imageAlt: "Pantalla de CarCare Diary para registrar una rotación de neumáticos",
  },
  seo: {
    title: "Cada cuánto rotar los neumáticos: kilómetros y desgaste | CarCare Diary",
    description: "Descubre cada cuántos kilómetros conviene rotar los neumáticos, cómo influye la tracción y qué señales de desgaste debes vigilar.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-rotate-tires" },
      { hreflang: "fr", path: "/fr/blog/quand-permuter-pneus-voiture" },
      { hreflang: "de", path: "/de/blog/wann-reifen-position-wechseln" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-rotate-tires" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whenToRotateTiresEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
