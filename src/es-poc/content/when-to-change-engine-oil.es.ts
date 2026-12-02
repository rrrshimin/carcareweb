import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/cuando-cambiar-aceite-motor";

const faqs = [
  {
    question: "¿Cada cuánto se cambia el aceite del motor?",
    answer: "Depende del coche, el motor y el aceite. Muchos vehículos modernos con aceite totalmente sintético utilizan intervalos de 12.000-16.000 km (aprox. 7.500-10.000 millas) o 12 meses. Los vehículos más antiguos o con aceite convencional pueden requerir cambios cada 4.800-8.000 km (aprox. 3.000-5.000 millas). La referencia correcta es siempre el manual del fabricante.",
  },
  {
    question: "¿Qué pasa si tardas demasiado en cambiar el aceite?",
    answer: "El aceite pierde gradualmente su capacidad de lubricar y proteger el motor. Retrasar el cambio puede favorecer la formación de lodos, acelerar el desgaste y, a largo plazo, provocar averías graves. Es un mantenimiento económico comparado con el coste de los daños que puede evitar.",
  },
  {
    question: "¿Dura más el aceite sintético que el convencional?",
    answer: "Por lo general, sí. Está formulado para resistir mejor las temperaturas elevadas y mantener sus propiedades durante más tiempo. Aun así, el intervalo depende de cada motor y de su uso. No elijas automáticamente el plazo más largo.",
  },
  {
    question: "¿Influye la forma de conducir en la frecuencia del cambio?",
    answer: "Sí. Los recorridos cortos, el tráfico con muchas paradas, el remolque, las temperaturas extremas y el polvo pueden considerarse condiciones de uso severo y exigir cambios más frecuentes. Los trayectos largos por carretera en condiciones moderadas suelen facilitar cumplir el intervalo normal.",
  },
  {
    question: "¿Cómo saber cuándo toca el próximo cambio de aceite?",
    answer: "Registra la fecha y el kilometraje de cada cambio y configura un aviso según el intervalo correspondiente. En CarCare Diary puedes guardar los trabajos realizados y crear recordatorios por tiempo o kilometraje para no calcularlo manualmente.",
  },
  {
    question: "¿Es fiable el indicador de vida útil del aceite del coche?",
    answer: "La mayoría utiliza algoritmos basados en las condiciones de conducción; no analiza directamente el aceite. Es una referencia útil junto con el límite máximo recomendado por el fabricante. Hay que reiniciarlo después de cada cambio para que el cálculo siga siendo válido.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Cuándo cambiar el aceite del motor",
  hero: {
    category: "Mantenimiento",
    readTime: "5 min de lectura",
    title: "¿Cuándo cambiar el aceite del motor?",
    lede: "Los intervalos de cambio de aceite se han ampliado considerablemente en los vehículos modernos. Muchas recomendaciones actuales de fabricantes para aceites totalmente sintéticos se sitúan entre 10.000 y 16.000 km (6.000-10.000 millas), mientras que los aceites convencionales suelen necesitar cambios más frecuentes. Hay que respetar tanto el límite de kilometraje como el de tiempo, el que se alcance primero. El manual del propietario es la referencia definitiva para tu vehículo.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  shortAnswer: {
    label: "Respuesta rápida",
    body: "En muchos vehículos modernos con aceite totalmente sintético, el cambio se realiza cada **12.000-16.000 km (aprox. 7.500-10.000 millas)** o **12 meses**, lo que ocurra primero. Con aceite convencional suelen indicarse 4.800-8.000 km (aprox. 3.000-5.000 millas). Consulta el manual: el intervalo establecido por el fabricante es el adecuado para tu vehículo.",
    footnote: "Estos intervalos son orientativos. Consulta siempre el manual de tu vehículo.",
  },
  blocks: [
    { type: "primaryCta" },
    { type: "heading", text: "Intervalos habituales para cambiar el aceite" },
    { type: "paragraph", text: "No hay una regla universal: el intervalo depende del tipo de aceite, del diseño del motor y del uso del vehículo. Como punto de partida, estos son rangos generales:" },
    { type: "subheading", text: "Aceite convencional" },
    { type: "paragraph", text: "**Intervalo:** normalmente 4.800-8.000 km (aprox. 3.000-5.000 millas) o 3-6 meses." },
    { type: "paragraph", text: "Resiste peor las temperaturas altas que el aceite sintético y necesita cambios más frecuentes." },
    { type: "subheading", text: "Aceite semisintético" },
    { type: "paragraph", text: "**Intervalo:** normalmente 8.000-12.000 km (aprox. 5.000-7.500 millas) o 6 meses." },
    { type: "paragraph", text: "Es una opción intermedia: más estable que el convencional, pero con intervalos generalmente menores que los del totalmente sintético." },
    { type: "subheading", text: "Aceite totalmente sintético" },
    { type: "paragraph", text: "**Intervalo:** normalmente 12.000-16.000 km (aprox. 7.500-10.000 millas) o 12 meses." },
    { type: "paragraph", text: "Es habitual en vehículos modernos. Algunos fabricantes permiten hasta 24.000 km (aprox. 15.000 millas); comprueba siempre el manual." },
    { type: "paragraph", text: "Si tu coche muestra un indicador de vida útil del aceite, utiliza datos de conducción para estimar cuánto le queda. Es útil, pero debe tenerse en cuenta junto al intervalo máximo del fabricante, no sustituirlo." },
    { type: "heading", text: "Conducción exigente: cuándo acortar los intervalos" },
    { type: "paragraph", text: "Muchos fabricantes distinguen entre mantenimiento normal y mantenimiento para condiciones severas. Puede que te corresponda el segundo calendario si conduces habitualmente en estas circunstancias:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Trayectos frecuentes de menos de 8 km (unas 5 millas), sin que el motor llegue a calentarse por completo.",
        "Tráfico urbano con paradas y arranques constantes.",
        "Remolcar o transportar cargas pesadas de forma habitual.",
        "Temperaturas extremadamente altas o bajas.",
        "Carreteras polvorientas, arena o conducción fuera de asfalto.",
        "Ralentí prolongado, por ejemplo en repartos, transporte de pasajeros o vehículos de flota.",
      ],
    },
    { type: "paragraph", text: "Si se aplican varias condiciones, sigue el programa de uso severo del manual. A menudo equivale al 50-75 % del intervalo normal." },
    { type: "heading", text: "Señales de que el aceite puede necesitar atención antes" },
    { type: "subheading", text: "Aceite muy oscuro o negro en la varilla" },
    { type: "paragraph", text: "El aceite nuevo suele ser ámbar. Es normal que se oscurezca con el uso, pero si está muy espeso o contiene partículas, conviene revisarlo. El color por sí solo no determina cuándo cambiarlo." },
    { type: "subheading", text: "Nivel de aceite bajo entre cambios" },
    { type: "paragraph", text: "Cierto consumo puede ser normal en motores con años. Una caída importante puede indicar fugas o consumo excesivo; investígala antes del siguiente cambio." },
    { type: "subheading", text: "Testigo de presión de aceite encendido" },
    { type: "paragraph", text: "Este aviso puede indicar **presión de aceite insuficiente**, no solo nivel bajo. Detente en un lugar seguro, apaga el motor y comprueba el problema antes de seguir circulando." },
    { type: "subheading", text: "Motor más ruidoso de lo habitual" },
    { type: "paragraph", text: "Una lubricación insuficiente aumenta la fricción. Un tictac o golpeteo que antes no se oía puede ser una señal temprana de avería." },
    { type: "subheading", text: "Olor a quemado en el compartimento del motor" },
    { type: "paragraph", text: "Puede deberse a una fuga de aceite que cae sobre piezas calientes. Comprueba si hay pérdidas visibles y no esperes al siguiente mantenimiento si el olor persiste." },
    { type: "heading", text: "Qué ocurre si retrasas el cambio de aceite" },
    { type: "paragraph", text: "El aceite se degrada por los ciclos térmicos, la oxidación y la contaminación. Con el tiempo pierde sus propiedades lubricantes y puede formar depósitos y lodos. Retrasar demasiado el mantenimiento aumenta el riesgo de:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Fricción elevada entre componentes móviles.",
        "Depósitos que dificultan la circulación del aceite.",
        "Desgaste acelerado de cojinetes, árboles de levas y cilindros.",
        "Mayor consumo de combustible por resistencia interna.",
        "Sobrecalentamiento si el aceite deja de transferir el calor correctamente.",
        "Daños graves en el motor, con reparaciones costosas.",
      ],
    },
    { type: "paragraph", text: "Cambiar el aceite cuesta relativamente poco frente a los daños que puede causar omitirlo. Llevar un registro facilita cumplir los plazos." },
    { type: "heading", text: "Cómo registrar los cambios de aceite" },
    { type: "paragraph", text: "Anota cada cambio el mismo día, registra el kilometraje, apunta la viscosidad del aceite y configura un recordatorio para el siguiente. Guarda al menos:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Fecha del cambio de aceite.",
        "Lectura del cuentakilómetros.",
        "Tipo y viscosidad del aceite (por ejemplo, sintético 5W-30).",
      ],
    },
    { type: "paragraph", text: "Con CarCare Diary puedes registrar cada cambio de aceite con fecha, kilometraje y notas, y establecer recordatorios por fecha o distancia. El historial se va creando con cada registro y puede servirte al vender el coche o consultar los trabajos realizados con un taller." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "App de mantenimiento del coche", href: "/es/app-mantenimiento-coche" },
        { label: "Recordatorios de mantenimiento", href: "/es/recordatorios-mantenimiento-coche" },
        { label: "Cuándo cambiar las pastillas de freno", href: "/es/blog/cuando-cambiar-pastillas-freno" },
        { label: "Cuándo rotar los neumáticos", href: "/blog/when-to-rotate-tires" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "cuando-cambiar-aceite-motor",
  cta: {
    kind: "interval",
    headline: "Registra tu próximo cambio de aceite",
    endHeadline: "Todo tu historial de cambios de aceite en un solo lugar",
    image: "log",
    subtitle: "Guarda la fecha y el kilometraje de cada mantenimiento y recibe recordatorios de lo que viene después.",
    endSubtitle: "Registra las revisiones, controla el kilometraje y consulta el historial de tu coche desde el móvil.",
    imageAlt: "Pantalla de CarCare Diary para añadir un registro de mantenimiento",
  },
  seo: {
    title: "Cuándo cambiar el aceite del motor: kilómetros y señales | CarCare Diary",
    description: "Descubre cada cuánto cambiar el aceite del motor según el tipo de aceite, el tiempo y el kilometraje, qué señales vigilar y cómo registrar los cambios.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-change-engine-oil" },
      { hreflang: "fr", path: "/fr/blog/quand-faire-vidange-voiture" },
      { hreflang: "de", path: "/de/blog/wann-motoroel-wechseln" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-change-engine-oil" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whenToChangeEngineOilEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
