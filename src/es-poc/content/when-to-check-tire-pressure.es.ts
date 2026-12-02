import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/cuando-revisar-presion-neumaticos";

const faqs = [
  {
    question: "¿Cada cuánto hay que comprobar la presión de los neumáticos?",
    answer: "Una recomendación habitual es hacerlo al menos una vez al mes y antes de viajes largos. Los neumáticos pierden algo de presión con el tiempo incluso sin pinchazos. La temperatura también influye: la presión baja cuando hace frío y sube cuando hace calor. Las revisiones mensuales permiten detectar problemas antes de que afecten mucho a la conducción o al desgaste.",
  },
  {
    question: "¿Qué significa medir la presión en frío y por qué importa?",
    answer: "Significa medirla cuando los neumáticos no se han calentado por la conducción, normalmente tras al menos tres horas con el coche parado. Al circular, el calor aumenta temporalmente la presión y puede dar una lectura artificialmente alta. Los valores del fabricante se indican para neumáticos fríos; por eso es mejor revisarlos antes del primer trayecto del día.",
  },
  {
    question: "¿A cuántos PSI debo inflar los neumáticos de mi coche?",
    answer: "Consulta la etiqueta del marco de la puerta del conductor o el manual del vehículo. Esa es la referencia correcta, y **no** la presión máxima impresa en el lateral del neumático, que indica su límite y no el valor normal de uso. Las ruedas delanteras y traseras pueden tener presiones recomendadas diferentes.",
  },
  {
    question: "¿Cómo afecta la temperatura a la presión de los neumáticos?",
    answer: "Como regla física aproximada, la presión varía alrededor de **1 PSI por cada 10 °F (unos 5,5 °C)** de cambio de temperatura ambiente. Un neumático correctamente inflado en verano puede quedar por debajo de la presión recomendada cuando llega el frío. Por eso conviene revisar la presión al empezar el invierno y el verano.",
  },
  {
    question: "¿Qué riesgos tiene circular con neumáticos poco inflados?",
    answer: "Se deforman más de lo previsto al rodar y generan calor adicional, lo que acelera su deterioro interno. También aumentan el consumo, reducen la precisión de la dirección y el rendimiento de frenado, y suelen desgastarse más por los bordes exteriores. Una presión muy baja puede provocar un reventón.",
  },
  {
    question: "¿Y qué riesgos tiene llevar demasiada presión?",
    answer: "Un neumático sobreinflado ofrece una zona de contacto más pequeña y rígida. Puede reducir el agarre, absorber peor los impactos y sufrir daños con más facilidad. También favorece el desgaste en el centro de la banda de rodadura. No conviene superar de manera habitual la presión recomendada por el fabricante del coche.",
  },
  {
    question: "¿Cómo puedo llevar un registro de las revisiones de presión?",
    answer: "Guarda la fecha y los ajustes que hiciste. CarCare Diary te permite registrar revisiones de neumáticos con notas, incluidas comprobaciones de presión, rotaciones y cambios, para mantener un historial de mantenimiento de cada vehículo.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Presión de los neumáticos",
  hero: {
    category: "Mantenimiento",
    readTime: "4 min de lectura",
    title: "¿Cuándo comprobar la presión de los neumáticos?",
    lede: "La presión de los neumáticos es una de las revisiones habituales que más se pasan por alto, aunque influye directamente en la seguridad, el consumo de combustible, la estabilidad del coche y el desgaste de las ruedas. Conviene comprobarla **al menos una vez al mes y antes de cualquier viaje largo**. Utiliza la presión recomendada para tu vehículo, indicada en la etiqueta del marco de la puerta del conductor o en el manual, y no el valor máximo impreso en el lateral del neumático.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Comprueba la presión **una vez al mes como mínimo** y antes de trayectos largos. Usa los **PSI o bares recomendados por el fabricante del vehículo** (etiqueta de la puerta del conductor o manual), no la presión máxima indicada en el flanco del neumático.",
  },
  blocks: [
    { type: "primaryCta" },
    { type: "heading", text: "Cuándo revisar la presión de los neumáticos" },
    { type: "paragraph", text: "Hay varias situaciones en las que merece especialmente la pena comprobarla:" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Cada mes",
          items: [
            "Los neumáticos pierden una pequeña cantidad de presión de forma natural, aunque no haya pinchazos ni daños visibles. Una revisión mensual lleva unos minutos y permite detectar pérdidas graduales antes de que afecten al manejo o al desgaste.",
          ],
          variant: "bullet",
        },
        {
          title: "Antes de un viaje largo",
          items: [
            "Revisa la presión antes de recorrer distancias importantes, sobre todo si el coche lleva tiempo aparcado. Una presión correcta ayuda a limitar el consumo y la acumulación de calor durante la conducción prolongada por carretera.",
          ],
          variant: "bullet",
        },
        {
          title: "Cuando cambia la temperatura de una estación a otra",
          items: [
            "Con el frío, la presión disminuye; con el calor, aumenta. El comienzo del invierno y del verano son buenos momentos para revisar las cuatro ruedas y ajustarlas si hace falta.",
          ],
          variant: "bullet",
        },
        {
          title: "Cuando se enciende el testigo TPMS",
          items: [
            "Muchos coches incorporan un sistema de control de presión de los neumáticos (TPMS). Su aviso se activa cuando uno o varios neumáticos presentan una caída importante respecto al valor recomendado. No lo ignores: comprueba la presión y corrige el problema. El TPMS suele avisar cuando ya se ha alcanzado un umbral, no antes.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Presión en frío: por qué importa para medir bien" },
    { type: "paragraph", text: "Las recomendaciones de fábrica se refieren a la **presión en frío**, medida cuando el coche lleva al menos **3 horas parado** o ha circulado menos de **1 milla (aprox. 1,6 km)** a baja velocidad. Al conducir, el neumático se calienta y la presión aumenta temporalmente. Por eso, medirla después de un trayecto puede dar una lectura superior a la presión real en frío." },
    { type: "paragraph", text: "Para obtener una medición que puedas comparar con el valor del fabricante, compruébala por la mañana, antes de empezar a circular." },
    { type: "heading", text: "Señales de que la presión puede estar baja" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Se enciende el testigo de presión TPMS",
          items: [
            "El sistema detecta una presión sensiblemente inferior a la recomendada. Comprueba las cuatro ruedas, porque no todos los sistemas indican cuál está afectada.",
          ],
          variant: "bullet",
        },
        {
          title: "El comportamiento del coche cambia",
          items: [
            "Una dirección más pesada, imprecisa o poco firme puede deberse a uno o varios neumáticos poco inflados. Si existe una diferencia importante de presión entre las ruedas delanteras, el coche también podría tender a desviarse hacia un lado.",
          ],
          variant: "bullet",
        },
        {
          title: "Un neumático parece desinflado",
          items: [
            "Una pérdida muy importante de presión puede verse como un ligero aplastamiento en la zona de contacto con el suelo. Sin embargo, un neumático puede estar **10-15 PSI** (aprox. **0,7-1 bar**) por debajo del valor recomendado sin parecer visiblemente desinflado. Mirarlo no sustituye a medirlo.",
          ],
          variant: "bullet",
        },
        {
          title: "Aumenta el consumo de combustible",
          items: [
            "La presión insuficiente incrementa la resistencia a la rodadura y el consumo. Si notas que el coche gasta más sin motivo evidente, conviene comprobar los neumáticos.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Qué ocurre si ignoras la presión de los neumáticos" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Desgaste irregular o acelerado de la banda de rodadura, que reduce la vida útil del neumático.",
        "Menor eficacia de frenado y respuesta menos precisa de la dirección.",
        "Más consumo de combustible por el aumento de la resistencia a la rodadura.",
        "Mayor riesgo de daños ante baches u obstáculos, debido a una flexión excesiva.",
        "En casos graves de presión insuficiente, riesgo de reventón a velocidad elevada.",
      ],
    },
    { type: "heading", text: "Cómo registrar las comprobaciones de presión" },
    { type: "paragraph", text: "Es útil anotar:" },
    {
      type: "list",
      variant: "check",
      items: [
        "Fecha de la revisión.",
        "Qué ruedas necesitaron un ajuste y qué cambios de presión realizaste.",
        "Cualquier pérdida anómala o repetida, que podría indicar un pinchazo lento.",
      ],
    },
    { type: "paragraph", text: "CarCare Diary permite guardar registros relacionados con los neumáticos, como comprobaciones de presión, rotaciones y sustituciones, con su fecha y notas para cada vehículo." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "App de mantenimiento del coche", href: "/es/app-mantenimiento-coche" },
        { label: "Cuándo rotar los neumáticos", href: "/blog/when-to-rotate-tires" },
        { label: "Cuándo cambiar la batería del coche", href: "/blog/when-to-replace-car-battery" },
        { label: "Tabla de mantenimiento del coche por kilometraje", href: "/es/blog/mantenimiento-coche-por-kilometros" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "cuando-revisar-presion-neumaticos",
  cta: {
    kind: "interval",
    headline: "Lleva un registro de la presión de tus neumáticos",
    endHeadline: "Toda la información sobre tus neumáticos en un solo lugar",
    image: "log",
    subtitle: "Guarda las revisiones de las ruedas y sus fechas junto al resto del mantenimiento de tu coche.",
    endSubtitle: "Organiza comprobaciones de presión, rotaciones y cambios de neumáticos por vehículo.",
    imageAlt: "Pantalla de CarCare Diary para añadir un registro de mantenimiento",
  },
  seo: {
    title: "Cuándo revisar la presión de los neumáticos: consejos y seguridad | CarCare Diary",
    description: "Aprende cada cuánto comprobar la presión de los neumáticos, por qué cambia con la temperatura y cómo registrar las revisiones en CarCare Diary.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-check-tire-pressure" },
      { hreflang: "fr", path: "/fr/blog/quand-verifier-pression-pneus" },
      { hreflang: "de", path: "/de/blog/wann-reifendruck-pruefen" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-check-tire-pressure" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whenToCheckTirePressureEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
