import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/olor-quemado-coche-causas";

const faqs = [
  {
    question: "¿Es normal notar olor a quemado después de frenar fuerte?",
    answer: "Un olor breve tras frenadas intensas y prolongadas, por ejemplo en una bajada larga, puede deberse al calor acumulado en pastillas y discos. Debería desaparecer cuando se enfrían. Si aparece al frenar normalmente o va acompañado de desvíos, ruidos o menor eficacia, es necesaria una revisión.",
  },
  {
    question: "¿Una pinza de freno atascada puede provocar olor a quemado?",
    answer: "Sí. Una pinza agarrotada puede mantener la pastilla contra el disco aunque no estés frenando, generando calor constante por fricción. La rueda puede quedar muy caliente después de circular. Es un fallo de frenos que requiere atención rápida porque acelera el desgaste y compromete la frenada.",
  },
  {
    question: "¿Puede una fuga de aceite provocar un incendio?",
    answer: "Es posible si el aceite alcanza una superficie suficientemente caliente para inflamarse, como ciertas partes del escape. Con pequeñas filtraciones no es habitual, pero una fuga importante cerca de elementos muy calientes representa un riesgo real. Es preferible reparar las fugas y no limitarse a observarlas.",
  },
  {
    question: "¿A qué huele una correa de accesorios que patina?",
    answer: "Suele generar un olor fuerte y acre similar a goma quemada, como una goma elástica al arder. Se nota especialmente bajo el capó o justo después de apagar el motor. Si aparece, conviene revisar la correa y buscar grietas, bordes deshilachados o superficie brillante.",
  },
  {
    question: "¿Es normal que un coche nuevo huela a quemado?",
    answer: "Algunos vehículos nuevos o recién reparados desprenden olores durante los primeros ciclos de calentamiento por grasas, aceites o recubrimientos protectores en piezas calientes. Normalmente disminuyen tras varios trayectos. Si persisten más de unos días o aumentan, hay que descartar fugas y cables o manguitos mal colocados.",
  },
  {
    question: "¿Cómo registro los episodios de olor a quemado?",
    answer: "Guarda fecha, kilometraje, tipo de olor, cuándo apareció y qué averiguó o reparó el taller. CarCare Diary permite añadir notas a las intervenciones para conservar un historial de síntomas y reparaciones posteriores.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Olor a quemado en el coche",
  hero: {
    category: "Diagnóstico de problemas",
    readTime: "5 min de lectura",
    title: "¿Por qué mi coche huele a quemado?",
    lede: "Un olor a quemado puede indicar desde algo relativamente sencillo, como una bolsa de plástico pegada al escape, hasta un problema urgente, como **un fallo eléctrico, aceite sobre piezas calientes o frenos sobrecalentados**. La clase de olor —aceite, goma, plástico o algo acre y metálico— y el momento en que aparece ayudan a orientar la búsqueda. Un olor intenso, humo visible o testigos de avería no deben ignorarse.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  prefaceCallout: {
    title: "Importante",
    body: "Esta guía presenta posibles causas, no un diagnóstico. Si percibes un olor intenso y persistente, ves humo o se enciende un testigo, **detén el coche en un lugar seguro, apaga el motor y pide asistencia**.",
  },
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Entre las causas frecuentes están **aceite que cae sobre superficies calientes, una correa que patina, pastillas de freno desgastadas o una pinza atascada, un embrague que patina, averías eléctricas y restos cerca del escape**. El tipo de olor y cuándo surge ayudan a acotar el problema. Si es fuerte, hay humo o aparece un aviso en el cuadro, detente y solicita revisión.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Importante: seguridad",
      body: "Detente en cuanto sea seguro si hay **humo visible**, un olor eléctrico fuerte, un testigo encendido, frenos blandos o un aviso de temperatura alta. **No toques** componentes calientes o energizados. Un olor intenso, humo o testigos pueden indicar riesgo de incendio o de frenado.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Cuándo hay que dejar de conducir" },
    { type: "paragraph", text: "Detente en cuanto sea seguro si observas:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Humo visible procedente del compartimento del motor, los frenos o las ruedas.",
        "Olor eléctrico fuerte o acre que no desaparece.",
        "Algún testigo de avería encendido junto con el olor.",
        "Frenos blandos, desvíos al frenar o un olor intenso incluso circulando con normalidad.",
        "Aviso de temperatura alta: un motor sobrecalentado también puede producir olores a quemado.",
      ],
    },
    { type: "heading", text: "Tipos de olor a quemado y causas posibles" },
    { type: "subheading", text: "Olor a aceite quemado" },
    { type: "paragraph", text: "Posibles causas:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Una fuga de aceite que gotea sobre el escape o el bloque del motor.",
        "Junta de la tapa de válvulas que deja llegar aceite al colector de escape.",
        "Junta del cárter con fuga que permite que el aceite alcance piezas calientes inferiores.",
      ],
    },
    { type: "paragraph", text: "Suele notarse más al aparcar o a baja velocidad, en ocasiones con algo de humo en el vano motor. Comprueba el nivel de aceite y busca fugas sin tocar superficies calientes." },
    {
      type: "links",
      intro: "Relacionado:",
      links: [{ label: "Por qué el coche pierde aceite", href: "/es/blog/fuga-aceite-motor-coche" }],
    },
    { type: "subheading", text: "Olor a goma quemada" },
    { type: "paragraph", text: "Posibles causas:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Correa de accesorios desgastada o que patina.",
        "Manguito de goma o aislamiento en contacto con una pieza caliente.",
        "Neumáticos que patinan durante frenadas o aceleraciones intensas.",
        "Pastillas o pinzas que rozan continuamente los discos durante la marcha.",
      ],
    },
    { type: "paragraph", text: "Si procede del compartimento del motor, revisa correas y manguitos. Un olor a goma o metal procedente de los frenos durante la conducción normal, y no tras una frenada intensa, requiere inspección rápida." },
    { type: "subheading", text: "Olor a plástico quemado o a fallo eléctrico" },
    { type: "paragraph", text: "Posibles causas:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Bolsa de plástico, envoltorio u otro residuo adherido al escape.",
        "Cortocircuito o cableado sobrecargado.",
        "Fusible fundido o componente eléctrico sobrecalentado.",
        "Aislamiento de cables que se derrite por calor o avería.",
      ],
    },
    { type: "paragraph", text: "Un olor persistente a plástico o electricidad es motivo de atención urgente. Los fallos eléctricos pueden provocar incendios. Si el olor es fuerte o la zona de fusibles está caliente o descolorida, solicita una inspección profesional." },
    { type: "subheading", text: "Olor a frenos o embrague sobrecalentados" },
    { type: "paragraph", text: "Posibles causas:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Frenadas fuertes y sostenidas al bajar una pendiente, con olor que desaparece al enfriarse.",
        "Pinza de freno que se queda agarrada o freno de estacionamiento parcialmente accionado.",
        "Pastillas gastadas hasta la placa metálica.",
        "Embrague que patina en un coche con cambio manual.",
      ],
    },
    { type: "paragraph", text: "Los frenos pueden oler después de una bajada exigente, pero deberían enfriarse y dejar de oler. Si sucede en conducción normal o se acompaña de desvíos, menor eficacia o ruido de rozamiento, hay que revisarlos." },
    { type: "heading", text: "Qué comprobar primero cuando sea seguro" },
    { type: "paragraph", text: "No abras ni manipules componentes calientes o eléctricos si sospechas riesgo de incendio." },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Busca indicios de aceite sobre el motor o cerca del escape, sin tocar piezas calientes.",
        "Revisa visualmente si la correa de accesorios presenta grietas, hilos sueltos o superficie vidriada.",
        "Observa si el olor aparece después de frenar o durante la conducción normal.",
        "Comprueba si hay restos de plástico u hojas visibles junto al escape.",
        "Fíjate en los testigos encendidos.",
      ],
    },
    { type: "heading", text: "Qué puede revelar el historial de mantenimiento" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Fugas de aceite conocidas y si se repararon.",
        "Última revisión o sustitución de la correa de accesorios.",
        "Último servicio de frenos: espesor de pastillas y estado de pinzas.",
        "Fallos eléctricos anteriores o cambios de fusibles.",
      ],
    },
    { type: "heading", text: "Cómo registrar olores y reparaciones" },
    { type: "paragraph", text: "Anota el tipo de olor, cuándo apareció, fecha y kilometraje, además de lo que encontró y reparó el taller. CarCare Diary permite registrar síntomas, observaciones y reparaciones en las entradas de mantenimiento de cada vehículo." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Por qué chirrían los frenos", href: "/es/blog/por-que-chirrian-frenos-coche" },
        { label: "Cuándo cambiar las pastillas de freno", href: "/es/blog/cuando-cambiar-pastillas-freno" },
        { label: "Cuándo cambiar los discos de freno", href: "/es/blog/cuando-cambiar-discos-freno" },
        { label: "Cuándo cambiar la correa de accesorios", href: "/es/blog/cuando-cambiar-correa-accesorios-coche" },
        { label: "Por qué se sobrecalienta el motor", href: "/es/blog/motor-coche-se-calienta-causas" },
        { label: "Aplicación de mantenimiento del coche", href: "/es/app-mantenimiento-coche" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "olor-quemado-coche-causas",
  cta: {
    kind: "symptom",
    headline: "Registra los síntomas y las reparaciones",
    endHeadline: "Conserva un historial claro de las averías solucionadas",
    image: "log",
    subtitle: "Guarda el tipo de olor, el kilometraje y lo que reparó el taller.",
    endSubtitle: "Consulta síntomas y reparaciones de cada vehículo en CarCare Diary.",
    imageAlt: "Pantalla de CarCare Diary para registrar síntomas y reparaciones",
  },
  seo: {
    title: "Olor a quemado en el coche: causas y cuándo parar | CarCare Diary",
    description: "Descubre las posibles causas del olor a quemado en el coche: aceite, goma, plástico, frenos y fallos eléctricos, y cuándo detenerte.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/why-does-my-car-smell-like-burning" },
      { hreflang: "fr", path: "/fr/blog/odeur-brule-voiture-causes" },
      { hreflang: "de", path: "/de/blog/brandgeruch-im-auto-ursachen" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/why-does-my-car-smell-like-burning" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whyDoesMyCarSmellLikeBurningEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
