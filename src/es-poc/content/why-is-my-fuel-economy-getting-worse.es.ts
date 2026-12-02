import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/por-que-coche-consume-mas-combustible";

const faqs = [
  {
    question: "¿Cuánto puede afectar la presión de los neumáticos al consumo?",
    answer: "Según el vehículo y las condiciones, circular con presiones significativamente inferiores a las recomendadas puede aumentar el consumo. Como orientación variable, no como garantía universal, se cita a menudo un **0,5-3 % por cada 0,7 bar (10 psi)** por debajo de la presión recomendada. Comprueba y corrige la presión en frío.",
  },
  {
    question: "¿Un filtro de aire sucio puede hacer que el coche gaste más?",
    answer: "Sí, especialmente si está muy obstruido. En vehículos antiguos con carburador suele influir más directamente; en motores modernos con inyección electrónica el sistema puede compensar parte de la restricción. Sigue siendo razonable revisarlo si no se ha sustituido en mucho tiempo.",
  },
  {
    question: "¿Las bujías gastadas aumentan el consumo?",
    answer: "Pueden hacerlo. Una chispa deficiente causa fallos de encendido y combustión incompleta. Si las bujías están vencidas según el programa de mantenimiento, comprobarlas es una medida lógica al investigar la pérdida de eficiencia.",
  },
  {
    question: "¿Es normal consumir más en invierno?",
    answer: "Sí. El motor tarda más en calentarse, pueden bajar las presiones de los neumáticos, muchos trayectos son cortos y algunas mezclas de combustible tienen características diferentes. Por eso el gasto suele variar entre estaciones.",
  },
  {
    question: "¿Debo preocuparme si el consumo aumenta de repente?",
    answer: "Sí, sobre todo si se acompaña de testigo del motor, tirones, ralentí irregular o pérdida de potencia. Puede existir un sensor defectuoso, un problema de inyección o de emisiones. Una lectura de códigos OBD ayuda a orientar el diagnóstico.",
  },
  {
    question: "¿Cómo puedo seguir el consumo a lo largo del tiempo?",
    answer: "Anota las fechas de repostaje, los litros y el cuentakilómetros para calcular l/100 km. Compara varios depósitos y condiciones similares. Mantén también el historial de mantenimiento en CarCare Diary para consultar qué intervenciones se realizaron antes de cualquier cambio.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Aumento del consumo de combustible",
  hero: {
    category: "Diagnóstico de problemas",
    readTime: "5 min de lectura",
    title: "¿Por qué mi coche gasta más combustible que antes?",
    lede: "Si el consumo aumenta, no siempre significa que el motor tenga una avería. La **presión de los neumáticos, el estado del mantenimiento, la temperatura exterior, el aire acondicionado, la carga y la forma de conducir** influyen en el gasto. Sin embargo, una subida repentina acompañada de un testigo del motor o de tirones sí merece una comprobación específica.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Entre las causas relacionadas con el mantenimiento están **neumáticos poco inflados, filtro de aire muy sucio, bujías gastadas, aceite inadecuado o deteriorado, filtro de combustible obstruido, frenos que rozan y alineación incorrecta**. El frío, los trayectos cortos, el aire acondicionado y una conducción agresiva también elevan el consumo. Un empeoramiento brusco con el testigo del motor justifica una lectura de códigos de avería en el taller.",
  },
  blocks: [
    { type: "primaryCta" },
    { type: "heading", text: "Problemas de mantenimiento que pueden aumentar el consumo" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Presión insuficiente en los neumáticos:** aumenta la resistencia a la rodadura y obliga al motor a gastar más energía para mantener la velocidad. Es una de las comprobaciones más sencillas.",
        "**Filtro de aire del motor obstruido:** reduce la entrada de aire. En motores antiguos con carburador, el impacto suele ser mayor; en coches modernos con inyección y gestión electrónica es menos directo, salvo obstrucción grave.",
        "**Bujías desgastadas:** pueden causar fallos de encendido y una combustión incompleta, además de ralentí irregular o pérdida de potencia.",
        "**Aceite de motor incorrecto o degradado:** una viscosidad fuera de la especificación o un mantenimiento retrasado pueden aumentar la fricción. Sigue siempre la recomendación del fabricante.",
        "**Filtro de combustible obstruido:** puede restringir el caudal y causar falta de potencia o vacilaciones. Su relación exacta con el consumo depende del sistema de alimentación.",
        "**Alineación incorrecta o frenos que rozan:** las ruedas desalineadas ofrecen resistencia adicional, y una pinza agarrotada mantiene una rueda parcialmente frenada. Ambos problemas pueden aumentar el consumo.",
      ],
    },
    { type: "heading", text: "Otros factores que afectan al consumo" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Tiempo frío:** el motor tarda más en alcanzar su temperatura eficiente. Los trayectos cortos en invierno pueden consumir mucho más por kilómetro.",
        "**Aire acondicionado:** el compresor requiere energía adicional del motor, especialmente perceptible en circulación urbana o a baja velocidad.",
        "**Baca y carga:** una baca aumenta la resistencia aerodinámica incluso vacía. El peso extra también aumenta el gasto, sobre todo con paradas frecuentes.",
        "**Hábitos de conducción:** aceleraciones fuertes, velocidad elevada, frenadas repetidas y trayectos cortos reducen la eficiencia.",
        "**Tipo o calidad del combustible:** usar combustible fuera de la especificación del fabricante o distintas mezclas puede alterar el rendimiento en algunos motores.",
        "**Averías de gestión del motor y emisiones:** un sensor de oxígeno, caudalímetro u otro componente defectuoso puede alterar la mezcla. Si aparece el testigo del motor, conviene comprobar los códigos mediante diagnóstico OBD. CarCare Diary **no lee códigos OBD**.",
      ],
    },
    { type: "heading", text: "Qué comprobar primero" },
    {
      type: "list",
      variant: "steps",
      items: [
        "Compara el consumo durante varias recargas y recorridos similares; una sola cifra puede engañar.",
        "Comprueba presión de neumáticos en frío según la etiqueta del coche.",
        "Revisa cuándo se cambiaron aceite, filtros y bujías.",
        "Piensa si han cambiado el clima, las rutas, los trayectos, la carga o el uso del aire acondicionado.",
        "Si el aumento es repentino o hay fallos del motor, pide una lectura de códigos y una inspección.",
      ],
    },
    { type: "heading", text: "Qué revela el historial de mantenimiento" },
    { type: "paragraph", text: "Las fechas y kilometrajes de filtros, aceite, bujías, neumáticos, alineaciones y frenos ayudan a detectar si el consumo empezó a aumentar antes o después de un servicio. Una cronología clara puede evitar repetir intervenciones que ya se han realizado." },
    { type: "heading", text: "Cómo seguir el consumo y el mantenimiento" },
    { type: "paragraph", text: "Para calcular el consumo real, anota litros repostados y kilómetros recorridos durante varios depósitos y calcula **litros por cada 100 km**. Guarda por separado los trabajos de mantenimiento, fechas y kilometraje en CarCare Diary para relacionarlos con los cambios observados. **CarCare Diary no calcula automáticamente el consumo ni registra repostajes.**" },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Presión de neumáticos", href: "/es/blog/cuando-revisar-presion-neumaticos" },
        { label: "Filtro de aire del motor", href: "/es/blog/cuando-cambiar-filtro-aire-motor" },
        { label: "Cuándo cambiar las bujías", href: "/es/blog/cuando-cambiar-bujias-coche" },
        { label: "Alineación de ruedas", href: "/es/blog/cuando-hacer-alineacion-ruedas" },
        { label: "Registrar mantenimiento", href: "/es/blog/como-registrar-mantenimiento-coche" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "por-que-coche-consume-mas-combustible",
  cta: {
    kind: "records",
    headline: "Lleva al día las revisiones que afectan a tu coche",
    endHeadline: "Relaciona tus observaciones con el historial de mantenimiento",
    image: "log",
    subtitle: "Guarda filtros, bujías, presión y kilometraje; el consumo se calcula aparte.",
    endSubtitle: "Consulta el historial de cada vehículo en CarCare Diary.",
    imageAlt: "Pantalla de CarCare Diary para registrar el mantenimiento del coche",
  },
  seo: {
    title: "Por qué mi coche consume más combustible | CarCare Diary",
    description: "¿Ha aumentado el consumo de gasolina o diésel? Revisa neumáticos, filtros, bujías, frenos, conducción y posibles averías.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/why-is-my-fuel-economy-getting-worse" },
      { hreflang: "fr", path: "/fr/blog/pourquoi-voiture-consomme-plus-carburant" },
      { hreflang: "de", path: "/de/blog/auto-verbraucht-mehr-sprit-ursachen" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/why-is-my-fuel-economy-getting-worse" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whyIsMyFuelEconomyGettingWorseEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
