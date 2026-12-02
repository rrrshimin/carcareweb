import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/cuando-cambiar-filtro-aire-motor";

const faqs = [
  {
    question: "¿Cada cuánto se cambia el filtro de aire del motor?",
    answer: "Muchos fabricantes indican cambios cada **19.000-24.000 km (unas 12.000-15.000 millas)** con un uso normal. Los caminos polvorientos, las pistas sin asfaltar y las zonas de contaminación elevada pueden exigir cambios antes. Inspeccionarlo en cada cambio de aceite es una forma práctica de evaluar su estado.",
  },
  {
    question: "¿Cómo saber si hace falta cambiar el filtro?",
    answer: "Retíralo siguiendo el procedimiento adecuado y observa el material. Un filtro nuevo suele ser blanco o blanquecino; uno gris claro puede seguir utilizándose. Si está muy oscuro, tiene los pliegues llenos de residuos o apenas deja pasar luz, es probable que necesite sustitución. Los síntomas del motor por sí solos no bastan para diagnosticarlo.",
  },
  {
    question: "¿Qué síntomas puede provocar un filtro de aire sucio?",
    answer: "Una obstrucción grave puede contribuir a menor respuesta del acelerador, ralentí irregular, ligero aumento del consumo y, en determinadas situaciones, alteraciones en la admisión. Pero también pueden causarlo bujías, inyectores, sensores o fallos del sistema de combustible. Conviene revisar el filtro **sin asumir que siempre es el origen**.",
  },
  {
    question: "¿Se puede limpiar en lugar de sustituirlo?",
    answer: "Algunos filtros reutilizables de alto rendimiento, por ejemplo de algodón engrasado, están diseñados para lavarse y volver a aceitarse según instrucciones. Los filtros habituales de papel plegado generalmente **no son reutilizables** y se deben sustituir. El aire comprimido puede retirar algo de polvo superficial, pero no recupera necesariamente su capacidad de filtración de partículas finas.",
  },
  {
    question: "¿Es fácil cambiar el filtro de aire del motor?",
    answer: "En muchos coches está dentro de una caja plástica unida al conducto de admisión, normalmente cerrada con clips o tornillos. No suelen hacer falta herramientas especiales, pero depende del modelo. El repuesto debe coincidir con la especificación del vehículo; comprueba el manual o la referencia del filtro antiguo antes de comprarlo.",
  },
  {
    question: "¿Cómo registro los cambios en CarCare Diary?",
    answer: "Anota fecha, kilometraje y referencia de la pieza. Como suele ser un mantenimiento relacionado con los kilómetros, registrar la lectura del odómetro permite calcular cuándo correspondería la próxima revisión. CarCare Diary admite notas y recordatorios por kilometraje para estos cambios.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Cuándo cambiar el filtro de aire del motor",
  hero: {
    category: "Mantenimiento",
    readTime: "4 min de lectura",
    title: "¿Cuándo cambiar el filtro de aire del motor?",
    lede: "El filtro de aire del motor evita que el polvo, la suciedad y otros residuos entren en el sistema de admisión. Muchos programas de mantenimiento recomiendan sustituirlo cada **19.000-24.000 km (aproximadamente 12.000-15.000 millas)** con un uso normal. Circular por caminos polvorientos, tráfico intenso o zonas muy contaminadas puede exigir cambios anticipados. **La inspección visual** ayuda a valorar su estado real.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Como referencia general, muchos vehículos necesitan un filtro nuevo cada **19.000-24.000 km** en condiciones normales. En caminos de tierra, zonas con polvo o tráfico urbano intenso puede ser necesario cambiarlo antes. Revísalo durante cada cambio de aceite y consulta el intervalo específico del fabricante.",
  },
  blocks: [
    { type: "primaryCta" },
    { type: "heading", text: "Para qué sirve el filtro de aire del motor" },
    { type: "paragraph", text: "El motor necesita aire para realizar la combustión. El filtro retiene partículas que podrían entrar por el conducto de admisión y aumentar el desgaste o ensuciar componentes. A medida que acumula residuos, ofrece más resistencia al paso del aire. Su estado depende tanto de los kilómetros recorridos como del ambiente donde circula el vehículo." },
    {
      type: "callout",
      tone: "warning",
      title: "No es el filtro del habitáculo",
      body: "No es el mismo componente que el **filtro del habitáculo**: aquel limpia el aire que respiran los ocupantes, no el que utiliza el motor.",
    },
    { type: "heading", text: "Intervalos habituales de sustitución" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Uso normal por carretera",
          badge: "19.000-24.000 km · 12.000-15.000 millas",
          items: [
            "**19.000-24.000 km (12.000-15.000 millas).** Es una referencia frecuente para recorridos por carreteras asfaltadas y un aire relativamente limpio. Consulta el intervalo exacto del manual del coche.",
          ],
          variant: "bullet",
        },
        {
          title: "Pistas de tierra y caminos polvorientos",
          badge: "Revisar con más frecuencia",
          items: [
            "Las obras, pistas de grava, caminos de tierra y zonas secas cargan el filtro de partículas rápidamente. Si conduces habitualmente en esas condiciones, compruébalo en cada cambio de aceite.",
          ],
          variant: "bullet",
        },
        {
          title: "Tráfico urbano denso o contaminación elevada",
          badge: "Puede requerir sustitución anticipada",
          items: [
            "El tráfico con paradas constantes y el aire contaminado pueden obstruir el filtro antes que un recorrido equivalente por carretera despejada.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Cómo inspeccionar visualmente el filtro" },
    { type: "paragraph", text: "Cuando sea accesible siguiendo el procedimiento del fabricante, retira el filtro y observa su estado:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Blanco o blanquecino:** suele indicar que es nuevo o tiene poco uso. Puede que aún no necesite sustitución.",
        "**Gris claro con algo de suciedad:** está usado, pero puede seguir funcionando. Valora la proximidad del próximo cambio y la cantidad de residuos.",
        "**Gris oscuro o marrón, muy cargado de polvo o con pliegues obstruidos:** conviene sustituirlo. Si apenas pasa luz a través del material al examinarlo, es una señal adicional de obstrucción.",
      ],
    },
    { type: "paragraph", text: "La inspección visual sirve de orientación, pero no reemplaza las especificaciones y recomendaciones del fabricante. Instala siempre un filtro con la referencia correcta y asegúrate de cerrar bien su carcasa." },
    { type: "heading", text: "Señales de que un filtro de aire sucio podría estar influyendo" },
    { type: "paragraph", text: "Estos síntomas tienen **varias causas posibles**. Un filtro sucio es una comprobación sencilla, **no un diagnóstico** de ralentí irregular ni del testigo de avería del motor." },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Respuesta lenta al acelerador",
          items: [
            "Un suministro de aire muy restringido puede afectar la respuesta del motor. Sin embargo, también puede deberse a bujías, sensores o problemas del sistema de combustible.",
          ],
          variant: "bullet",
        },
        {
          title: "Ralentí irregular",
          items: [
            "Un motor que vibra o modifica ligeramente sus revoluciones al ralentí podría tener problemas de admisión, pero hay muchas otras causas. Revisar el filtro es una comprobación sencilla, **no un diagnóstico definitivo**.",
          ],
          variant: "bullet",
        },
        {
          title: "Ligero aumento del consumo",
          items: [
            "En determinadas condiciones, un filtro muy obstruido puede contribuir a un consumo algo mayor. Su efecto depende del tipo de motor, del sistema de gestión electrónica y de la gravedad de la obstrucción.",
          ],
          variant: "bullet",
        },
        {
          title: "Testigo de avería del motor encendido",
          items: [
            "En algunos casos, una restricción grave puede alterar la mezcla de aire y combustible y activar un aviso. **Lee el código de error antes de dar por hecho que el filtro es el responsable.** Un filtro sucio es una posibilidad, no un diagnóstico de ese testigo.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Qué ocurre si no se cambia" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "La circulación de aire se restringe progresivamente al acumular residuos.",
        "Las partículas finas podrían superar un filtro sobrecargado y entrar en la admisión.",
        "Puede reducirse el rendimiento y aumentar el consumo en determinadas circunstancias.",
        "Algunos componentes del sistema de admisión pueden trabajar bajo condiciones menos favorables.",
      ],
    },
    { type: "paragraph", text: "Cambiar un filtro deteriorado suele ser una tarea simple, pero si persisten fallos de aceleración, ralentí o avisos del motor, hace falta un diagnóstico independiente." },
    { type: "heading", text: "Cómo registrar el cambio del filtro de aire" },
    { type: "paragraph", text: "CarCare Diary permite guardar cada sustitución con fecha, kilometraje y notas. Registra:" },
    {
      type: "list",
      variant: "check",
      items: [
        "Fecha del cambio.",
        "Kilometraje del vehículo.",
        "Marca o referencia del filtro para futuras compras.",
        "Estado observado durante la revisión y presencia de suciedad.",
      ],
    },
    { type: "paragraph", text: "Con el kilometraje anotado, puedes configurar un recordatorio para la siguiente inspección o sustitución de acuerdo con el programa del vehículo." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "App de mantenimiento del coche", href: "/es/app-mantenimiento-coche" },
        { label: "Cuándo cambiar el filtro del habitáculo", href: "/es/blog/cuando-cambiar-filtro-habitaculo" },
        { label: "Cuándo cambiar el aceite del motor", href: "/es/blog/cuando-cambiar-aceite-motor" },
        { label: "Lista de mantenimiento del coche", href: "/es/blog/lista-mantenimiento-coche" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "cuando-cambiar-filtro-aire-motor",
  cta: {
    kind: "interval",
    headline: "Registra cada cambio del filtro de aire del motor",
    endHeadline: "Lleva al día el historial de filtros del coche",
    image: "log",
    subtitle: "Guarda fecha, kilómetros, referencia del filtro y próximo aviso.",
    endSubtitle: "Registra las revisiones y programa el próximo aviso por kilometraje en CarCare Diary.",
    imageAlt: "Pantalla de CarCare Diary para registrar un cambio del filtro de aire del motor",
  },
  seo: {
    title: "Cuándo cambiar el filtro de aire del motor: señales | CarCare Diary",
    description: "Descubre cuándo sustituir el filtro de aire del motor, cómo inspeccionarlo y qué síntomas pueden indicar que está obstruido.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-engine-air-filter" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-filtre-air-moteur" },
      { hreflang: "de", path: "/de/blog/wann-motorluftfilter-wechseln" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-engine-air-filter" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whenToReplaceEngineAirFilterEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
