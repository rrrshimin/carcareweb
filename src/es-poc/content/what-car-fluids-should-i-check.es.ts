import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/que-liquidos-coche-revisar";

const faqs = [
  {
    question: "¿Cada cuánto debo revisar los líquidos del coche?",
    answer: "El aceite del motor debería comprobarse cada pocas semanas o antes de un viaje largo, porque es uno de los fluidos más importantes. Otros, como refrigerante, líquido de frenos, aceite de transmisión y dirección asistida, pueden revisarse mensualmente o durante las visitas de mantenimiento, según el coche. El limpiaparabrisas se rellena cuando está bajo.",
  },
  {
    question: "¿Puedo rellenar los líquidos por mi cuenta?",
    answer: "El aceite del motor y el limpiaparabrisas suelen ser los más sencillos, siempre que utilices las especificaciones correctas. El refrigerante puede rellenarse con mezcla preparada o refrigerante diluido según las indicaciones del fabricante, **nunca con el motor caliente ni solo con agua de manera habitual**. Con líquido de frenos, transmisión y diferencial hace falta más cautela: las especificaciones son esenciales y algunos sistemas requieren intervención profesional.",
  },
  {
    question: "¿Qué significa tener que rellenar repetidamente el mismo líquido?",
    answer: "Si un nivel baja una y otra vez, podría existir una fuga o consumo. Cierto consumo de aceite puede ser normal en motores con muchos kilómetros, pero uno excesivo no lo es. Rellenar repetidamente el líquido de frenos sin haber realizado trabajos en los frenos puede indicar una **fuga peligrosa del sistema hidráulico**. Investiga cualquier pérdida recurrente en lugar de limitarte a rellenar.",
  },
  {
    question: "¿Puedo abrir el depósito de refrigerante con el motor caliente?",
    answer: "**No.** El circuito está presurizado y abrir el tapón con el motor caliente puede liberar de golpe vapor y refrigerante a alta temperatura y causar quemaduras. Espera a que el motor esté **completamente frío** antes de revisar o añadir líquido.",
  },
  {
    question: "¿De qué color es el líquido de frenos?",
    answer: "El nuevo suele ser transparente o de tono ámbar claro. El líquido muy viejo o degradado puede volverse marrón oscuro. Como absorbe humedad con el tiempo, baja su punto de ebullición y puede reducir la eficacia de frenado en condiciones exigentes. Por eso se sustituye según un calendario de mantenimiento.",
  },
  {
    question: "¿Cómo registro el historial de cambios de líquidos?",
    answer: "Anota cada cambio o relleno con fecha, kilometraje, tipo de fluido y observaciones relevantes. CarCare Diary permite guardar esa información por vehículo. Tener el historial a mano ayuda en el siguiente mantenimiento y si aparece una fuga o un problema relacionado.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Qué líquidos del coche revisar",
  hero: {
    category: "Mantenimiento",
    readTime: "5 min de lectura",
    title: "¿Qué líquidos del coche hay que revisar?",
    lede: "Vigilar los niveles y el estado de los líquidos de tu coche es una de las formas más sencillas y eficaces de prevenir averías. Cada fluido cumple una función específica, y circular con un nivel insuficiente o con líquido degradado puede causar daños mucho más caros que rellenarlo o sustituirlo. Esta guía repasa los fluidos principales, para qué sirven y cuándo revisarlos.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Los líquidos esenciales son **aceite del motor, refrigerante, líquido de frenos, aceite de transmisión y líquido de dirección asistida**, si tu coche utiliza dirección hidráulica. También conviene conocer el líquido limpiaparabrisas y el de diferencial o caja de transferencia. Las especificaciones y el procedimiento de comprobación dependen del vehículo: sigue siempre el manual.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Importante: seguridad",
      body: "**Nunca abras el tapón de un radiador o circuito de refrigeración presurizado con el motor caliente:** el vapor y el líquido a alta temperatura pueden causar quemaduras graves. El líquido de frenos es esencial para la frenada: un nivel bajo puede deberse a pastillas gastadas o a una fuga; pide una revisión profesional cuanto antes.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Tabla de líquidos esenciales del coche" },
    {
      type: "table",
      headers: ["Líquido", "Función", "Cómo comprobarlo", "Precaución principal", "Más información"],
      rows: [
        [
          "**Aceite del motor**",
          "Lubrica las piezas del motor y reduce la fricción y el calor",
          "Varilla según el manual, motor frío salvo indicación contraria; nivel entre MIN y MAX",
          "Un nivel bajo o un aceite muy degradado pueden dañar el motor en poco tiempo.",
          "[Cuándo cambiar el aceite](/es/blog/cuando-cambiar-aceite-motor)",
        ],
        [
          "**Refrigerante / anticongelante**",
          "Regula la temperatura del motor y lo protege frente a congelación y ebullición",
          "Vaso de expansión **con el motor completamente frío**",
          "Nunca abras un tapón presurizado en caliente. Un nivel bajo puede provocar sobrecalentamiento.",
          "[Cuándo cambiar el refrigerante](/es/blog/cuando-cambiar-liquido-refrigerante)",
        ],
        [
          "**Líquido de frenos**",
          "Transmite hidráulicamente la fuerza de frenado",
          "Nivel del depósito entre MIN y MAX",
          "Un nivel bajo puede indicar pastillas gastadas o una fuga; pide revisión pronto.",
          "[Cuándo cambiar el líquido de frenos](/es/blog/cuando-cambiar-liquido-frenos)",
        ],
        [
          "**Aceite de transmisión**",
          "Lubrica la caja de cambios y ayuda a que funcione correctamente",
          "Algunos coches tienen varilla; otros van sellados. Sigue el manual",
          "Un nivel insuficiente o un fluido degradado acelera el desgaste de la transmisión.",
          "[Cuándo cambiar el aceite de transmisión](/es/blog/cuando-cambiar-aceite-transmision)",
        ],
        [
          "**Líquido de dirección asistida**",
          "Asistencia hidráulica, solo en sistemas hidráulicos",
          "Depósito según el fabricante. Muchos coches modernos usan dirección eléctrica y no llevan este líquido",
          "Un nivel bajo puede dejar la dirección pesada o sin asistencia.",
          "[Cuándo cambiar el líquido de dirección](/es/blog/cuando-cambiar-liquido-direccion-asistida)",
        ],
        [
          "**Líquido limpiaparabrisas**",
          "Limpia el parabrisas para mantener la visibilidad",
          "Rellena el depósito con un producto adecuado; en frío no uses solo agua",
          "No afecta al motor, pero ver bien es indispensable para conducir con seguridad.",
          "—",
        ],
        [
          "**Aceite de diferencial / caja de transferencia**",
          "Lubrica engranajes en 4x4 o tracción total",
          "A menudo se comprueba retirando un tapón; suele hacerlo un taller",
          "Descuidarlo acelera el desgaste de los engranajes y puede provocar averías.",
          "—",
        ],
      ],
    },
    { type: "heading", text: "Cada cuánto revisar los niveles" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Aceite del motor:** cada pocas semanas o antes de un viaje largo. Es uno de los niveles más importantes; circular con poco aceite puede causar daños graves rápidamente.",
        "**Refrigerante:** una vez al mes o en cada servicio. Comprueba el nivel del vaso de expansión **solo con el motor frío**. No abras el tapón del radiador en caliente.",
        "**Líquido de frenos:** en cada revisión. Un nivel bajo puede señalar desgaste de pastillas o una fuga. Además, se cambia según un calendario aunque el nivel sea correcto.",
        "**Aceite de transmisión:** según el fabricante o si aparecen síntomas. Algunas cajas de cambios están selladas; consulta el procedimiento y el intervalo específicos.",
        "**Líquido de dirección asistida:** mensualmente, si corresponde. Los coches con dirección eléctrica no llevan líquido hidráulico. Si la dirección es hidráulica, revisa su depósito.",
        "**Limpiaparabrisas:** cuando el nivel sea bajo. Rellena con líquido específico; en invierno, utiliza uno compatible con temperaturas bajas.",
      ],
    },
    { type: "heading", text: "Señales de que un líquido necesita atención" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Aceite del motor negro, arenoso o muy por debajo de la marca mínima.",
        "Refrigerante oxidado, descolorido o que necesitas rellenar constantemente.",
        "Líquido de frenos marrón oscuro o cuyo nivel ha bajado de forma importante.",
        "Aceite de transmisión muy oscuro, con olor a quemado o con nivel bajo.",
        "Dirección pesada o bomba hidráulica que zumba al girar.",
        "Contaminación visible en cualquier fluido, como aceite de aspecto lechoso por mezcla con refrigerante.",
      ],
    },
    { type: "paragraph", text: "Si un nivel baja una y otra vez, **no te limites a rellenar**. Investiga la causa. Una pérdida de líquido de frenos o un circuito de refrigeración caliente son riesgos de seguridad inmediatos." },
    { type: "heading", text: "Por qué importa el historial de los líquidos" },
    { type: "paragraph", text: "Saber cuándo se cambió o rellenó cada fluido facilita cualquier revisión. Un mecánico puede comprobar rápidamente si toca sustituir el líquido de frenos, cuándo se cambió el aceite por última vez o si la pérdida recurrente de refrigerante requiere diagnóstico. También ayuda al comprar o vender un vehículo: un historial de mantenimiento documentado aporta transparencia." },
    { type: "heading", text: "Cómo registrar el mantenimiento de los fluidos" },
    { type: "paragraph", text: "CarCare Diary permite guardar cada cambio con la fecha, el kilometraje, el tipo de líquido y notas. Puedes documentar distintos fluidos por separado para cada vehículo y configurar recordatorios según el mantenimiento correspondiente." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Cuándo cambiar el aceite del motor", href: "/es/blog/cuando-cambiar-aceite-motor" },
        { label: "Cuándo cambiar el líquido refrigerante", href: "/es/blog/cuando-cambiar-liquido-refrigerante" },
        { label: "Cuándo cambiar el líquido de frenos", href: "/es/blog/cuando-cambiar-liquido-frenos" },
        { label: "Cuándo cambiar el aceite de transmisión", href: "/blog/when-to-change-transmission-fluid" },
        { label: "Cuándo cambiar el líquido de dirección asistida", href: "/blog/when-to-change-power-steering-fluid" },
        { label: "Mantenimiento del coche por kilómetros", href: "/es/blog/mantenimiento-coche-por-kilometros" },
        { label: "Recordatorios de mantenimiento", href: "/es/recordatorios-mantenimiento-coche" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "que-liquidos-coche-revisar",
  cta: {
    kind: "checklist",
    headline: "Registra los cambios y revisiones de líquidos",
    endHeadline: "Todos los cambios de líquidos en un mismo historial",
    image: "log",
    subtitle: "Guarda el tipo de fluido, la fecha y el kilometraje de cada mantenimiento.",
    endSubtitle: "Consulta cuándo se atendió cada sistema y configura recordatorios para el próximo servicio.",
    imageAlt: "Pantalla de CarCare Diary para registrar un mantenimiento",
  },
  seo: {
    title: "Qué líquidos del coche revisar: lista y frecuencia | CarCare Diary",
    description: "Aprende a revisar aceite, refrigerante, líquido de frenos y otros fluidos del coche, cuándo comprobarlos y cómo registrar su mantenimiento.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/what-car-fluids-should-i-check" },
      { hreflang: "fr", path: "/fr/blog/quels-liquides-verifier-voiture" },
      { hreflang: "de", path: "/de/blog/auto-fluessigkeiten-kontrollieren" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/what-car-fluids-should-i-check" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whatCarFluidsShouldICheckEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
