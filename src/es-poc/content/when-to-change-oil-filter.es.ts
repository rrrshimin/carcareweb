import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/cuando-cambiar-filtro-aceite";

const faqs = [
  {
    question: "¿Debo cambiar el filtro en cada cambio de aceite?",
    answer: "En la mayoría de los vehículos, especialmente cuando se utiliza aceite convencional y los intervalos son cortos, es la práctica habitual. Con aceite sintético y periodos prolongados, muchos fabricantes también indican sustituir el filtro en cada cambio, incluso cuando el aceite dura **16.000-24.000 km (aprox. 10.000-15.000 millas)** o más. Cambiarlo siempre es la opción más conservadora y extendida. Comprueba el programa específico de tu coche.",
  },
  {
    question: "¿Para qué sirve el filtro de aceite?",
    answer: "Retiene contaminantes sólidos, como partículas de desgaste, residuos de combustión y suciedad, mientras el aceite circula por el motor. El material filtrante se va saturando. Muchos filtros tienen una válvula que permite el paso del aceite si el elemento se bloquea, pero entonces ese aceite circula sin filtrar.",
  },
  {
    question: "¿El tipo de filtro influye en el intervalo de mantenimiento?",
    answer: "Sí. Los filtros convencionales de papel suelen diseñarse para intervalos más cortos y se sustituyen junto con el aceite. Los de larga duración, compatibles con ciertos aceites sintéticos, pueden estar homologados para plazos mayores. Es importante usar un filtro adecuado para el aceite y el intervalo elegidos. El fabricante establece las especificaciones necesarias.",
  },
  {
    question: "¿Puedo cambiar solo el filtro sin sustituir el aceite?",
    answer: "Técnicamente es posible, pero no es la práctica habitual. Si hay que cambiar un filtro a mitad del intervalo, por ejemplo porque está defectuoso, se perderá algo de aceite que habrá que reponer hasta el nivel correcto. En un mantenimiento normal se cambian juntos: aceite viejo con filtro nuevo, o aceite nuevo con filtro saturado, comprometen el resultado.",
  },
  {
    question: "¿Qué señales indican un problema con el filtro de aceite?",
    answer: "Un filtro totalmente saturado puede hacer pasar aceite por la válvula de derivación y reducir el filtrado. Un aceite muy oscuro o con partículas puede indicar contaminación, aunque no confirma por sí solo un filtro defectuoso. Un testigo de presión de aceite puede relacionarse con diversos problemas, como nivel bajo o fallo de bomba; **no diagnostica por sí solo que el filtro esté en derivación**. Las fugas visibles alrededor del alojamiento del filtro pueden indicar una junta dañada o montaje incorrecto. Investiga estas señales sin demora.",
  },
  {
    question: "¿Cómo puedo registrar los cambios del filtro de aceite?",
    answer: "Guarda fecha, kilometraje, tipo y viscosidad del aceite y, si quieres, marca o referencia del filtro. CarCare Diary permite registrar los cambios con notas y programar un recordatorio por fecha o kilometraje para el siguiente servicio.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Cuándo cambiar el filtro de aceite",
  hero: {
    category: "Mantenimiento",
    readTime: "4 min de lectura",
    title: "¿Cuándo cambiar el filtro de aceite?",
    lede: "En la mayoría de los coches, el filtro de aceite se sustituye **en cada cambio de aceite del motor**. Su función es retener las partículas contaminantes que circulan con el lubricante. Si el filtro se satura o comienza a funcionar mediante su válvula de derivación, puede dejar pasar aceite sin filtrar. El intervalo exacto depende del aceite utilizado, de las especificaciones del filtro y del programa de mantenimiento del fabricante.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Para la mayoría de los vehículos, cambia el filtro **cada vez que cambies el aceite del motor**. El intervalo depende del tipo de aceite, del filtro y del calendario indicado por el fabricante. Consulta el manual de tu coche.",
  },
  blocks: [
    { type: "primaryCta" },
    { type: "heading", text: "Relación entre el cambio de aceite y el filtro" },
    { type: "paragraph", text: "El plazo de sustitución del filtro está estrechamente vinculado al del aceite. Casi siempre se cambian juntos." },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Aceite convencional",
          badge: "4.800-12.000 km · 3.000-7.500 millas",
          items: [
            "Habitualmente se cambia cada **4.800-12.000 km (aprox. 3.000-7.500 millas)**, según el vehículo y su calendario. El filtro se sustituye con cada cambio de aceite.",
          ],
          variant: "bullet",
        },
        {
          title: "Aceite totalmente sintético",
          badge: "12.000-24.000 km · 7.500-15.000 millas",
          items: [
            "Algunos fabricantes permiten intervalos más largos con aceite sintético, a menudo de **12.000-24.000 km (aprox. 7.500-15.000 millas)**, según el motor y las condiciones de uso. Aun así, debe reemplazarse el filtro en cada cambio, empleando uno homologado para soportar el mismo intervalo.",
          ],
          variant: "bullet",
        },
        {
          title: "Intervalo indicado por el fabricante",
          items: [
            "El manual especifica el aceite, su viscosidad y el intervalo correcto para ese motor. Es la referencia definitiva. El remolque, los trayectos muy cortos, el polvo o las temperaturas extremas pueden obligar a seguir un programa de uso severo con intervalos más cortos.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Qué ocurre dentro del filtro de aceite" },
    { type: "paragraph", text: "Entender su funcionamiento ayuda a comprender por qué se suele sustituir con cada cambio:" },
    {
      type: "list",
      variant: "check",
      items: [
        "El elemento filtrante atrapa partículas de desgaste, depósitos de carbono y residuos de combustión presentes en el aceite.",
        "Con el tiempo acumula contaminantes y aumenta la resistencia al paso del aceite.",
        "Muchos filtros incorporan una válvula de derivación que se abre si la diferencia de presión supera un umbral; así el aceite puede seguir circulando, pero **sin pasar por el elemento filtrante**.",
        "Si circula aceite sin filtrar por las superficies ajustadas del motor, aumenta el desgaste de cojinetes, árboles de levas y paredes de cilindros.",
      ],
    },
    { type: "heading", text: "Señales que pueden indicar un problema en el filtro" },
    { type: "paragraph", text: "Estos síntomas pueden estar relacionados con el sistema de lubricación y tener varias causas. No atribuyas automáticamente el problema al filtro." },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Testigo de presión de aceite",
          items: [
            "Puede indicar un nivel críticamente bajo, fallo de la bomba u otros problemas y, en casos extremos, obstrucciones importantes. Este aviso tiene **varias causas posibles y no diagnostica por sí solo que el filtro esté en derivación**. **Si se enciende el aviso de presión de aceite, detén el coche con seguridad, apaga el motor e investiga la causa.**",
          ],
          variant: "bullet",
        },
        {
          title: "Aceite muy oscuro o con partículas",
          items: [
            "Que el aceite se oscurezca es normal hasta cierto punto. Pero si se vuelve muy oscuro rápidamente o contiene partículas visibles, podría estar contaminado. Suele indicar que hay que revisar el mantenimiento del aceite más que demostrar que haya fallado solo el filtro.",
          ],
          variant: "bullet",
        },
        {
          title: "Fuga en la zona del filtro",
          items: [
            "Una pérdida alrededor del filtro puede deberse a una junta deteriorada, una rosca mal colocada o una junta antigua que se quedó pegada al quitar el filtro anterior. Si ves aceite acumulado debajo del motor, soluciona la fuga sin demora.",
          ],
          variant: "bullet",
        },
        {
          title: "Ruidos de motor, tictac o traqueteo",
          items: [
            "Una lubricación deficiente puede producir ruidos, especialmente al arrancar. Pueden estar relacionados con la calidad del aceite o la presión de lubricación. Mantener los cambios al día ayuda a proteger el motor.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Qué ocurre si retrasas demasiado el cambio de aceite y filtro" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "El aceite se degrada y pierde parte de su capacidad lubricante y limpiadora, aumentando el desgaste interno.",
        "Pueden formarse depósitos de lodo en superficies y conductos de lubricación.",
        "Un filtro saturado puede funcionar en modo de derivación y dejar circular aceite sin filtrar.",
        "Si la lubricación permanece degradada durante mucho tiempo, pueden producirse daños graves en el motor.",
      ],
    },
    { type: "heading", text: "Cómo registrar los cambios de aceite y filtro" },
    { type: "paragraph", text: "Guarda estos datos después de cada servicio:" },
    {
      type: "list",
      variant: "check",
      items: [
        "Fecha del cambio.",
        "Kilometraje indicado por el cuentakilómetros.",
        "Tipo, viscosidad y marca del aceite.",
        "Marca o especificación del filtro.",
        "Fecha o kilometraje del próximo cambio según el intervalo de mantenimiento.",
      ],
    },
    { type: "paragraph", text: "CarCare Diary te permite registrar el aceite y el filtro en un mismo mantenimiento, con notas sobre la marca y las especificaciones. También puedes configurar un recordatorio por tiempo o kilometraje para el próximo cambio." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Cuándo cambiar el aceite del motor", href: "/es/blog/cuando-cambiar-aceite-motor" },
        { label: "App de mantenimiento del coche", href: "/es/app-mantenimiento-coche" },
        { label: "Recordatorios de mantenimiento", href: "/es/recordatorios-mantenimiento-coche" },
        { label: "Mantenimiento del coche por kilómetros", href: "/es/blog/mantenimiento-coche-por-kilometros" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "cuando-cambiar-filtro-aceite",
  cta: {
    kind: "replacement",
    headline: "Registra tus cambios de aceite y filtro",
    endHeadline: "Todo tu historial de aceite y filtros en un lugar",
    image: "log",
    subtitle: "Guarda los detalles de cada cambio para saber qué aceite y filtro utilizaste.",
    endSubtitle: "Registra revisiones y programa el próximo mantenimiento en CarCare Diary.",
    imageAlt: "Pantalla de CarCare Diary para registrar un cambio de aceite y filtro",
  },
  seo: {
    title: "Cuándo cambiar el filtro de aceite: intervalos y señales | CarCare Diary",
    description: "Aprende cada cuánto sustituir el filtro de aceite, cómo funciona, qué señales vigilar y cómo registrar los cambios de aceite y filtro.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-change-oil-filter" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-filtre-huile" },
      { hreflang: "de", path: "/de/blog/wann-oelfilter-wechseln" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-change-oil-filter" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whenToChangeOilFilterEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
