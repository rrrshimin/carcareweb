import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/cuando-revisar-aire-acondicionado-coche";

const faqs = [
  {
    question: "¿Cada cuánto hay que revisar el aire acondicionado del coche?",
    answer: "No existe un intervalo universal comparable al del aceite. Muchos fabricantes recomiendan inspecciones periódicas y algunos incluyen comprobaciones del climatizador en los servicios principales. También es habitual revisarlo cuando pierde rendimiento. En zonas cálidas puede ser prudente comprobarlo antes del verano, especialmente si ya enfriaba poco la temporada anterior.",
  },
  {
    question: "¿Hay que recargar el gas del aire acondicionado regularmente?",
    answer: "Un sistema que funciona correctamente es un circuito cerrado y **no debería consumir refrigerante**. Si una recarga mejora el frío, probablemente se ha perdido refrigerante por una fuga. Recargar sin reparar la fuga es una solución temporal. La manipulación del refrigerante suele exigir equipos especiales y personal autorizado por motivos técnicos y ambientales.",
  },
  {
    question: "¿Qué es el filtro del habitáculo y cómo afecta al aire acondicionado?",
    answer: "Filtra el aire que entra al interior del vehículo y afecta al caudal de calefacción y refrigeración. Si está muy sucio, el aire sale con poca fuerza y enfría peor. Cambiarlo es una de las primeras medidas que conviene probar. Un intervalo habitual de partida es **cada 19.000-24.000 km (aprox. 12.000-15.000 millas)** o un año, aunque depende del fabricante y del polvo ambiental.",
  },
  {
    question: "¿Por qué huele a humedad el aire acondicionado?",
    answer: "La humedad que se acumula en el evaporador puede favorecer la aparición de moho y bacterias. Dejar funcionar el ventilador con el aire acondicionado apagado unos minutos antes de terminar el trayecto ayuda a secar esa zona. También puede ser útil cambiar el filtro o limpiar el evaporador. Si el olor continúa, solicita una inspección profesional.",
  },
  {
    question: "¿Puedo recargar el refrigerante yo mismo?",
    answer: "En algunos mercados se venden botes de recarga, pero normalmente no identifican la fuga original ni garantizan que se introduzca la cantidad correcta. Tampoco sirven para todos los sistemas. Un taller especializado recupera el refrigerante, comprueba el circuito, busca fugas y recarga según la especificación. Para una reparación adecuada, se recomienda acudir a profesionales.",
  },
  {
    question: "¿Cómo registro los servicios del aire acondicionado?",
    answer: "Guarda fecha, kilometraje, trabajos realizados y síntomas observados antes y después: cambio de filtro, inspección, recarga o sustitución de componentes. En CarCare Diary puedes añadir estos detalles a cualquier entrada de mantenimiento.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Aire acondicionado del coche",
  hero: {
    category: "Mantenimiento",
    readTime: "5 min de lectura",
    title: "¿Cuándo necesita mantenimiento el aire acondicionado del coche?",
    lede: "Conviene revisar el aire acondicionado cuando **enfría menos**, aparecen **olores desagradables**, sale poco aire por las rejillas o se oyen ruidos nuevos. Algunos conductores también hacen una revisión preventiva antes de la temporada de calor. Antes de pensar en una recarga de refrigerante o una reparación cara, merece la pena comprobar el **filtro del habitáculo**: cuando está obstruido, reduce mucho el caudal de aire y su sustitución suele ser sencilla.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Acude a revisar el climatizador si el frío es insuficiente, hay olor a humedad, disminuye el flujo de aire o aparecen ruidos. **Primero revisa el filtro del habitáculo:** un filtro muy sucio es una causa frecuente y económica de solucionar cuando el aire sale con poca fuerza.",
  },
  blocks: [
    { type: "primaryCta" },
    { type: "heading", text: "Comprueba primero el filtro del habitáculo" },
    { type: "paragraph", text: "Este filtro limpia el aire que entra al interior y afecta tanto a la calefacción como al aire acondicionado. Si se obstruye, puede salir mucho menos aire aunque el ventilador esté a máxima potencia. Sustituirlo antes de investigar el compresor o el circuito de refrigerante puede evitar un diagnóstico innecesario. En entornos polvorientos puede requerir cambios más frecuentes." },
    { type: "heading", text: "Señales de que el aire acondicionado necesita revisión" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Sale aire templado o poco frío:** si el sistema funciona pero no enfría, puede haber falta de refrigerante por una fuga, un problema del compresor u otro componente. Comprueba también el filtro.",
        "**Olor a humedad o moho:** suele relacionarse con humedad y microorganismos en el evaporador. Hacer funcionar unos minutos el ventilador con el aire acondicionado apagado al final del trayecto puede ayudar a secarlo. Un olor persistente requiere revisión.",
        "**Poco caudal con el ventilador fuerte:** un filtro del habitáculo bloqueado es una causa habitual. Compruébalo antes de asumir una avería del motor del ventilador.",
        "**Clics, traqueteos o chirridos al encenderlo:** pueden señalar problemas del compresor, el embrague electromagnético o restos cerca de los componentes. Necesitan diagnóstico profesional.",
        "**Agua dentro del habitáculo:** unas gotas de condensación **debajo** del coche pueden ser normales; agua que entra **dentro** suele indicar que el drenaje del evaporador está obstruido.",
        "**El compresor no se activa:** puede deberse a nivel de refrigerante demasiado bajo, un fallo eléctrico o avería del propio compresor. Requiere pruebas de taller.",
      ],
    },
    { type: "heading", text: "Qué puede pasar si ignoras los problemas" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Una fuga de refrigerante sin reparar puede acabar dañando el compresor.",
        "Sustituir un compresor es una de las reparaciones más caras del sistema.",
        "La proliferación de moho en el evaporador puede empeorar la calidad del aire interior.",
        "Un drenaje obstruido puede producir daños por humedad en el habitáculo.",
      ],
    },
    { type: "heading", text: "Cómo registrar el mantenimiento del aire acondicionado" },
    { type: "paragraph", text: "CarCare Diary permite guardar estas intervenciones con fecha, kilometraje y notas junto al resto del historial de mantenimiento del vehículo. Anota cada revisión, cambio de filtro o reparación:" },
    {
      type: "list",
      variant: "check",
      items: [
        "Fecha del servicio o inspección.",
        "Qué se hizo: filtro de cabina, comprobación de fugas, recarga o sustitución de piezas.",
        "Síntomas anteriores y si desaparecieron tras la reparación.",
        "Kilometraje en el momento del trabajo.",
      ],
    },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Aplicación de mantenimiento del coche", href: "/es/app-mantenimiento-coche" },
        { label: "Cuándo cambiar el filtro del habitáculo", href: "/es/blog/cuando-cambiar-filtro-habitaculo" },
        { label: "Cuándo cambiar el filtro de aire del motor", href: "/es/blog/cuando-cambiar-filtro-aire-motor" },
        { label: "Plan de mantenimiento por kilómetros", href: "/es/blog/mantenimiento-coche-por-kilometros" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "cuando-revisar-aire-acondicionado-coche",
  cta: {
    kind: "interval",
    headline: "Lleva un registro del climatizador",
    endHeadline: "No pierdas de vista las revisiones del aire acondicionado",
    image: "log",
    subtitle: "Guarda filtros, revisiones y reparaciones con fecha y kilometraje.",
    endSubtitle: "Consulta el historial del climatizador de cada vehículo en CarCare Diary.",
    imageAlt: "Pantalla de CarCare Diary para registrar el mantenimiento del aire acondicionado",
  },
  seo: {
    title: "Cuándo revisar el aire acondicionado del coche | CarCare Diary",
    description: "Descubre las señales de que el aire acondicionado necesita revisión, qué comprobar antes de recargarlo y cómo registrar su mantenimiento.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-service-car-ac" },
      { hreflang: "fr", path: "/fr/blog/quand-entretenir-climatisation-voiture" },
      { hreflang: "de", path: "/de/blog/auto-klimaanlage-warten-wann" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-service-car-ac" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whenToServiceCarAcEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
