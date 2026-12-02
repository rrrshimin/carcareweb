import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/cuando-cambiar-aceite-transmision";

const faqs = [
  {
    question: "¿Cada cuánto cambiar el aceite de la transmisión?",
    answer: "Depende mucho del modelo y del tipo de caja. Algunas manuales requieren cambios cada 48.000-97.000 km (30.000-60.000 millas). En automáticas hay recomendaciones similares para ciertos vehículos y plazos mucho mayores en otros. Las CVT y de doble embrague tienen exigencias propias. Sigue el manual, no una cifra universal.",
  },
  {
    question: "¿Qué significa «aceite de transmisión de por vida»?",
    answer: "Algunos fabricantes describen determinados fluidos como «de por vida», es decir, sin sustitución programada. Muchos talleres especializados discrepan de esa interpretación y señalan que la vida considerada puede ser diferente de toda la vida útil real del coche. El uso severo acelera el deterioro del líquido. Decidir si hacer un servicio adicional fuera del programa oficial corresponde al propietario junto con un especialista. **No es una promesa universal.**",
  },
  {
    question: "¿Cómo saber si el fluido necesita cambiarse?",
    answer: "Puede haber retrasos al engranar D o R, cambios bruscos, patinamiento, zumbidos, olor a quemado o líquido muy oscuro. Ninguno de estos síntomas demuestra por sí solo que baste con cambiar el aceite: también pueden revelar una avería interna y deben ser evaluados por un profesional.",
  },
  {
    question: "¿Puedo comprobar el aceite de transmisión por mi cuenta?",
    answer: "Algunas automáticas antiguas tienen una varilla de nivel que permite revisar cantidad y aspecto. Muchas cajas modernas son selladas y requieren equipo y procedimiento específicos, a veces con el vehículo elevado. En las manuales suele utilizarse un tapón de llenado o inspección. Consulta el procedimiento exacto del fabricante antes de intervenir.",
  },
  {
    question: "¿Influye la forma de conducir en la duración del fluido?",
    answer: "Sí. Remolcar, transportar cargas, subir puertos, circular con paradas constantes, practicar conducción deportiva o soportar temperaturas extremas eleva la temperatura de la transmisión. El calor degrada antes el aceite y puede justificar intervalos más cortos en el programa de uso severo del fabricante.",
  },
  {
    question: "¿Cómo registro los cambios del líquido de transmisión?",
    answer: "Anota fecha, kilometraje, especificación del fluido y observaciones del servicio. CarCare Diary permite guardar estos datos y programar avisos por tiempo o kilometraje para el siguiente mantenimiento. Es importante conservar el tipo exacto de fluido empleado para evitar incompatibilidades futuras.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Cuándo cambiar el aceite de la transmisión",
  hero: {
    category: "Mantenimiento",
    readTime: "5 min de lectura",
    title: "¿Cuándo hay que cambiar el aceite de la transmisión?",
    lede: "El intervalo de mantenimiento cambia considerablemente según la caja sea **manual, automática, CVT o de doble embrague**, y según el uso sea normal o exigente. Algunos fabricantes indican cambios frecuentes y otros establecen intervalos muy largos. El manual de tu vehículo es el punto de partida. Si aparecen síntomas en la transmisión, debe revisarla un profesional cualificado.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Depende del tipo de transmisión. Muchas cajas manuales tienen intervalos orientativos de **48.000-97.000 km (unas 30.000-60.000 millas)**. En las automáticas hay grandes diferencias entre fabricantes; las CVT y las de doble embrague también tienen requisitos específicos. No utilices un rango genérico para sustituir las indicaciones del manual.",
  },
  blocks: [
    { type: "primaryCta" },
    { type: "heading", text: "Intervalos según el tipo de transmisión" },
    { type: "paragraph", text: "El tipo de caja determina qué fluido se necesita y con qué frecuencia debe revisarse. **No existe un intervalo válido para todos los vehículos**." },
    { type: "subheading", text: "Transmisión manual" },
    { type: "paragraph", text: "**Orientación frecuente: 48.000-97.000 km (30.000-60.000 millas).** Las cajas manuales suelen utilizar aceite para engranajes, distinto del fluido de transmisión automática (ATF). El intervalo depende del fabricante, la formulación y el uso. Remolcar o conducir en circuito puede exigir revisiones más frecuentes." },
    { type: "subheading", text: "Transmisión automática (ATF)" },
    { type: "paragraph", text: "**Intervalo: muy variable; consultar el manual.** Algunos fabricantes indican cambios cada 48.000-97.000 km (30.000-60.000 millas) en condiciones normales. Otros anuncian fluidos de larga duración o «de por vida». Esa etiqueta **no es una promesa universal**: el uso exigente puede acortar la vida útil del fluido. Remolcar, circular continuamente en ciudad o conducir con calor intenso suele acelerar el deterioro." },
    { type: "subheading", text: "Transmisión CVT (variador continuo)" },
    { type: "paragraph", text: "**Orientación en algunos modelos: 48.000-97.000 km (30.000-60.000 millas).** El fluido CVT tiene una formulación particular y **no se puede sustituir sin más por ATF convencional**. Tanto el intervalo como la especificación dependen del fabricante. Usar un líquido incorrecto puede dañar la caja." },
    { type: "subheading", text: "Transmisión de doble embrague (DCT/DSG)" },
    { type: "paragraph", text: "**Intervalo: el especificado por el fabricante.** Algunas cajas emplean embragues húmedos que requieren cambios periódicos de fluido, mientras que otras tienen embragues secos. Comprueba el procedimiento y el líquido exactos para tu modelo." },
    {
      type: "callout",
      tone: "warning",
      title: "Importante",
      body: "El ATF, el fluido CVT y el de las cajas DCT/DSG **no son intercambiables**. Utiliza únicamente el líquido especificado por el fabricante. Un fluido inadecuado puede dañar determinados tipos de caja.",
    },
    { type: "heading", text: "Señales de que el aceite o la transmisión necesitan atención" },
    { type: "paragraph", text: "Los síntomas siguientes pueden deberse a líquido degradado, bajo nivel o una avería mecánica. **No retrases una revisión profesional si aparecen**." },
    { type: "subheading", text: "Retraso al pasar de P a D o R" },
    { type: "paragraph", text: "Una pausa anormal antes de que la caja engrane la marcha al seleccionar avance o marcha atrás puede indicar pérdida de presión, poco fluido o degradación de este." },
    { type: "subheading", text: "Cambios bruscos o tirones entre marchas" },
    { type: "paragraph", text: "La lubricación y la presión hidráulica influyen en la suavidad de una caja automática. Un líquido deteriorado puede contribuir a tirones, especialmente bajo carga, pero no es la única causa posible." },
    { type: "subheading", text: "Patinamiento o pérdida momentánea de transmisión de potencia" },
    { type: "paragraph", text: "Si el coche parece quedarse sin tracción durante un instante o la caja busca continuamente una relación, el síntoma es serio y necesita diagnóstico pronto." },
    { type: "subheading", text: "Zumbidos, silbidos o ruidos de rozamiento" },
    { type: "paragraph", text: "Sonidos inusuales procedentes de la transmisión, sobre todo al acelerar o cambiar de marcha, pueden relacionarse con desgaste interno o problemas de lubricación." },
    { type: "subheading", text: "Olor a quemado en la zona de la caja" },
    { type: "paragraph", text: "El fluido sobrecalentado o muy degradado puede desprender un olor característico. También puede señalar un sobrecalentamiento de la transmisión." },
    { type: "subheading", text: "Líquido muy oscuro o con olor a quemado" },
    { type: "paragraph", text: "El ATF nuevo suele ser rojizo o rosado y relativamente transparente, aunque su aspecto varía por producto. Si aparece opaco, marrón muy oscuro o con olor a quemado, es motivo de revisión." },
    { type: "heading", text: "Qué puede ocurrir si se retrasa el mantenimiento" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Pérdida de capacidad lubricante y de disipación del calor, con más desgaste interno.",
        "Desgaste acelerado de embragues y bandas de fricción.",
        "Formación de depósitos y barnices en el cuerpo de válvulas y otros componentes.",
        "Sobrecalentamiento de la caja con uso intenso.",
        "Avería mecánica que obligue a reparar o sustituir la transmisión, una de las reparaciones más costosas del coche.",
      ],
    },
    {
      type: "callout",
      tone: "warning",
      title: "Atención",
      body: "Cambiar el líquido **no repara por sí solo** un problema mecánico ya existente. Si hay patinamiento, tirones importantes o pérdida de tracción, solicita un diagnóstico.",
    },
    { type: "heading", text: "Cómo registrar los cambios de aceite de transmisión" },
    { type: "paragraph", text: "CarCare Diary permite conservar la fecha, el kilometraje, los detalles del fluido y un recordatorio para la próxima revisión. Registra:" },
    {
      type: "list",
      variant: "check",
      items: [
        "Fecha del servicio.",
        "Kilometraje del vehículo.",
        "Tipo y especificación exacta del fluido, según el fabricante.",
        "Tipo de transmisión atendida, si es pertinente.",
        "Estado del líquido y observaciones del taller.",
      ],
    },
    { type: "paragraph", text: "La especificación es especialmente importante: **un fluido inadecuado puede dañar determinados tipos de caja**." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Seguimiento del mantenimiento", href: "/es/app-mantenimiento-coche" },
        { label: "Historial de servicios", href: "/es/app-historial-mantenimiento-coche" },
        { label: "Cambio de aceite del motor", href: "/es/blog/cuando-cambiar-aceite-motor" },
        { label: "Líquido de frenos", href: "/es/blog/cuando-cambiar-liquido-frenos" },
        { label: "Plan por kilometraje", href: "/es/blog/mantenimiento-coche-por-kilometros" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "cuando-cambiar-aceite-transmision",
  cta: {
    kind: "interval",
    headline: "Registra los cambios del aceite de transmisión",
    endHeadline: "Conserva el historial de mantenimiento de la transmisión",
    image: "log",
    subtitle: "Guarda cada servicio con kilometraje, especificación de fluido y próxima fecha prevista.",
    endSubtitle: "Guarda cada servicio con kilometraje, especificación de fluido y próxima fecha prevista.",
    imageAlt: "Pantalla de CarCare Diary para registrar un cambio de aceite de transmisión",
  },
  seo: {
    title: "Cuándo cambiar el aceite de la transmisión: señales y plazos | CarCare Diary",
    description: "Conoce los intervalos del aceite de transmisión manual, automática, CVT y DSG, las señales de desgaste y cómo registrar cada cambio.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-change-transmission-fluid" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-huile-boite-vitesses" },
      { hreflang: "de", path: "/de/blog/wann-getriebeoel-wechseln" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-change-transmission-fluid" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whenToChangeTransmissionFluidEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
