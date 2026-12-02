import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/que-incluir-historial-mantenimiento-coche";

const faqs = [
  {
    question: "¿Qué debe contener un historial de mantenimiento del coche?",
    answer: "Tipo de trabajo, fecha, kilometraje, piezas y líquidos utilizados con sus especificaciones, y notas sobre incidencias o revisiones pendientes. Cuanto más completo sea cada registro, más útil será el historial a largo plazo.",
  },
  {
    question: "¿Hay que anotar el kilometraje en cada intervención?",
    answer: "Sí. Es uno de los datos más importantes. Sirve para calcular servicios por distancia y saber cuántos kilómetros se han recorrido entre intervenciones. Una fecha sin kilometraje forma una cronología, pero no basta para planificar los intervalos.",
  },
  {
    question: "¿Conviene registrar las piezas y los líquidos utilizados?",
    answer: "Sí, y cuanto más preciso, mejor. Anotar la viscosidad del aceite, la referencia de un filtro o la marca y medida de los neumáticos permite repetir un servicio con la especificación correcta sin volver a averiguarla.",
  },
  {
    question: "¿Puedo llevar un historial de mantenimiento digital?",
    answer: "Sí. Con CarCare Diary puedes registrar cada intervención desde el móvil con fecha, kilometraje, piezas, líquidos y notas. El historial se construye con las entradas, queda organizado por categorías y puede compartirse cuando sea necesario.",
  },
  {
    question: "¿Ayuda un historial de mantenimiento al vender el coche?",
    answer: "Sí. Un registro detallado puede mostrar a un comprador que el vehículo ha recibido un mantenimiento constante. Reduce incertidumbres sobre los trabajos realizados y facilita explicar el estado del coche. CarCare Diary permite compartir el historial mediante un enlace.",
  },
  {
    question: "¿CarCare Diary es gratis?",
    answer: "Tiene un plan gratuito para un vehículo, con registros de mantenimiento, kilometraje y una opción para compartir el historial. Los planes de pago permiten gestionar más vehículos y desbloquear funciones adicionales.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Qué incluir en el historial de mantenimiento",
  hero: {
    category: "Guías",
    readTime: "5 min de lectura",
    title: "Qué debe incluir el historial de mantenimiento de un coche",
    lede: "Cada registro de mantenimiento debería indicar el tipo de servicio, la fecha, el kilometraje, las piezas sustituidas, los líquidos utilizados, las observaciones del taller, quién realizó el trabajo y cualquier revisión pendiente. A continuación explicamos cada campo, mostramos ejemplos y repasamos los detalles que suelen olvidarse.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  blocks: [
    { type: "heading", text: "Por qué importa tener un historial completo" },
    { type: "paragraph", text: "Un historial completo es una relación precisa de qué se hizo en el coche, cuándo y con qué kilometraje. Es exactamente lo que pueden preguntarte un mecánico, un comprador o tú mismo dentro de unos años. La diferencia entre un registro básico y uno completo se nota cuando tienes que averiguar si una revisión está vencida, qué aceite se utilizó o cómo se ha cuidado el vehículo." },
    { type: "paragraph", text: "La mayoría de los conductores guarda algunos datos. Menos personas registran los detalles suficientes. Esta guía explica qué conviene anotar en cada intervención." },
    { type: "primaryCta" },
    { type: "heading", text: "Qué incluir en cada registro de mantenimiento" },
    { type: "paragraph", text: "Para una entrada completa, contempla estos ocho campos. No todos son necesarios en todas las tareas: comprobar la presión de un neumático, por ejemplo, no requiere una lista de piezas. Sin embargo, son la base de cualquier intervención importante." },
    { type: "subheading", text: "1. Tipo de mantenimiento" },
    { type: "paragraph", text: "Describe lo que se hizo con precisión. «Cambio de aceite» es un comienzo; «Cambio de aceite 0W-30 totalmente sintético y filtro Bosch» es mucho más útil. Cuantos más datos tenga la entrada, menos tendrás que reconstruir después." },
    { type: "subheading", text: "2. Fecha" },
    { type: "paragraph", text: "Guarda el día exacto en que se hizo el trabajo. Indicar solo el mes o el año reduce la utilidad del registro. Las fechas precisas permiten calcular plazos y leer la cronología sin dudas." },
    { type: "subheading", text: "3. Kilometraje o lectura del cuentakilómetros" },
    { type: "paragraph", text: "Anota el kilometraje cuando se realizó el mantenimiento. Es esencial para los servicios que se repiten según la distancia. Sin este dato tienes un historial, pero no un calendario de mantenimiento completo." },
    { type: "subheading", text: "4. Piezas sustituidas" },
    { type: "paragraph", text: "Especifica el nombre y, cuando corresponda, la referencia o la marca: filtro, modelo de pastillas, batería, medida y marca de neumáticos. Así evitarás tener que averiguar qué pieza se usó la próxima vez." },
    { type: "subheading", text: "5. Líquidos utilizados" },
    { type: "paragraph", text: "Apunta la viscosidad del aceite, el tipo de refrigerante, la especificación del líquido de frenos o la clase de aceite de transmisión. La compatibilidad es importante; anotar exactamente qué se utilizó ayuda a evitar mezclas o rellenos incorrectos." },
    { type: "subheading", text: "6. Notas y observaciones" },
    { type: "paragraph", text: "Guarda lo que comentó el mecánico, lo que tú observaste o una tarea para la siguiente revisión: pastillas al 40 %, ligera holgura en una junta homocinética, neumáticos que habrá que rotar en 5.000 km. Las notas conservan información que no cabe en los campos estándar." },
    { type: "subheading", text: "7. Quién hizo el trabajo" },
    { type: "paragraph", text: "Incluye el nombre del taller o «hecho por mí» si lo realizaste tú. Esto facilita las consultas sobre garantías, el seguimiento de reparaciones y la trazabilidad al vender el coche." },
    { type: "subheading", text: "8. Trabajos pendientes o recomendados" },
    { type: "paragraph", text: "Si el mecánico indica que pronto habrá que revisar una correa, los frenos o un líquido, deja constancia en el registro. Así no se perderá la recomendación." },
    { type: "heading", text: "Ejemplos de registros de mantenimiento bien documentados" },
    { type: "paragraph", text: "Estos seis ejemplos muestran entradas realistas para servicios habituales. No pretenden ser exhaustivos." },
    {
      type: "cardGrid",
      cols: 2,
      cards: [
        {
          title: "Cambio de aceite",
          items: [
            "**Trabajo:** cambio de aceite del motor y filtro",
            "**Fecha:** 14 de marzo de 2025",
            "**Kilometraje:** 62.400 km",
            "**Aceite:** 0W-30 totalmente sintético, 5 l",
            "**Filtro:** Bosch 3323",
            "**Nota:** próximo cambio a los 70.000 km o dentro de 12 meses",
          ],
        },
        {
          title: "Pastillas de freno delanteras",
          items: [
            "**Trabajo:** sustitución de pastillas delanteras",
            "**Fecha:** 8 de noviembre de 2024",
            "**Kilometraje:** 59.800 km",
            "**Piezas:** Brembo P50037, ambos lados",
            "**Nota:** pastillas traseras aproximadamente al 40 %; revisar en el próximo servicio",
          ],
        },
        {
          title: "Filtro de aire",
          items: [
            "**Trabajo:** sustitución del filtro de aire del motor",
            "**Fecha:** 22 de julio de 2024",
            "**Kilometraje:** 57.100 km",
            "**Filtro:** Mann C2594",
            "**Nota:** también se cambió el filtro del habitáculo",
          ],
        },
        {
          title: "Inspección anual",
          items: [
            "**Trabajo:** inspección periódica del estado del vehículo",
            "**Fecha:** 15 de enero de 2025",
            "**Kilometraje:** 61.500 km",
            "**Resultado:** favorable",
            "**Observación:** escobillas desgastadas, sustituidas el mismo día",
            "**Nota:** desgaste de neumáticos uniforme; sin incidencias en suspensión",
          ],
        },
        {
          title: "Cambio de refrigerante",
          items: [
            "**Trabajo:** vaciado, limpieza y rellenado del circuito de refrigeración",
            "**Fecha:** 3 de abril de 2024",
            "**Kilometraje:** 55.200 km",
            "**Líquido:** refrigerante OAT, mezcla al 50 %, 6 l",
            "**Nota:** prueba de presión realizada; sin fugas detectadas",
          ],
        },
        {
          title: "Rotación de neumáticos",
          items: [
            "**Trabajo:** rotación de neumáticos de delante hacia atrás en patrón cruzado, cuando la configuración lo permite",
            "**Fecha:** 22 de julio de 2024",
            "**Kilometraje:** 57.100 km",
            "**Nota:** desgaste uniforme; dibujo delantero de 5 mm y trasero de 6 mm",
            "**Nota:** presión ajustada a 32 psi (aprox. 2,2 bar) en las cuatro ruedas; usar siempre la presión recomendada para el vehículo",
          ],
        },
      ],
    },
    { type: "heading", text: "Detalles que suelen olvidarse" },
    { type: "paragraph", text: "Estos cinco datos parecen pequeños cuando se hace el mantenimiento, pero merecen unos segundos extra." },
    { type: "subheading", text: "El kilometraje exacto" },
    { type: "paragraph", text: "Mucha gente registra el servicio y olvida la lectura del cuentakilómetros. Sin ella no se puede calcular bien cuándo toca el siguiente intervalo. Incluso una cifra aproximada puede ser mejor que no guardar ninguna." },
    { type: "subheading", text: "Especificaciones del aceite y los líquidos" },
    { type: "paragraph", text: "Poner solo «cambio de aceite» sin anotar viscosidad o marca obliga a consultar la información de nuevo. La compatibilidad es importante y registrar la especificación lleva apenas unos segundos." },
    { type: "subheading", text: "Marca o referencia de la pieza" },
    { type: "paragraph", text: "Si una entrada indica «cambio de pastillas» pero no especifica el modelo, falta un dato útil para el futuro, especialmente si hay cuestiones de compatibilidad." },
    { type: "subheading", text: "Observaciones y recomendaciones" },
    { type: "paragraph", text: "Durante una revisión pueden mencionar una correa desgastada, una rueda con presión baja o una recomendación para la siguiente visita. Si no lo apuntas, lo olvidarás. Un registro sin notas cuenta solo parte de la historia." },
    { type: "subheading", text: "Quién realizó la reparación" },
    { type: "paragraph", text: "Indicar si el trabajo lo hizo un concesionario oficial, un taller independiente o tú mismo ayuda a saber de dónde procede la información, especialmente en consultas posteriores o garantías." },
    { type: "heading", text: "La aplicación: cómo organiza CarCare Diary el historial" },
    { type: "paragraph", text: "CarCare Diary permite registrar el tipo de mantenimiento, fecha, kilometraje, piezas, líquidos y notas por separado para cada vehículo. Las entradas se agrupan por categoría y forman un historial completo que puedes recorrer en la aplicación." },
    { type: "paragraph", text: "Cuando necesitas mostrar los trabajos realizados a un taller o comprador, puedes crear un enlace público al historial compartible. Quien tenga el enlace podrá consultar la información que incluye esa vista, sin necesidad de crear una cuenta." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Cómo registrar el mantenimiento del coche", href: "/blog/how-to-track-car-maintenance" },
        { label: "Cómo organizar los registros de mantenimiento", href: "/blog/how-to-keep-car-service-records-organized" },
        { label: "Historial de mantenimiento", href: "/es/historial-mantenimiento-coche" },
        { label: "App de historial de revisiones", href: "/es/app-historial-mantenimiento-coche" },
        { label: "Registro de mantenimiento", href: "/es/registro-mantenimiento-vehiculo" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "que-incluir-historial-mantenimiento-coche",
  cta: {
    kind: "records",
    headline: "Crea un historial de mantenimiento completo paso a paso",
    endHeadline: "Ten el historial listo para compartir",
    image: "log",
    subtitle: "Registra cada servicio, mantén actualizado el kilometraje y comparte el historial mediante un único enlace.",
    endSubtitle: "Registra las revisiones, controla el kilometraje y lleva el historial de tu coche siempre en el móvil.",
    imageAlt: "Pantalla de CarCare Diary para añadir un registro de mantenimiento",
  },
  seo: {
    title: "Qué incluir en el historial de mantenimiento de un coche | CarCare Diary",
    description: "Descubre qué datos debe contener un historial de mantenimiento: fechas, kilometraje, piezas, líquidos, notas y ejemplos de registros completos.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/what-to-include-in-a-car-service-history" },
      { hreflang: "fr", path: "/fr/blog/que-contient-historique-entretien-voiture" },
      { hreflang: "de", path: "/de/blog/was-gehoert-in-auto-servicehistorie" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/what-to-include-in-a-car-service-history" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whatToIncludeInACarServiceHistoryEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
