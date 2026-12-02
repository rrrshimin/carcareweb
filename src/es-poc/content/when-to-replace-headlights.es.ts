import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/cuando-cambiar-bombillas-faros-coche";

const faqs = [
  {
    question: "¿Cuánto duran las bombillas de los faros?",
    answer: "Depende mucho de la tecnología y del uso. Muchos halógenos están diseñados para funcionar desde cientos hasta más de mil horas, pero la vibración, el calor y el tiempo de encendido influyen en su duración real. El xenón suele durar bastante más y los sistemas LED pueden tener una vida útil todavía mayor, incluso cercana a la del vehículo. Una bombilla halógena o HID fundida puede haber llegado simplemente al final de su vida útil.",
  },
  {
    question: "¿Debo cambiar las dos bombillas al mismo tiempo?",
    answer: "En sistemas halógenos o HID, muchos fabricantes y talleres aconsejan hacerlo: ambas suelen tener la misma antigüedad y horas de funcionamiento, así que la segunda podría fallar poco después. Cambiarlas juntas también ayuda a conseguir un brillo uniforme. No es una regla general para los LED integrados, que se reparan o sustituyen de otra forma.",
  },
  {
    question: "¿Cuáles son los principales tipos de bombillas?",
    answer: "Los más habituales son **halógeno** (filamento y luz cálida), **HID/xenón** (descarga eléctrica y luz más intensa) y **LED** (larga duración y luz blanca). Algunos vehículos incorporan sistemas láser, mucho menos comunes y especializados. Consulta el manual para conocer el tipo y la referencia compatibles con tu coche.",
  },
  {
    question: "¿Puedo cambiar una bombilla del faro por mi cuenta?",
    answer: "En muchos coches con halógenos sí: se accede a la parte posterior del faro desde el compartimento del motor y, a veces, no hacen falta herramientas. En otros modelos es necesario desmontar cubiertas, pasos de rueda u otras piezas. Los sistemas HID y ciertos LED incorporan componentes de alta tensión: extrema la precaución y recurre a un profesional cuando corresponda. Sigue siempre el manual y las instrucciones específicas del vehículo.",
  },
  {
    question: "¿Qué es la oxidación de los faros y cómo afecta a la luz?",
    answer: "Las ópticas de policarbonato pueden amarillear o volverse opacas con el paso del tiempo por la radiación ultravioleta. Eso reduce la cantidad de luz que sale del faro aunque la bombilla sea nueva. Existen kits de restauración para pulirlas y servicios profesionales para recuperarlas o sustituirlas. Si has cambiado las bombillas y sigues viendo poca luz, revisa las ópticas.",
  },
  {
    question: "¿Cómo registro la sustitución de los faros?",
    answer: "Anota la fecha, el tipo de lámpara, la marca, la referencia y el lado sustituido. Esta información facilita encontrar la misma pieza y programar el cambio de la otra bombilla si fuera necesario. En CarCare Diary puedes registrar el trabajo realizado con fecha y notas dentro del historial del vehículo.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Cuándo cambiar las bombillas de los faros",
  hero: {
    category: "Mantenimiento",
    readTime: "4 min de lectura",
    title: "¿Cuándo hay que cambiar las bombillas de los faros?",
    lede: "Los faros son un elemento esencial para la seguridad: deben funcionar de forma fiable y alumbrar lo suficiente para conducir de noche. A diferencia de otros componentes, las bombillas de los faros no se cambian por un kilometraje fijo. Sustitúyelas cuando se fundan, iluminen claramente menos, parpadeen, cambien de color o ya no permitan ver con confianza. Esperar a que fallen por completo puede dejarte circulando de noche con un solo faro.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Cambia las bombillas si **se funden, pierden intensidad, parpadean o cambian de color**. No existe un intervalo de kilómetros: lo importante es su estado. Con halógenos o xenón (HID), suele recomendarse sustituir las dos bombillas a la vez para mantener una iluminación homogénea.",
  },
  blocks: [
    { type: "primaryCta" },
    { type: "heading", text: "Tipos de iluminación en los faros" },
    { type: "paragraph", text: "El sistema que equipa tu vehículo determina cuánto pueden durar los faros y cómo se sustituyen." },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Halógenos",
          items: [
            "Son muy frecuentes en vehículos fabricados hasta mediados de la década de 2010. Utilizan un filamento de tungsteno dentro de una bombilla con gas halógeno y producen una luz blanca cálida. Suelen ser relativamente baratos de sustituir, pero el filamento termina agotándose. Cuando falla un lado, a menudo se cambian las dos bombillas.",
          ],
          variant: "bullet",
        },
        {
          title: "HID o xenón",
          items: [
            "Comunes en vehículos de gama media y alta de las décadas de 2000 y 2010. Las lámparas de descarga de alta intensidad ofrecen una luz generalmente más brillante y blanca que los halógenos. Duran más, aunque también pierden luminosidad con el tiempo.",
          ],
          variant: "bullet",
        },
      ],
    },
    {
      type: "callout",
      tone: "warning",
      title: "Alta tensión en HID y xenón",
      body: "El sistema utiliza componentes de **alta tensión**, por lo que muchas sustituciones deben realizarse en un taller.",
    },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "LED",
          items: [
            "Son cada vez más habituales en coches nuevos. Su vida útil suele ser muy larga; los LED instalados de fábrica pueden llegar a durar tanto como el vehículo. Cuando fallan, el problema puede estar en el módulo electrónico de control o en el conjunto del faro, no en una bombilla intercambiable.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Señales de que necesitas revisar o cambiar los faros" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Un faro está fundido",
          items: [
            "Es la señal más evidente. Sustitúyelo cuanto antes; conducir con un faro apagado reduce la visibilidad y puede infringir la normativa. En sistemas halógenos o HID, valora cambiar ambos lados.",
          ],
          variant: "bullet",
        },
        {
          title: "La luz ha perdido intensidad",
          items: [
            "Los halógenos y el xenón pueden atenuarse de forma gradual. Si un faro ilumina notablemente menos que el otro, es posible que esté llegando al final de su vida útil.",
          ],
          variant: "bullet",
        },
        {
          title: "Parpadeos intermitentes",
          items: [
            "Pueden aparecer al pasar por baches o al encender las luces. Las causas incluyen una bombilla deteriorada, un filamento dañado o una conexión floja. Hay que investigarlos.",
          ],
          variant: "bullet",
        },
        {
          title: "Cambio de color o haz irregular",
          items: [
            "Algunas lámparas de xenón envejecidas se ven más amarillas o rosadas. Un haz asimétrico también puede indicar una bombilla mal instalada o defectuosa.",
          ],
          variant: "bullet",
        },
        {
          title: "Aviso en el cuadro de instrumentos",
          items: [
            "Muchos coches modernos detectan el fallo de una luz exterior. No ignores el mensaje: comprueba qué lámpara necesita atención.",
          ],
          variant: "bullet",
        },
        {
          title: "Óptica opaca o amarillenta",
          items: [
            "La oxidación del plástico exterior resta luz aunque la bombilla sea nueva. Es un problema de la lente, que puede necesitar restauración, pulido o sustitución.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Por qué importa para la seguridad" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Una visibilidad deficiente de noche reduce el tiempo para reaccionar y puede aumentar el espacio necesario para detenerse.",
        "Con una sola luz encendida, otros conductores pueden confundir el coche con una motocicleta.",
        "Un alumbrado débil dificulta detectar peatones, ciclistas y obstáculos a tiempo.",
        "Circular con faros defectuosos puede provocar sanciones o impedir superar una inspección técnica, según el país.",
      ],
    },
    { type: "heading", text: "Cómo registrar el cambio de bombillas" },
    { type: "paragraph", text: "CarCare Diary permite anotar las sustituciones de iluminación con su fecha y comentarios. Saber cuándo se instaló cada bombilla ayuda a valorar si la del otro lado podría necesitar atención próximamente. Guarda:" },
    {
      type: "list",
      variant: "check",
      items: [
        "Fecha del cambio.",
        "Tipo, marca y referencia de la bombilla, especialmente si se sustituyen por parejas.",
        "Lado izquierdo, derecho o ambos.",
        "Motivo de la sustitución y estado de las bombillas anteriores.",
      ],
    },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "App de mantenimiento del coche", href: "/es/app-mantenimiento-coche" },
        { label: "Cuándo cambiar las escobillas", href: "/es/blog/cuando-cambiar-escobillas-limpiaparabrisas" },
        { label: "Cuándo cambiar la batería", href: "/es/blog/cuando-cambiar-bateria-coche" },
        { label: "Plan de mantenimiento por kilómetros", href: "/es/blog/mantenimiento-coche-por-kilometros" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "cuando-cambiar-bombillas-faros-coche",
  cta: {
    kind: "replacement",
    headline: "Registra cada cambio de bombillas de los faros",
    endHeadline: "Todo el historial de iluminación en un solo lugar",
    image: "log",
    subtitle: "Guarda fechas, tipos de bombillas y detalles de cada sustitución.",
    endSubtitle: "Registra cada sustitución y consulta el historial de iluminación en CarCare Diary.",
    imageAlt: "Pantalla de CarCare Diary para registrar un cambio de bombillas de los faros",
  },
  seo: {
    title: "Cuándo cambiar las bombillas de los faros: señales y tipos | CarCare Diary",
    description: "Descubre cuándo cambiar las bombillas de los faros, cómo detectar pérdida de luz y qué diferencias hay entre halógenos, xenón y LED.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-headlights" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-ampoules-phares" },
      { hreflang: "de", path: "/de/blog/wann-scheinwerferlampen-wechseln" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-headlights" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whenToReplaceHeadlightsEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
