import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/humo-blanco-escape-coche";

const faqs = [
  {
    question: "¿El humo blanco del escape siempre indica una avería?",
    answer: "No. Un vapor ligero durante uno o dos minutos después de arrancar en frío suele ser condensación y desaparecer al calentarse. Si es denso, permanece con el motor caliente, huele dulce o va acompañado de pérdida de refrigerante y sobrecalentamiento, conviene solicitar una revisión.",
  },
  {
    question: "¿Qué provoca humo blanco espeso y constante?",
    answer: "Una posible causa importante es la entrada de refrigerante en la cámara de combustión. Puede producirse por una junta de culata defectuosa, una culata agrietada o, más raramente, una grieta en el bloque. No es posible confirmarlo únicamente por el aspecto del humo.",
  },
  {
    question: "¿Qué es la junta de culata y por qué puede fallar?",
    answer: "Es la junta que sella la unión entre la culata y el bloque, separando gases de combustión, refrigerante y aceite. Puede deteriorarse por sobrecalentamiento, envejecimiento o defectos. Si falla, podría entrar refrigerante en los cilindros, mezclarse líquidos o pasar gases al circuito de refrigeración.",
  },
  {
    question: "¿Por qué el humo blanco a veces huele dulce?",
    answer: "Cuando se quema refrigerante, algunos compuestos del anticongelante producen un olor dulzón. Si el humo blanco tiene ese olor, es una pista de que podría existir una pérdida interna, como una avería de la junta de culata.",
  },
  {
    question: "¿Puedo seguir conduciendo si sale humo blanco del escape?",
    answer: "Si se trata de vapor fino durante el arranque en frío y desaparece, normalmente puedes circular. Si el humo es denso y persistente, hay sobrecalentamiento o baja el refrigerante, detente con seguridad y solicita inspección. Seguir conduciendo podría dañar gravemente el motor.",
  },
  {
    question: "¿Cómo registro las reparaciones del sistema de refrigeración?",
    answer: "Guarda los cambios y rellenos de refrigerante, el producto utilizado, episodios de calentamiento y reparaciones con fecha y kilometraje. El historial de CarCare Diary permite al taller conocer los antecedentes relevantes para investigar una posible fuga interna.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Humo blanco por el escape",
  hero: {
    category: "Diagnóstico de problemas",
    readTime: "5 min de lectura",
    title: "¿Por qué sale humo blanco del escape de mi coche?",
    lede: "Una pequeña nube de vapor blanco en una mañana fría suele ser **condensación que se evapora al calentarse el escape**. En cambio, un humo blanco espeso que continúa cuando el motor ya está caliente, tiene olor dulce o aparece junto con pérdida de refrigerante y temperatura elevada puede indicar una avería grave.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  prefaceCallout: {
    title: "Importante",
    body: "Esta guía no es un diagnóstico. Si hay humo espeso persistente, sobrecalentamiento o una bajada importante del refrigerante, detente de manera segura y solicita asistencia. No sigas conduciendo hasta comprobar la causa.",
  },
  shortAnswer: {
    label: "Respuesta rápida",
    body: "**Vapor blanco fino durante unos instantes después de arrancar en frío:** suele ser normal. **Humo blanco denso que persiste con el motor caliente:** especialmente si huele dulzón o coincide con pérdida de refrigerante, podría indicar que el líquido está entrando en la cámara de combustión y requiere revisión urgente.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Importante: seguridad",
      body: "Humo espeso que continúa con el motor caliente, testigo de temperatura, refrigerante que baja o aceite de aspecto extraño: **detente**. **Nunca abras el tapón** de un sistema de refrigeración caliente. Ni el residuo visible ni el olor dulce son un diagnóstico por sí solos.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Vapor normal frente a humo preocupante" },
    { type: "subheading", text: "Normalmente es condensación del arranque en frío" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Vapor blanco ligero y poco denso cuando hace frío.",
        "Desaparece conforme se calienta el escape.",
        "No tiene un olor dulce llamativo.",
        "El nivel de refrigerante permanece estable.",
        "El motor no muestra signos de sobrecalentamiento.",
      ],
    },
    { type: "subheading", text: "Señales de humo blanco que requiere revisión" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Humo espeso que permanece cuando el motor está caliente.",
        "Olor dulzón, parecido al jarabe, en el escape.",
        "El nivel de refrigerante baja sin una fuga externa visible.",
        "Aparece un aviso de temperatura elevada o el motor se sobrecalienta.",
        "Se observan restos anormales lechosos o espumosos en el aceite o en zonas del motor, aunque por sí solos no son una prueba definitiva.",
      ],
    },
    { type: "heading", text: "Causas posibles del humo blanco persistente" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Junta de culata dañada:** sella la unión entre bloque y culata. Si falla, el refrigerante puede entrar en un cilindro y generar humo blanco espeso, a veces con olor dulce. El sobrecalentamiento es una causa habitual de daño de la junta. Hace falta una comprobación profesional.",
        "**Culata agrietada:** una grieta puede permitir también que entre refrigerante en la cámara de combustión. Los síntomas se parecen a los de la junta de culata dañada, por lo que solo un diagnóstico permite diferenciarlos.",
        "**Pérdida interna de refrigerante:** si el depósito baja, no hay charcos y aparece humo blanco duradero, podría existir una fuga interna que debe investigarse.",
        "**Motores diésel al arrancar en frío:** algunos motores, especialmente antiguos, pueden emitir temporalmente humo blanquecino o gris; un problema de calentadores puede acentuarlo. Si continúa después de calentarse, necesita revisión.",
      ],
    },
    { type: "heading", text: "Cuándo dejar de conducir" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Está encendido el testigo de temperatura o el indicador está en rojo.",
        "El humo blanco es denso y continúa con el motor caliente.",
        "El refrigerante baja notablemente.",
        "Hay indicios de contaminación del aceite o un funcionamiento anormal del motor.",
      ],
    },
    { type: "paragraph", text: "Seguir conduciendo con una avería de junta de culata, pérdida interna o sobrecalentamiento puede producir daños muy costosos y permanentes." },
    { type: "heading", text: "Qué puedes comprobar primero" },
    {
      type: "list",
      variant: "steps",
      items: [
        "Comprueba el nivel de refrigerante en el depósito **solo con el motor completamente frío**.",
        "Observa si el aceite presenta un aspecto anormalmente lechoso o espumoso.",
        "Mira si hay residuos claros bajo el tapón de llenado de aceite, pero recuerda que por sí solos no confirman una avería.",
        "Comprueba si el vapor desaparece tras calentarse el vehículo o continúa.",
        "Anota si hay olor dulce, avisos de temperatura o un consumo anormal de refrigerante.",
      ],
    },
    { type: "heading", text: "Qué puede revelar el historial de mantenimiento" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Si el motor sufrió algún episodio anterior de sobrecalentamiento.",
        "Cuándo se cambió el refrigerante y qué especificación se utilizó.",
        "Si se han necesitado rellenos frecuentes sin identificar el origen de la pérdida.",
        "Si se repararon termostato, bomba de agua, radiador o manguitos.",
      ],
    },
    { type: "heading", text: "Cómo registrar el historial del sistema de refrigeración" },
    { type: "paragraph", text: "En CarCare Diary puedes registrar cambios y rellenos de refrigerante, episodios de sobrecalentamiento y reparaciones con fecha, kilometraje y notas. Si se sospecha de una junta de culata, resulta especialmente importante saber si el motor se calentó demasiado anteriormente." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Pérdida de refrigerante", href: "/es/blog/perdida-liquido-refrigerante-coche" },
        { label: "Por qué se calienta el motor", href: "/es/blog/motor-coche-se-calienta-causas" },
        { label: "Cuándo cambiar el refrigerante", href: "/es/blog/cuando-cambiar-liquido-refrigerante" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "humo-blanco-escape-coche",
  cta: {
    kind: "symptom",
    headline: "Guarda el historial del sistema de refrigeración",
    endHeadline: "Anota los cambios de refrigerante y las reparaciones",
    image: "log",
    subtitle: "Registra rellenos, episodios de temperatura y lo que reparó el taller.",
    endSubtitle: "Consulta el historial de cada vehículo en CarCare Diary.",
    imageAlt: "Pantalla de CarCare Diary para registrar el mantenimiento del sistema de refrigeración",
  },
  seo: {
    title: "Humo blanco del escape: causas y señales | CarCare Diary",
    description: "¿Tu coche echa humo blanco? Distingue el vapor de condensación de posibles fugas internas de refrigerante y averías de culata.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/why-is-there-white-smoke-from-exhaust" },
      { hreflang: "fr", path: "/fr/blog/fumee-blanche-echappement-voiture" },
      { hreflang: "de", path: "/de/blog/weisser-rauch-auspuff-ursachen" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/why-is-there-white-smoke-from-exhaust" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whyIsThereWhiteSmokeFromExhaustEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
