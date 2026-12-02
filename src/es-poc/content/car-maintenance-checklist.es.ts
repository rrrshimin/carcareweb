import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/lista-mantenimiento-coche";

const faqs = [
  {
    question: "¿Qué debe incluir una lista de mantenimiento del coche?",
    answer: "Aceite del motor y filtro, neumáticos (presión y dibujo), frenos, refrigerante y otros líquidos, batería, filtros de aire y habitáculo, luces y limpiaparabrisas. Los intervalos exactos dependen del modelo y de cómo se conduce. El manual es la referencia principal.",
  },
  {
    question: "¿Cada cuánto revisar los componentes del coche?",
    answer: "La presión de los neumáticos y el lavaparabrisas merecen una comprobación mensual. El aceite, la rotación de neumáticos y los frenos suelen revisarse según intervalos de 3-6 meses o por kilometraje. Otros servicios, como bujías, refrigerante y distribución, pueden tener plazos de varios años según el fabricante. Sigue el manual específico.",
  },
  {
    question: "¿Conviene guardar un historial del mantenimiento?",
    answer: "Sí. Permite saber qué se hizo y cuándo, cumplir el calendario y disponer de información útil al vender el vehículo. Incluso un registro básico de servicio, fecha y kilometraje es mucho mejor que depender de la memoria.",
  },
  {
    question: "¿Se puede llevar la lista de mantenimiento en formato digital?",
    answer: "Sí. Aplicaciones como CarCare Diary permiten registrar intervenciones con fecha, kilometraje, especificaciones y notas. Con cada entrada se construye un historial que puedes consultar o compartir cuando haga falta.",
  },
  {
    question: "¿Ayuda una lista de mantenimiento al vender el coche?",
    answer: "Sí. Mostrar un historial documentado y consistente puede transmitir confianza a un comprador. Reduce las dudas sobre los cuidados del vehículo y facilita la conversación sobre su estado.",
  },
  {
    question: "¿CarCare Diary es gratis?",
    answer: "La aplicación tiene un plan gratuito para un vehículo que incluye registros de mantenimiento, seguimiento de kilometraje y un historial compartible. Los planes de pago permiten añadir más vehículos y acceder a funciones adicionales.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Lista de mantenimiento del coche",
  hero: {
    category: "Mantenimiento",
    readTime: "6 min de lectura",
    title: "Lista de mantenimiento del coche",
    lede: "Una lista de mantenimiento debe incluir aceite del motor, neumáticos, frenos, líquidos, batería, filtros, luces y limpiaparabrisas. Cada elemento tiene su propio intervalo. Aquí encontrarás la lista completa por categorías, orientaciones sobre cuándo revisarlas y qué datos guardar después de cada servicio.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  blocks: [
    { type: "heading", text: "Lista de mantenimiento por categorías" },
    { type: "paragraph", text: "Esta es una lista organizada por sistemas. Cada vehículo es diferente: utiliza los intervalos como referencia inicial y el manual del fabricante como autoridad para tu modelo." },
    {
      type: "cardGrid",
      cols: 2,
      cards: [
        {
          title: "Aceite del motor y filtro",
          badge: "Cada 8.000-16.000 km o 3-6 meses",
          items: [
            "Comprobar el nivel y el estado del aceite una vez al mes.",
            "Cambiar aceite y filtro según el calendario del vehículo.",
            "Revisar si hay fugas de aceite debajo del coche.",
            "Comprobar el estado de la tapa de llenado y de la junta de la varilla.",
          ],
        },
        {
          title: "Neumáticos",
          badge: "Revisión mensual y rotación cada 8.000-12.000 km, si el fabricante la permite",
          items: [
            "Comprobar la presión, incluida la rueda de repuesto.",
            "Medir la profundidad del dibujo; en muchos países el mínimo general es de 1,6 mm, pero pueden aplicarse requisitos adicionales.",
            "Rotar los neumáticos para igualar el desgaste cuando corresponda.",
            "Revisar cortes en los flancos, bultos y desgaste desigual.",
            "Comprobar el equilibrado si aparecen vibraciones.",
          ],
        },
        {
          title: "Frenos",
          badge: "Revisión visual cada 6 meses e inspección completa anual",
          items: [
            "Comprobar el grosor de las pastillas; con menos de unos 3 mm, planificar su sustitución según las indicaciones del fabricante o taller.",
            "Inspeccionar discos por desgaste o rayaduras.",
            "Comprobar el nivel y el estado del líquido de frenos.",
            "Prestar atención a chirridos, raspados y pulsaciones al frenar.",
            "Sustituir el líquido de frenos según el manual; dos años es un intervalo frecuente.",
          ],
        },
        {
          title: "Líquidos",
          badge: "Comprobar niveles cada mes; sustituir según el calendario",
          items: [
            "Refrigerante: nivel y estado; algunas formulaciones tienen intervalos orientativos de 2-4 años, otras duran más.",
            "Aceite de transmisión: comprobar nivel y aspecto cuando el diseño permita hacerlo.",
            "Líquido de dirección asistida: comprobar nivel si el sistema es hidráulico.",
            "Líquido lavaparabrisas: rellenar cuando sea necesario.",
            "Aceite de diferencial y caja de transferencia en vehículos 4x4/AWD, según especificación.",
          ],
        },
        {
          title: "Batería y sistema eléctrico",
          badge: "Prueba de batería una vez al año",
          items: [
            "Revisar si hay corrosión en los bornes.",
            "Comprobar el estado de la batería; muchos talleres realizan esta prueba.",
            "Verificar faros, luces traseras e intermitentes.",
            "Revisar los fusibles si deja de funcionar un componente eléctrico.",
          ],
        },
        {
          title: "Filtros",
          badge: "Filtro de aire del motor cada 24.000-48.000 km; filtro del habitáculo cada 19.000-24.000 km",
          items: [
            "Cambiar el filtro de aire del motor si está obstruido o muy sucio.",
            "Sustituir el filtro del habitáculo según el calendario o su estado.",
            "Revisar el filtro de combustible en los vehículos donde se pueda sustituir.",
          ],
        },
        {
          title: "Limpiaparabrisas y visibilidad",
          badge: "Inspeccionar cada 6 meses y sustituir anualmente o cuando dejen marcas",
          items: [
            "Revisar las escobillas y cambiarlas si dejan franjas o no limpian bien.",
            "Limpiar periódicamente las gomas con un paño húmedo.",
            "Comprobar si el parabrisas tiene impactos o grietas.",
            "Verificar el limpiaparabrisas trasero, cuando exista.",
          ],
        },
        {
          title: "Mantenimientos de intervalos largos",
          badge: "Entre 48.000 y 160.000 km, según vehículo y componente",
          items: [
            "Sustitución de bujías, según el manual.",
            "Revisión y sustitución de la correa de distribución, cuando exista: servicio crítico, consultar límites por tiempo y kilometraje.",
            "Limpieza y renovación del refrigerante cuando corresponda.",
            "Cambio del aceite de transmisión según especificación.",
            "Revisión de la correa auxiliar o de accesorios.",
            "Inspección de suspensión y dirección.",
          ],
        },
      ],
    },
    {
      type: "callout",
      tone: "warning",
      title: "Importante",
      body: "Los intervalos anteriores son generales. Consulta siempre el calendario oficial de tu coche, especialmente para la correa de distribución, cuyos límites varían mucho entre modelos.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Cada cuánto revisar la lista" },
    { type: "paragraph", text: "Agrupa las tareas para convertir la revisión en un hábito sencillo: controles mensuales, mantenimiento cada 3-6 meses, inspección anual y tareas menos frecuentes cada 2-4 años. Puedes asociar las comprobaciones mensuales a algo que ya haces, como repostar." },
    { type: "subheading", text: "Cada mes" },
    { type: "paragraph", text: "*Comprobaciones visuales de menos de cinco minutos.*" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Presión de los neumáticos.",
        "Nivel de aceite del motor.",
        "Líquido lavaparabrisas.",
        "Funcionamiento de las luces.",
      ],
    },
    { type: "subheading", text: "Cada 3-6 meses" },
    { type: "paragraph", text: "*Suele coincidir con intervalos de revisión o de aceite en algunos vehículos.*" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Aceite y filtro, cuando corresponda según el manual.",
        "Rotación de neumáticos, si procede.",
        "Nivel del líquido de frenos.",
        "Estado de las escobillas limpiaparabrisas.",
      ],
    },
    { type: "subheading", text: "Una vez al año" },
    { type: "paragraph", text: "*Buena ocasión antes del invierno o de un viaje largo.*" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Inspección completa de frenos.",
        "Prueba de batería.",
        "Revisión de filtros de motor y habitáculo.",
        "Nivel y estado del refrigerante.",
      ],
    },
    { type: "subheading", text: "Cada 2-4 años" },
    { type: "paragraph", text: "*Tareas fáciles de olvidar si no llevas un registro.*" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Renovación del refrigerante, si corresponde a su formulación y al fabricante.",
        "Cambio del líquido de frenos según calendario.",
        "Sustitución de bujías convencionales según especificación.",
        "Revisión de la correa auxiliar.",
      ],
    },
    { type: "paragraph", text: "Programa revisiones completas en momentos fáciles de recordar: antes del invierno, antes de un viaje largo o antes de la inspección periódica. Una referencia estacional suele recordarse mejor que una cifra arbitraria." },
    { type: "heading", text: "Qué registrar después de cada mantenimiento" },
    { type: "paragraph", text: "Guarda cinco datos por intervención: tipo de servicio, fecha, kilometraje, especificaciones y piezas utilizadas, y notas. No hace falta complicarlo: una entrada rápida puede convertirse con el tiempo en un historial útil." },
    {
      type: "list",
      variant: "check",
      items: [
        "**Tipo de mantenimiento:** qué se hizo, por ejemplo cambio de aceite, rotación de neumáticos o sustitución de pastillas.",
        "**Fecha:** cuándo se terminó el trabajo.",
        "**Kilometraje:** lectura del cuentakilómetros al realizarlo.",
        "**Especificaciones y piezas:** viscosidad del aceite, referencia del filtro, marca de neumáticos, tipo de líquido, etc.",
        "**Notas:** observaciones del mecánico, resultados de inspecciones y asuntos a revisar la próxima vez.",
      ],
    },
    { type: "paragraph", text: "Tras unos años de registros consistentes tendrás una cronología fiable de lo que se ha hecho en el coche, algo valioso para compradores, mecánicos y aseguradoras." },
    {
      type: "links",
      intro: "Para profundizar:",
      links: [
        { label: "Registro de mantenimiento del vehículo", href: "/es/registro-mantenimiento-vehiculo" },
        { label: "Historial de mantenimiento del coche", href: "/es/historial-mantenimiento-coche" },
      ],
    },
    { type: "heading", text: "La aplicación: cómo ayuda CarCare Diary" },
    { type: "paragraph", text: "CarCare Diary convierte esta lista en un seguimiento sencillo. Cada registro puede incluir fecha, kilometraje, tipo de servicio, especificaciones y notas. Así se forma un historial organizado por categorías, disponible para consultarlo y compartirlo cuando lo necesites." },
    {
      type: "links",
      intro: "Consulta también:",
      links: [
        { label: "Aplicación de seguimiento de mantenimiento", href: "/es/app-mantenimiento-coche" },
        { label: "Historial de mantenimiento", href: "/es/historial-mantenimiento-coche" },
        { label: "Cómo registrar el mantenimiento", href: "/blog/how-to-track-car-maintenance" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "lista-mantenimiento-coche",
  cta: {
    kind: "checklist",
    headline: "Convierte esta lista en un historial de mantenimiento",
    endHeadline: "Tu lista de mantenimiento y tu historial, en una sola app",
    image: "log",
    subtitle: "Registra cada revisión con fecha, kilometraje y notas, y crea recordatorios para las siguientes tareas.",
    endSubtitle: "Guarda las revisiones, controla el kilometraje y lleva el historial del coche en el móvil.",
    imageAlt: "Pantalla de CarCare Diary para añadir un registro de mantenimiento",
  },
  seo: {
    title: "Lista de mantenimiento del coche: revisión completa | CarCare Diary",
    description: "Lista de mantenimiento del coche por categorías: aceite, frenos, neumáticos, líquidos, batería, filtros y luces. Aprende qué revisar y cada cuánto hacerlo.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/car-maintenance-checklist" },
      { hreflang: "fr", path: "/fr/blog/checklist-entretien-voiture" },
      { hreflang: "de", path: "/de/blog/auto-wartungscheckliste" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/car-maintenance-checklist" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const carMaintenanceChecklistEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
