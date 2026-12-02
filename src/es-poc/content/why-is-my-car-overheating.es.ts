import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/motor-coche-se-calienta-causas";

const faqs = [
  {
    question: "¿Qué hago si el coche empieza a calentarse mientras conduzco?",
    answer: "Desconecta el aire acondicionado para reducir la carga del motor. Encender la calefacción puede ayudar a evacuar algo de calor durante unos instantes, pero **no sustituye la necesidad de detenerte**. Si la temperatura sigue subiendo, hay una alerta o aparece vapor, aparca con seguridad, apaga el motor y no abras inmediatamente el capó ni el tapón del refrigerante. Deja que se enfríe y solicita asistencia.",
  },
  {
    question: "¿Puedo seguir conduciendo con el motor sobrecalentado?",
    answer: "No. Incluso un episodio breve de sobrecalentamiento importante puede deformar la culata, dañar la junta, gripar componentes o producir grietas. Detente tan pronto como sea seguro y haz revisar el vehículo antes de continuar.",
  },
  {
    question: "¿Por qué no debo abrir el tapón de refrigerante en caliente?",
    answer: "El circuito funciona a presión. Al retirar el tapón, el refrigerante puede hervir y salir junto con vapor muy caliente, provocando quemaduras graves. Espera hasta que el motor esté completamente frío y sigue el procedimiento del manual.",
  },
  {
    question: "¿Un nivel bajo de aceite puede provocar sobrecalentamiento?",
    answer: "Sí. El aceite también ayuda a disipar calor y reduce la fricción. Un nivel insuficiente aumenta el rozamiento y la temperatura interna. Si se enciende el testigo de presión de aceite, detén el motor por seguridad.",
  },
  {
    question: "¿Cómo provoca sobrecalentamiento un termostato defectuoso?",
    answer: "El termostato regula el paso del refrigerante hacia el radiador. Si se atasca cerrado, el calor no puede evacuarse correctamente, por lo que la temperatura sube. La reparación consiste en identificar el fallo y sustituir el componente cuando corresponda.",
  },
  {
    question: "¿Cómo registro el mantenimiento del sistema de refrigeración?",
    answer: "Guarda cada cambio de refrigerante, reparación de bomba, termostato o radiador y episodio de temperatura excesiva con fecha, kilometraje y observaciones. CarCare Diary te permite consultar ese historial por vehículo.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Motor sobrecalentado",
  hero: {
    category: "Diagnóstico de problemas",
    readTime: "5 min de lectura",
    title: "¿Por qué se calienta demasiado el motor de mi coche?",
    lede: "Un motor sobrecalentado exige actuar enseguida. Si se enciende el aviso de temperatura o la aguja entra en la zona roja, **detente en cuanto puedas hacerlo con seguridad**. No intentes llegar conduciendo al taller: el calor excesivo puede dañar la junta de culata y otros componentes. Entre las causas comunes están las fugas de refrigerante, un nivel bajo, un termostato o bomba defectuosos, un radiador obstruido y un ventilador que no funciona.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  prefaceCallout: {
    title: "Importante",
    body: "Esta guía describe causas posibles, no un diagnóstico. Un problema de temperatura puede afectar gravemente al motor. Detente con seguridad, apágalo y solicita una revisión profesional.",
  },
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Las causas habituales son **nivel bajo o fuga de refrigerante, termostato bloqueado, bomba de agua averiada, radiador obstruido o ventilador de refrigeración defectuoso**. Si aparece vapor o el aviso de temperatura, estaciona en un lugar seguro. No abras el tapón de refrigerante con el motor caliente.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Cuándo detenerte de inmediato",
      body: "Aguja en rojo o testigo de temperatura. Vapor o humo debajo del capó. Olor dulce intenso. Otros avisos mientras la temperatura sigue subiendo. **No abras el tapón** del radiador ni del vaso de expansión mientras el sistema esté caliente. Deja enfriar el motor por completo antes de tocar el circuito: el tiempo necesario varía y no hay un mínimo universal.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Causas más frecuentes del sobrecalentamiento" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Poco refrigerante o una fuga:** el líquido transporta el calor del motor al radiador. Puede perderse por un manguito, radiador, junta de bomba o incluso por una fuga interna en la junta de culata. Comprueba el depósito en frío.",
        "**Termostato atascado:** si se queda cerrado, el refrigerante no llega correctamente al radiador y la temperatura puede aumentar rápidamente.",
        "**Bomba de agua defectuosa:** un rodete deteriorado, un problema de rodamientos o una fuga en el retén reducen la circulación. Puede haber ruido o pérdida de refrigerante cerca de la bomba.",
        "**Radiador obstruido o dañado:** insectos, hojas, suciedad externa, depósitos internos o aletas dobladas dificultan el intercambio de calor.",
        "**Fallo del electroventilador:** la refrigeración puede ser insuficiente a baja velocidad o al ralentí, aunque parezca funcionar mejor a velocidad de carretera. En algunos vehículos hay ventiladores accionados por correa.",
        "**Manguitos colapsados o bloqueados:** un tubo doblado o deteriorado por dentro restringe el caudal sin mostrar siempre señales externas claras.",
        "**Junta de culata dañada:** puede permitir que entren gases de combustión en el circuito de refrigeración. A veces hay humo blanco persistente, pérdida de refrigerante sin charco o mezcla de líquidos. Requiere diagnóstico urgente.",
      ],
    },
    { type: "heading", text: "Qué puedes revisar con seguridad cuando el motor esté frío" },
    {
      type: "list",
      variant: "steps",
      items: [
        "Espera a que el motor se enfríe **por completo** antes de abrir el capó o tocar el circuito de refrigeración. El tiempo necesario depende del motor y de las condiciones; no hay un mínimo universal.",
        "Observa el nivel del vaso de expansión, sin abrir el tapón si persiste calor.",
        "Busca manchas de refrigerante bajo el coche o alrededor del motor.",
        "Comprueba el nivel de aceite según las indicaciones del manual: un nivel bajo también puede contribuir al calentamiento.",
        "Busca restos secos o humedad cerca de manguitos, radiador y bomba de agua.",
      ],
    },
    { type: "paragraph", text: "Si hay una fuga importante, aceite contaminado con refrigerante o humo blanco persistente, no vuelvas a conducir sin una inspección profesional." },
    { type: "heading", text: "Cómo ayuda el historial de mantenimiento" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Indica cuándo se cambió el refrigerante y qué formulación se utilizó.",
        "Muestra reparaciones anteriores en radiador, manguitos, termostato, ventilador y bomba de agua.",
        "Permite comprobar si el nivel llevaba tiempo bajando y si se añadía líquido con frecuencia.",
        "Documenta episodios previos de sobrecalentamiento y trabajos en la junta de culata.",
        "Ayuda a relacionar el inicio del problema con una intervención reciente.",
      ],
    },
    { type: "heading", text: "Cómo registrar los incidentes y reparaciones" },
    { type: "paragraph", text: "CarCare Diary permite registrar cambios de refrigerante, reparaciones del sistema y episodios de sobrecalentamiento con fecha, kilometraje y notas. Así podrás compartir con el taller el contexto de cuándo ocurrió el problema y qué revisiones se habían realizado." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Por qué pierde refrigerante el coche", href: "/es/blog/perdida-liquido-refrigerante-coche" },
        { label: "Cuándo cambiar el refrigerante", href: "/es/blog/cuando-cambiar-liquido-refrigerante" },
        { label: "Humo blanco por el escape", href: "/es/blog/humo-blanco-escape-coche" },
        { label: "Lista de mantenimiento del coche", href: "/es/blog/lista-mantenimiento-coche" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "motor-coche-se-calienta-causas",
  cta: {
    kind: "symptom",
    headline: "Guarda las reparaciones y cambios de refrigerante",
    endHeadline: "Conserva un historial del sistema de refrigeración",
    image: "log",
    subtitle: "Registra episodios de temperatura, piezas y kilometraje.",
    endSubtitle: "Consulta el historial de cada vehículo en CarCare Diary.",
    imageAlt: "Pantalla de CarCare Diary para registrar una reparación del sistema de refrigeración",
  },
  seo: {
    title: "Por qué se calienta el motor del coche | CarCare Diary",
    description: "Qué hacer si tu coche se sobrecalienta: señales para detenerte, causas frecuentes y comprobaciones seguras cuando se enfríe.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/why-is-my-car-overheating" },
      { hreflang: "fr", path: "/fr/blog/moteur-voiture-surchauffe-causes" },
      { hreflang: "de", path: "/de/blog/motor-ueberhitzt-ursachen" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/why-is-my-car-overheating" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whyIsMyCarOverheatingEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
