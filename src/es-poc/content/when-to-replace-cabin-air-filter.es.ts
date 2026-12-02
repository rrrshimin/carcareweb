import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/cuando-cambiar-filtro-habitaculo";

const faqs = [
  {
    question: "¿Cada cuánto se cambia el filtro del habitáculo?",
    answer: "Una vez al año o cada **19.000-24.000 km (aproximadamente 12.000-15.000 millas)** es un punto de partida habitual con un uso normal. Las zonas con mucho polen, polvo, humo o contaminación pueden exigir cambios más frecuentes. Consulta el intervalo del fabricante.",
  },
  {
    question: "¿Qué señales indican que hay que cambiarlo?",
    answer: "Menor caudal de aire, olor a humedad o polvo al usar el climatizador, más polvo dentro del coche o mayor lentitud para desempañar los cristales. Estos síntomas también pueden tener otras causas, pero el filtro suele ser fácil de inspeccionar y es un buen primer paso.",
  },
  {
    question: "¿Dónde está situado el filtro del habitáculo?",
    answer: "Suele encontrarse detrás de la guantera, bajo el salpicadero o cerca de la base del parabrisas, en la zona del compartimento del motor. La ubicación varía según el modelo. Consulta el manual o la documentación específica del vehículo para acceder a él correctamente.",
  },
  {
    question: "¿Un filtro sucio afecta al aire acondicionado?",
    answer: "Sí. Un filtro muy obstruido reduce el flujo de aire que atraviesa el sistema de climatización y puede hacer que la calefacción y el aire acondicionado funcionen con menor eficacia en el habitáculo. Sustituirlo puede mejorar notablemente el caudal, aunque no soluciona averías independientes del sistema.",
  },
  {
    question: "¿El filtro del habitáculo es el mismo que el del motor?",
    answer: "No. El **filtro de aire del motor** protege la admisión contra polvo y partículas. El **filtro del habitáculo** limpia el aire que llega a los pasajeros por la ventilación. Están en ubicaciones distintas y sus intervalos de cambio no tienen por qué coincidir.",
  },
  {
    question: "¿Cómo registro los cambios del filtro antipolen?",
    answer: "Anota fecha, kilometraje, tipo de filtro y posibles observaciones. CarCare Diary permite guardar cada cambio y establecer un recordatorio por fecha o kilometraje para no olvidar la próxima sustitución.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Cuándo cambiar el filtro del habitáculo",
  hero: {
    category: "Mantenimiento",
    readTime: "4 min de lectura",
    title: "¿Cuándo cambiar el filtro del habitáculo?",
    lede: "El **filtro del habitáculo**, también llamado filtro antipolen o de cabina, limpia el aire que entra al coche a través de la calefacción, ventilación y aire acondicionado. Muchos vehículos se benefician de sustituirlo aproximadamente **una vez al año o cada 19.000-24.000 km (unas 12.000-15.000 millas)**. La presencia de mucho polen, polvo, contaminación urbana o humo puede exigir un cambio antes de tiempo.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Como referencia, cambia el filtro **una vez al año o cada 19.000-24.000 km** en condiciones normales. Con abundante polen, polvo, humo o contaminación urbana, podría necesitar sustitución más frecuente. Sigue el intervalo del manual de tu vehículo.",
  },
  blocks: [
    { type: "primaryCta" },
    { type: "heading", text: "Para qué sirve el filtro del habitáculo" },
    { type: "paragraph", text: "El filtro retiene partículas presentes en el aire que llega a los ocupantes por el sistema de climatización. Dependiendo del tipo, puede atrapar polvo y polen, y algunos modelos de carbón activo ayudan a reducir determinados olores. Con el tiempo, la suciedad acumulada restringe el paso del aire y disminuye la eficacia de la ventilación." },
    { type: "paragraph", text: "**No debe confundirse con el filtro de aire del motor.** El filtro de admisión protege el sistema de admisión del motor; el **filtro del habitáculo** limpia el aire que llega a los ocupantes. Están en ubicaciones distintas y sus intervalos de cambio no coinciden." },
    { type: "heading", text: "Intervalos habituales de sustitución" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Conducción en condiciones normales",
          badge: "1 año · 19.000-24.000 km · 12.000-15.000 millas",
          items: [
            "**Una vez al año o cada 19.000-24.000 km (12.000-15.000 millas).** Referencia para carreteras asfaltadas y lugares sin concentraciones especiales de polen, polvo o contaminación. Consulta la indicación concreta del fabricante.",
          ],
          variant: "bullet",
        },
        {
          title: "Zonas con mucho polen en primavera o verano",
          badge: "Cambios más frecuentes",
          items: [
            "Las temporadas de polinización intensa en áreas rurales o arboladas saturan el filtro antes. Puede ser útil inspeccionarlo al terminar la temporada.",
          ],
          variant: "bullet",
        },
        {
          title: "Caminos polvorientos, obras y presencia de humo",
          badge: "Inspección periódica",
          items: [
            "Las pistas de tierra, las zonas de construcción y el humo de incendios forestales o quemas controladas aportan gran cantidad de partículas en poco tiempo. Conviene inspeccionarlo con más frecuencia y sustituirlo antes si está saturado.",
          ],
          variant: "bullet",
        },
        {
          title: "Tráfico urbano intenso",
          badge: "Sustitución anticipada",
          items: [
            "La circulación lenta y la concentración de partículas procedentes del tráfico pueden obstruirlo más deprisa que en zonas con aire más limpio.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Señales de que el filtro del habitáculo necesita cambio" },
    { type: "paragraph", text: "Estos síntomas también pueden tener otras causas en el sistema de climatización. El filtro del habitáculo suele ser fácil de inspeccionar y es un buen primer paso." },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Sale menos aire por las rejillas",
          items: [
            "Un filtro obstruido limita la cantidad de aire que el ventilador puede mover. Si el caudal se nota menor que antes, especialmente con el ventilador al máximo, es una de las primeras cosas que conviene comprobar.",
          ],
          variant: "bullet",
        },
        {
          title: "Olor a humedad o polvo al encender la ventilación",
          items: [
            "Un filtro muy cargado puede retener humedad y favorecer la presencia de microorganismos, con malos olores al poner en marcha el sistema. Sustituirlo suele ayudar; en ocasiones también hace falta limpiar los conductos.",
          ],
          variant: "bullet",
        },
        {
          title: "Se acumula más polvo dentro del coche",
          items: [
            "Si aparece bastante más polvo de lo habitual en el salpicadero y otras superficies, merece la pena revisar el filtro, aunque puede haber otras vías de entrada de partículas.",
          ],
          variant: "bullet",
        },
        {
          title: "Los cristales tardan más en desempañarse",
          items: [
            "El desempañado necesita un buen flujo de aire. Si el filtro está bloqueado, el parabrisas puede tardar más en despejarse en días fríos o húmedos.",
          ],
          variant: "bullet",
        },
        {
          title: "Mayor irritación por polen o partículas dentro del coche",
          items: [
            "Un filtro muy pasado de su vida útil puede retener peor algunas partículas. Quienes tienen sensibilidad al polen pueden notarlo especialmente en primavera.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Qué puede pasar si no se sustituye" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Disminuye progresivamente el caudal de aire de la calefacción y el aire acondicionado.",
        "Puede empeorar la calidad del aire del habitáculo.",
        "El motor del ventilador trabaja contra una mayor resistencia y podría desgastarse antes.",
        "En condiciones húmedas puede favorecerse la acumulación de moho o bacterias en el filtro y los conductos.",
        "El desempañado puede ser menos eficaz debido a la restricción del flujo.",
      ],
    },
    { type: "heading", text: "Cómo registrar los cambios del filtro del habitáculo" },
    { type: "paragraph", text: "En CarCare Diary puedes anotar la sustitución con fecha y kilometraje y crear un aviso para la siguiente revisión. Guarda:" },
    {
      type: "list",
      variant: "check",
      items: [
        "Fecha del cambio.",
        "Kilometraje en el momento de sustituirlo.",
        "Marca y tipo de filtro (de partículas o carbón activo, por ejemplo).",
        "Observaciones sobre el estado del filtro retirado.",
      ],
    },
    { type: "paragraph", text: "Como suele cambiarse anualmente, conservar la fecha es especialmente práctico. Puedes configurar un recordatorio por fecha o kilometraje para la próxima sustitución." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Seguimiento del mantenimiento", href: "/es/app-mantenimiento-coche" },
        { label: "Cambio del filtro de aire del motor", href: "/es/blog/cuando-cambiar-filtro-aire-motor" },
        { label: "Mantenimiento del aire acondicionado", href: "/blog/when-to-service-car-ac" },
        { label: "Lista de mantenimiento del coche", href: "/es/blog/lista-mantenimiento-coche" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "cuando-cambiar-filtro-habitaculo",
  cta: {
    kind: "interval",
    headline: "Lleva un registro del cambio del filtro del habitáculo",
    endHeadline: "No olvides cuándo cambiaste el filtro antipolen",
    image: "log",
    subtitle: "Guarda fecha, kilómetros y tipo de filtro; configura el próximo recordatorio.",
    endSubtitle: "Registra cada cambio del filtro y consulta el historial en CarCare Diary.",
    imageAlt: "Pantalla de CarCare Diary para registrar un cambio del filtro del habitáculo",
  },
  seo: {
    title: "Cuándo cambiar el filtro del habitáculo: señales y plazo | CarCare Diary",
    description: "Descubre cada cuánto cambiar el filtro de habitáculo o polen, qué señales indican obstrucción y cómo registrar el mantenimiento del climatizador.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-cabin-air-filter" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-filtre-habitacle" },
      { hreflang: "de", path: "/de/blog/wann-innenraumfilter-wechseln" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-cabin-air-filter" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whenToReplaceCabinAirFilterEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
