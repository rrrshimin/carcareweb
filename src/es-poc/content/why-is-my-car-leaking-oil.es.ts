import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/fuga-aceite-motor-coche";

const faqs = [
  {
    question: "¿Es seguro conducir con una fuga de aceite?",
    answer: "Depende de su gravedad. Una humedad mínima que no reduce apreciablemente el nivel puede vigilarse hasta una revisión cercana. Sin embargo, una fuga que hace bajar el aceite, genera humo o enciende el testigo de presión **no permite seguir conduciendo con seguridad**. La falta de lubricación puede destruir el motor rápidamente.",
  },
  {
    question: "¿Qué significa el testigo rojo de aceite?",
    answer: "Normalmente indica una presión de lubricación por debajo del umbral seguro. Puede deberse a una fuga importante, nivel muy bajo, avería de la bomba o un conducto obstruido. Detente y apaga el motor cuando sea seguro; no continúes confiando en que se apagará. Comprueba el nivel y pide asistencia.",
  },
  {
    question: "¿Qué otros líquidos pueden dejar manchas bajo el coche?",
    answer: "Además del aceite del motor, podría ser aceite de transmisión, refrigerante, líquido de frenos, líquido de dirección o simplemente agua de condensación. El aceite suele ser marrón o negro, el refrigerante puede tener color y olor dulce y el agua es transparente. Si sospechas de líquido de frenos, no sigas conduciendo hasta que se revise el sistema.",
  },
  {
    question: "¿Un filtro de aceite flojo puede causar una fuga?",
    answer: "Sí. Un filtro mal apretado o cuya junta no queda correctamente asentada puede perder aceite en su unión. Si la fuga comenzó justo después de un cambio, filtro y tapón de vaciado son de los primeros puntos que un profesional debería comprobar.",
  },
  {
    question: "¿Cómo encontrar el origen exacto de la fuga?",
    answer: "Un mecánico puede revisar los puntos habituales y utilizar un colorante trazador con luz ultravioleta para localizar el punto de salida. En motores antiguos puede haber varias fugas pequeñas; por eso una simple mancha en el suelo no siempre identifica el componente.",
  },
  {
    question: "¿Cómo registro los cambios de aceite y las fugas?",
    answer: "Anota fecha, kilometraje, tipo de aceite, zona donde apareció la mancha, evolución del nivel y reparaciones realizadas. CarCare Diary permite añadir observaciones a cada intervención, creando un historial útil para el taller.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Fuga de aceite del motor",
  hero: {
    category: "Diagnóstico de problemas",
    readTime: "5 min de lectura",
    title: "¿Por qué pierde aceite mi coche?",
    lede: "No conviene ignorar una fuga de aceite. Un motor con lubricación insuficiente puede sufrir daños graves en poco tiempo. Entre las causas habituales están la arandela del tapón de vaciado, el filtro de aceite, las juntas de tapa de válvulas y cárter o los retenes del motor. **Antes de buscar la fuga, comprueba el nivel de aceite y valora si es seguro seguir conduciendo.**",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  prefaceCallout: {
    title: "Importante",
    body: "Esta guía enumera causas posibles y no sustituye un diagnóstico. Si se enciende el testigo de presión, el nivel está muy bajo o sale humo del motor, detente de manera segura y solicita asistencia.",
  },
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Las fugas más comunes proceden de un **tapón de vaciado o su junta deteriorados, la junta del filtro, la tapa de válvulas, el cárter o un retén del motor**. Primero comprueba el nivel. Si aparece el testigo rojo de presión de aceite o el nivel es críticamente bajo, **no sigas circulando** hasta que se valore el problema.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Deja de conducir y pide ayuda si",
      body: "Se enciende el **testigo rojo de presión de aceite** (símbolo de una aceitera). La varilla muestra el aceite en el mínimo o por debajo, especialmente junto con otros síntomas. Sale humo o vapor del compartimento del motor. Se forma rápidamente un charco grande o un goteo intenso bajo el vehículo. El testigo rojo advierte de **presión insuficiente**, no solo de nivel bajo.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Comprueba primero el nivel de aceite y el testigo" },
    { type: "paragraph", text: "El testigo rojo normalmente advierte de **presión de aceite insuficiente**, no solo de que queda poco aceite. Puede deberse a una fuga, a la bomba de aceite o a otro fallo de lubricación. Si se ilumina, aparca en un lugar seguro y apaga el motor; no esperes a que desaparezca mientras conduces. Mide el nivel según el manual y solicita ayuda si hace falta." },
    { type: "paragraph", text: "Una pérdida pequeña sin bajada apreciable del nivel no tiene la misma urgencia que una fuga activa. Aun así, toda pérdida persistente debe investigarse." },
    { type: "heading", text: "No todas las manchas son aceite de motor" },
    {
      type: "table",
      headers: ["Líquido", "Aspecto habitual", "Olor", "Dónde suele aparecer"],
      rows: [
        ["**Aceite de motor**", "Marrón a negro, aceitoso", "Aceitoso; a quemado si toca piezas calientes", "Centro o parte delantera, bajo el motor"],
        ["**Refrigerante**", "Verde, rosa, naranja u otros colores", "A menudo dulzón", "Radiador, manguitos o zona del motor"],
        ["**Aceite de transmisión**", "Rojo o marrón, aceitoso", "Aceitoso", "Zona de la caja de cambios"],
        ["**Líquido de frenos**", "Claro o ámbar pálido", "Químico suave", "Cerca de ruedas o cilindro maestro; **crítico para la seguridad**"],
        ["**Líquido de dirección asistida**", "Rojizo, ámbar o transparente", "Aceitoso", "Parte delantera, cerca de la cremallera de dirección"],
        ["**Agua de condensación del aire acondicionado**", "Agua transparente", "Sin olor", "Bajo el coche en días cálidos; normalmente es normal"],
      ],
    },
    { type: "paragraph", text: "El color y la posición solo dan pistas; en algunos vehículos los líquidos pueden tener otro aspecto. No manipules un fluido desconocido con las manos desnudas." },
    { type: "heading", text: "Causas habituales de las fugas de aceite" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Tapón de vaciado o arandela:** se retira al cambiar el aceite. Una rosca dañada, un apriete incorrecto o una arandela deformada pueden causar goteo, a menudo poco después del servicio.",
        "**Junta del filtro de aceite:** un filtro flojo o mal asentado puede perder por la zona de montaje. Si la fuga aparece después de un cambio de aceite, conviene comprobar filtro y tapón.",
        "**Junta de la tapa de válvulas:** con el tiempo el material puede endurecerse y agrietarse. El aceite puede acumularse encima del motor, escurrir por sus lados y oler a quemado al tocar componentes calientes.",
        "**Junta del cárter:** la unión entre el cárter y el bloque puede dejar escapar aceite lentamente por la parte baja del motor.",
        "**Retén trasero del cigüeñal:** puede causar goteos en la parte posterior del motor, cerca de la unión con la caja de cambios; su reparación puede ser laboriosa.",
        "**Retenes del árbol de levas o del cigüeñal:** con la edad pueden perder en las zonas donde giran los ejes; a veces se detectan durante el servicio de las correas.",
      ],
    },
    { type: "heading", text: "Qué puede revelar el historial de mantenimiento" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Cuándo se realizó el último cambio de aceite: una fuga reciente puede relacionarse con el filtro o el tapón.",
        "Si se había recomendado sustituir una junta o revisar una humedad anterior.",
        "Qué aceite se utilizó y en qué fecha y kilometraje comenzó el problema.",
        "Si ya se repararon retenes, cárter o tapa de válvulas.",
        "Cómo ha evolucionado el nivel desde que se observó la mancha.",
      ],
    },
    { type: "heading", text: "Cómo documentar cambios de aceite y fugas" },
    { type: "paragraph", text: "En CarCare Diary puedes registrar cada cambio con fecha y kilometraje y añadir notas sobre dónde apareció el aceite, cuánto bajó el nivel y qué reparación se realizó. Esa cronología permite explicar al taller cuándo empezó el problema y qué trabajos lo precedieron." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Cuándo cambiar el aceite del motor", href: "/es/blog/cuando-cambiar-aceite-motor" },
        { label: "Cuándo cambiar el filtro de aceite", href: "/es/blog/cuando-cambiar-filtro-aceite" },
        { label: "Motor sobrecalentado", href: "/es/blog/motor-coche-se-calienta-causas" },
        { label: "Registrar el mantenimiento", href: "/es/blog/como-registrar-mantenimiento-coche" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "fuga-aceite-motor-coche",
  cta: {
    kind: "symptom",
    headline: "Registra cada cambio de aceite y cada reparación",
    endHeadline: "Conserva un historial claro del mantenimiento del motor",
    image: "log",
    subtitle: "Guarda fecha, kilometraje, tipo de aceite y dónde apareció la fuga.",
    endSubtitle: "Consulta el historial de cada vehículo en CarCare Diary.",
    imageAlt: "Pantalla de CarCare Diary para registrar un cambio de aceite",
  },
  seo: {
    title: "Fuga de aceite del motor: causas y riesgos | CarCare Diary",
    description: "Descubre por qué pierde aceite un coche, cómo diferenciar las manchas y cuándo dejar de conducir para evitar daños graves.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/why-is-my-car-leaking-oil" },
      { hreflang: "fr", path: "/fr/blog/fuite-huile-moteur-voiture" },
      { hreflang: "de", path: "/de/blog/oelverlust-auto-ursachen" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/why-is-my-car-leaking-oil" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whyIsMyCarLeakingOilEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
