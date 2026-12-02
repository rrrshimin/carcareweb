import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/mantenimiento-coche-por-kilometros";

const faqs = [
  {
    question: "¿Sirve una tabla de mantenimiento por kilómetros para todos los coches?",
    answer: "No. Es una referencia general, pero cada fabricante publica un calendario específico para el motor, la transmisión y el sistema de tracción. También influye el tipo de conducción: ciudad, carretera, remolque, calor o frío extremos. El manual del vehículo debe ser la fuente principal.",
  },
  {
    question: "¿Debo seguir los kilómetros o el tiempo?",
    answer: "Ambos. En muchos servicios se aplica el límite de tiempo o de distancia que se alcance primero. Por ejemplo, si el aceite debe cambiarse cada 12.000 km (7.500 millas) o 12 meses y conduces poco, prevalece el plazo anual. En la correa de distribución es especialmente importante la antigüedad de la goma.",
  },
  {
    question: "¿Necesita otro calendario un coche usado en condiciones severas?",
    answer: "Sí. Los fabricantes suelen considerar uso severo remolcar, llevar mucha carga, circular fuera de carretera, hacer trayectos menores de 8 km (5 millas), sufrir tráfico urbano intenso, temperaturas extremas o mucho polvo. En esas condiciones varios intervalos deben acortarse, a veces bastante. Consulta el calendario de uso severo del manual.",
  },
  {
    question: "¿Cómo sé cuándo hay que cambiar las pastillas de freno?",
    answer: "Revísalas periódicamente y decide según el grosor medido, no solo por kilometraje. Muchas llevan un avisador metálico que chirría cuando están gastadas; algunos vehículos tienen sensores electrónicos y muestran un aviso. Un mecánico puede medir el material restante durante una revisión.",
  },
  {
    question: "¿Cuál es la mejor forma de controlar el calendario de mantenimiento?",
    answer: "Registrar cada trabajo en cuanto se realiza, con fecha y kilometraje, y configurar recordatorios para el siguiente plazo. Guardar qué se hizo y quién lo hizo también ayuda al vender el coche: un historial documentado demuestra los mantenimientos realizados.",
  },
  {
    question: "¿Puedo retrasar un servicio si el coche parece funcionar bien?",
    answer: "No es una forma fiable de decidir. Algunos trabajos atrasados causan síntomas, pero otros, como una correa de distribución, pueden fallar sin avisar y provocar daños graves. Seguir el calendario ayuda a prevenir averías antes de que aparezcan.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Mantenimiento del coche por kilometraje",
  hero: {
    category: "Referencia",
    readTime: "6 min de lectura",
    title: "Tabla de mantenimiento del coche por kilometraje",
    lede: "Mantener el coche al día es más sencillo cuando sabes qué tareas corresponden a cada rango de kilómetros. Esta referencia reúne los servicios más habituales, desde cambios de aceite hasta trabajos que pueden superar los 100.000 km, como la sustitución de bujías o de la correa de distribución. Los intervalos reales dependen del vehículo, el motor, los líquidos y el fabricante. Utiliza la tabla como orientación: el manual de tu coche siempre tiene prioridad.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Entre los intervalos habituales por distancia se citan cambios de aceite cada **8.000-12.000 km (aprox. 5.000-7.500 millas)**, filtros cada **24.000-48.000 km (aprox. 15.000-30.000 millas)**, distintos líquidos cada **48.000-97.000 km (aprox. 30.000-60.000 millas)** y, según el vehículo, bujías o correa de distribución entre **97.000-161.000 km (aprox. 60.000-100.000 millas)**. El manual indica qué corresponde exactamente a tu motor.",
    footnote: "Estos rangos son generales, no un calendario aplicable a todos los coches.",
  },
  blocks: [
    { type: "primaryCta" },
    { type: "heading", text: "Cómo utilizar esta tabla de mantenimiento" },
    { type: "paragraph", text: "Agrupa los trabajos frecuentes por distancia aproximada. No son reglas universales: el calendario oficial del modelo y las condiciones de uso pueden indicar otra cosa." },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Los intervalos son orientativos y muchos vehículos utilizan puntos de mantenimiento distintos.",
        "Si el fabricante fija un límite por kilómetros **o por tiempo**, se aplica el que se alcance primero.",
        "El uso severo suele requerir intervalos más cortos.",
        "La correa de distribución es un componente crítico: comprueba primero si el coche lleva correa o cadena.",
      ],
    },
    { type: "heading", text: "Tabla de mantenimiento por kilometraje" },
    {
      type: "table",
      headers: ["Intervalo orientativo", "Elemento", "Qué revisar o tener en cuenta"],
      rows: [
        ["Cada **8.000-12.000 km (5.000-7.500 millas)**", "Aceite del motor y filtro", "Depende del tipo de aceite, el diseño del motor y las condiciones de conducción. Consulta el manual."],
        ["Cada **8.000-12.000 km (5.000-7.500 millas)**", "Rotación de neumáticos", "Algunos fabricantes recomiendan rotarlos con cada cambio de aceite o cada 8.000-12.000 km (5.000-7.500 millas). Comprueba si se permite y qué patrón corresponde."],
        ["Cada **8.000-12.000 km (5.000-7.500 millas)**", "Presión de neumáticos, niveles y luces", "Revisiones rápidas, especialmente importantes para seguridad, consumo y desgaste de neumáticos."],
        ["Cada **19.000-24.000 km (12.000-15.000 millas)**", "Inspección del filtro de aire del motor", "Es habitual hablar de sustitución entre 24.000 y 48.000 km (15.000-30.000 millas), pero el polvo exige revisiones más frecuentes. Cambiar si está sucio o cuando lo indique el manual."],
        ["Cada **19.000-24.000 km (12.000-15.000 millas)**", "Inspección del filtro del habitáculo", "Suele revisarse en intervalos parecidos a los del filtro de motor. Influye en el caudal de ventilación y la calidad del aire interior."],
        ["Cada **19.000-24.000 km (12.000-15.000 millas)**", "Inspección visual de frenos", "Revisar grosor de pastillas, estado de discos y nivel de líquido. Permite detectar problemas antes de que avancen."],
        ["Cada **40.000-80.000 km (25.000-50.000 millas)**", "Revisión y posible sustitución de pastillas", "La duración depende de cómo se conduce, el peso y el tipo de freno. Cambiar según el grosor medido, no solo por distancia."],
        ["Cada **40.000-80.000 km (25.000-50.000 millas)**", "Evaluación del estado de los neumáticos", "Comprobar profundidad del dibujo, compuesto y desgaste. Muchos neumáticos llevan indicadores integrados."],
        ["Cada **48.000-97.000 km (30.000-60.000 millas)**", "Líquido de frenos", "Muchos fabricantes lo sustituyen cada dos años o según otro intervalo. Absorbe humedad con el tiempo y reduce su punto de ebullición."],
        ["Cada **48.000-97.000 km (30.000-60.000 millas)**", "Refrigerante o anticongelante", "Varía mucho según el tipo. Los líquidos de larga duración pueden tener calendarios distintos de los convencionales."],
        ["Cada **48.000-97.000 km (30.000-60.000 millas)**", "Aceite de transmisión", "Depende de si es manual, automática, CVT o de doble embrague, y de las condiciones de uso. El uso severo puede requerir cambios más frecuentes."],
        ["Cada **48.000-97.000 km (30.000-60.000 millas)**", "Líquido de dirección asistida (hidráulica)", "Algunos fabricantes indican un cambio programado; otros no. Consulta la documentación específica."],
        ["Cada **97.000-161.000 km (60.000-100.000 millas)**", "Bujías", "Depende del material: las de cobre pueden rondar 48.000 km (30.000 millas); las de platino, 97.000 km (60.000 millas); las de iridio o doble platino, 161.000 km (100.000 millas) o más. Usa el tipo y plazo especificados por el fabricante."],
        ["Cada **97.000-161.000 km (60.000-100.000 millas)**", "Correa de distribución, si existe", "Solo para motores con correa; muchos modernos utilizan cadena. También puede tener un límite por edad, a menudo 5-7 años. **Es un mantenimiento crítico.**"],
        ["Cada **97.000-161.000 km (60.000-100.000 millas)**", "Mangueras del refrigerante y correas auxiliares", "Inspeccionar grietas, abultamientos o deterioro; sustituir componentes dañados independientemente del kilometraje."],
      ],
    },
    { type: "heading", text: "Por qué los kilómetros no lo explican todo" },
    { type: "paragraph", text: "La distancia recorrida es una referencia útil para el desgaste, pero hay factores igual de importantes." },
    { type: "subheading", text: "Antigüedad y tiempo" },
    { type: "paragraph", text: "La goma de correas, mangueras y juntas, así como el refrigerante y el líquido de frenos, se degradan aunque el vehículo circule poco. Un coche con poco kilometraje también necesita mantenimiento por fecha." },
    { type: "subheading", text: "Condiciones de conducción" },
    { type: "paragraph", text: "Remolcar, conducir en montaña, soportar temperaturas extremas, hacer recorridos muy cortos o circular continuamente con paradas y arranques puede producir más desgaste que recorrer kilómetros por autopista. Muchos fabricantes tienen un calendario para uso severo." },
    { type: "subheading", text: "Tipo de líquido" },
    { type: "paragraph", text: "El aceite convencional y el sintético no tienen los mismos intervalos. Tampoco el refrigerante convencional y el de larga duración. El aceite para una transmisión CVT tiene especificaciones distintas al de otras cajas automáticas. El producto utilizado condiciona cuándo debe cambiarse." },
    { type: "subheading", text: "Diseño del vehículo y del motor" },
    { type: "paragraph", text: "Un coche antiguo que utiliza bujías de cobre puede necesitar servicios muy diferentes de los de un motor moderno con bujías de iridio y una transmisión sellada. No existe un calendario universal." },
    { type: "heading", text: "Lleva un registro de lo que realmente has hecho" },
    { type: "paragraph", text: "La tabla te orienta sobre **cuándo revisar un componente**; el historial indica **cuándo se realizó efectivamente el trabajo**. Ambos son útiles: uno establece el objetivo y el otro permite comprobar si se ha cumplido." },
    { type: "paragraph", text: "En CarCare Diary puedes guardar cada mantenimiento con fecha, kilometraje y notas, crear recordatorios por fecha o distancia y consultar un historial separado para cada vehículo. Gestionar varios vehículos depende del plan contratado." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Cuándo cambiar el aceite del motor", href: "/es/blog/cuando-cambiar-aceite-motor" },
        { label: "Cuándo cambiar el líquido refrigerante", href: "/es/blog/cuando-cambiar-liquido-refrigerante" },
        { label: "Cuándo cambiar las pastillas de freno", href: "/es/blog/cuando-cambiar-pastillas-freno" },
        { label: "Cuándo cambiar el líquido de frenos", href: "/blog/when-to-change-brake-fluid" },
        { label: "Cuándo cambiar el aceite de transmisión", href: "/blog/when-to-change-transmission-fluid" },
        { label: "Cuándo sustituir el filtro del habitáculo", href: "/blog/when-to-replace-cabin-air-filter" },
        { label: "Cuándo sustituir el filtro de aire del motor", href: "/blog/when-to-replace-engine-air-filter" },
        { label: "Cuándo sustituir las bujías", href: "/blog/when-to-replace-spark-plugs" },
        { label: "Cuándo sustituir la correa de distribución", href: "/blog/when-to-replace-timing-belt" },
        { label: "Cuándo rotar los neumáticos", href: "/blog/when-to-rotate-tires" },
      ],
    },
    {
      type: "links",
      intro: "También:",
      links: [
        { label: "App de mantenimiento del coche", href: "/es/app-mantenimiento-coche" },
        { label: "App de historial de revisiones", href: "/es/app-historial-mantenimiento-coche" },
        { label: "Recordatorios de mantenimiento", href: "/es/recordatorios-mantenimiento-coche" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "mantenimiento-coche-por-kilometros",
  cta: {
    kind: "interval",
    headline: "Todo tu calendario de mantenimiento en una sola app",
    endHeadline: "Registra cada mantenimiento por fecha y kilometraje",
    image: "log",
    subtitle: "Convierte cada revisión en un registro con fecha, kilometraje y notas, y recibe recordatorios de las próximas tareas.",
    endSubtitle: "Guarda las revisiones, controla el kilometraje y consulta el historial del coche desde el móvil.",
    imageAlt: "Pantalla de CarCare Diary para añadir un registro de mantenimiento",
  },
  seo: {
    title: "Mantenimiento del coche por kilómetros: tabla e intervalos | CarCare Diary",
    description: "Consulta una tabla orientativa de mantenimiento por kilometraje: aceite, neumáticos, filtros, frenos, líquidos, bujías y correa de distribución.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/car-maintenance-schedule-by-mileage" },
      { hreflang: "fr", path: "/fr/blog/tableau-entretien-voiture-kilometrage" },
      { hreflang: "de", path: "/de/blog/auto-wartungsplan-kilometer" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/car-maintenance-schedule-by-mileage" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const carMaintenanceScheduleByMileageEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
