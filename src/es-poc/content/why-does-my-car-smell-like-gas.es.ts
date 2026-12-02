import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/olor-gasolina-coche-causas";

const faqs = [
  {
    question: "¿Es peligroso que un coche huela a gasolina?",
    answer: "Puede serlo. Los vapores son inflamables y una fuga importante cerca de una fuente de calor o una chispa puede causar un incendio. Un olor fuerte y persistente, especialmente en el interior, debe tratarse como un problema de seguridad. Apaga el motor, evita llamas y chispas, no fumes y haz revisar el coche antes de seguir circulando.",
  },
  {
    question: "¿Es normal oler gasolina justo después de repostar?",
    answer: "Un olor débil y momentáneo puede ocurrir si se derramó algo de combustible durante el repostaje o quedó residuo en el exterior, las manos o la zona del tapón. Debería desaparecer rápidamente. Si es intenso o persiste después de un trayecto corto, hay que revisar el cierre del depósito y la posibilidad de una fuga de vapores.",
  },
  {
    question: "¿Un tapón del depósito flojo puede causar olor a gasolina?",
    answer: "Sí. Un tapón suelto, deteriorado o ausente deja escapar vapores y puede causar olor, sobre todo tras repostar. Apretarlo o sustituirlo, si está dañado, es una comprobación sencilla. También puede activar un código de avería EVAP y encender el testigo del motor.",
  },
  {
    question: "¿Por qué huele a gasolina después de conducir?",
    answer: "Las causas posibles incluyen un inyector que pierde combustible cuando el motor se apaga, una tubería o conexión con fugas, una avería del sistema de recuperación de vapores o combustible sin quemar que sale por el escape. Cualquier olor persistente después de circular merece una inspección.",
  },
  {
    question: "¿Puede haber una fuga de gasolina sin que se vea un charco?",
    answer: "Sí. Una pequeña fuga en las juntas de un inyector, una conexión o el sistema EVAP puede liberar vapores o gotas muy pequeñas sin formar un charco visible. El olor puede aparecer antes de que exista una fuga evidente. Por eso no debe ignorarse aunque el suelo esté seco.",
  },
  {
    question: "¿Cómo registro las reparaciones del sistema de combustible?",
    answer: "Una vez diagnosticada y reparada la causa, guarda fecha, kilometraje, avería detectada y piezas reparadas o sustituidas. En CarCare Diary puedes añadir notas a cada servicio para conservar síntomas, códigos comunicados por el taller y reparaciones.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Olor a gasolina en el coche",
  hero: {
    category: "Diagnóstico de problemas",
    readTime: "4 min de lectura",
    title: "¿Por qué mi coche huele a gasolina?",
    lede: "Un olor a gasolina merece atención. Un olor leve y breve después de repostar, o en determinadas circunstancias al arrancar en frío, puede ser transitorio. Pero **un olor fuerte, persistente o presente dentro del habitáculo es un problema de seguridad**. El combustible y sus vapores son inflamables; una fuga importante puede causar un incendio. Ante la duda, detén el vehículo en un lugar seguro y solicita una inspección.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Las causas más habituales son **tapón del depósito flojo o defectuoso, fuga en un inyector, fuga en una tubería de combustible, problema del sistema de vapores EVAP o gasolina derramada al repostar**. Un olor intenso o perceptible dentro del coche debe tratarse como un posible riesgo de incendio.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Importante: seguridad",
      body: "**Detén el coche** si el olor es fuerte o persistente, se percibe **dentro del habitáculo**, hay una fuga visible o aparece un testigo. Apaga el motor, **evita llamas, chispas y cigarrillos** cerca del vehículo y no vuelvas a conducir hasta que un profesional descarte una fuga peligrosa. Un olor persistente **no es normal**.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Cuándo detenerte y pedir asistencia" },
    { type: "paragraph", text: "**Detén el coche en cuanto puedas hacerlo con seguridad y solicita una inspección si:**" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "El olor es fuerte o persistente, no solo breve después de repostar.",
        "Se percibe gasolina dentro del habitáculo.",
        "Hay una fuga visible o una zona húmeda de combustible bajo el coche.",
        "El olor aparece junto con un testigo de avería.",
      ],
    },
    { type: "paragraph", text: "**Apaga el motor, evita llamas, chispas y cigarrillos cerca del vehículo, y no vuelvas a conducir hasta que un profesional descarte una fuga peligrosa.**" },
    { type: "heading", text: "Causas frecuentes del olor a gasolina" },
    { type: "subheading", text: "Tapón del depósito flojo, roto o ausente" },
    { type: "paragraph", text: "Si el tapón no cierra bien, pueden escapar vapores del depósito y provocar olor, especialmente después de repostar. Es una de las primeras comprobaciones sencillas. Un cierre incorrecto también puede generar un código de avería EVAP y encender el testigo de motor." },
    { type: "subheading", text: "Gasolina derramada al repostar" },
    { type: "paragraph", text: "Un poco de combustible derramado sobre la carrocería o las manos produce un olor temporal. Si desaparece pronto y no vuelve, podría explicarse por el derrame. Un olor fuerte o persistente no debe atribuirse automáticamente a esa causa." },
    { type: "subheading", text: "Fuga en un inyector o en sus juntas" },
    { type: "paragraph", text: "Una junta que no sella o un cuerpo de inyector agrietado puede dejar escapar gasolina hacia el compartimento del motor, incluso después de apagarlo mientras aún hay combustible en el conducto a presión. Puede producir un olor persistente después de conducir." },
    { type: "subheading", text: "Fuga en tuberías o conexiones" },
    { type: "paragraph", text: "Una grieta, unión floja o tramo corroído de la conducción puede provocar gotas visibles o escape de vapores. **Cualquier fuga de combustible visible requiere atención inmediata.**" },
    { type: "subheading", text: "Fallo del sistema de control de vapores (EVAP)" },
    { type: "paragraph", text: "El sistema EVAP retiene los vapores del depósito para impedir que se liberen a la atmósfera. Un filtro de carbón activado, válvula de purga o manguito defectuoso puede permitir fugas de vapor y causar olor. Es habitual que produzca un código de avería detectable con un equipo OBD." },
    { type: "subheading", text: "Mezcla demasiado rica u olor en el escape" },
    { type: "paragraph", text: "Si el motor recibe demasiado combustible respecto al aire, puede salir olor a gasolina sin quemar por el escape. Entre las causas están una sonda lambda, sensor MAF, regulador de presión o inyector defectuoso. Puede ir acompañado del testigo de motor y humo oscuro por el escape." },
    { type: "heading", text: "Qué comprobar primero, solo si es seguro" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Verifica que el tapón del depósito esté correctamente colocado y cerrado.",
        "Observa si hay zonas húmedas visibles bajo el vehículo o junto al motor, **sin acercarte a posibles fugas ni tocar piezas calientes**.",
        "Anota cuándo se percibe más el olor: al repostar, tras conducir o con el motor caliente.",
        "Comprueba si está encendido el testigo del motor: las fugas de vapores pueden generar códigos EVAP.",
        "**Si el olor llega al habitáculo o hay combustible visible, no conduzcas hasta que lo inspeccionen.**",
      ],
    },
    { type: "heading", text: "Qué puede revelar el historial de mantenimiento" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Reparaciones anteriores de inyectores o sistema de combustible.",
        "Fecha del último cambio del filtro de combustible, cuando el modelo lo requiere.",
        "Testigos de motor encendidos recientemente o en la actualidad.",
        "Trabajos recientes cerca de tuberías, conectores o componentes del sistema EVAP.",
      ],
    },
    { type: "heading", text: "Cómo registrar reparaciones del sistema de combustible" },
    { type: "paragraph", text: "CarCare Diary **no lee códigos OBD por sí mismo**, pero, cuando el taller identifica y repara la causa, puedes anotar el código informado por el mecánico, el problema encontrado, las piezas reparadas o sustituidas, la fecha y el kilometraje. Tener esos datos resulta útil si el olor reaparece." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Qué significa el testigo del motor", href: "/es/blog/testigo-motor-encendido-causas" },
        { label: "Cuándo cambiar el filtro de combustible", href: "/es/blog/cuando-cambiar-filtro-combustible" },
        { label: "Qué líquidos del coche revisar", href: "/es/blog/que-liquidos-coche-revisar" },
        { label: "Aplicación de mantenimiento del coche", href: "/es/app-mantenimiento-coche" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "olor-gasolina-coche-causas",
  cta: {
    kind: "symptom",
    headline: "Registra las reparaciones del sistema de combustible",
    endHeadline: "Conserva el historial de averías y revisiones de tu coche",
    image: "log",
    subtitle: "Guarda el diagnóstico del taller, las piezas y el kilometraje.",
    endSubtitle: "Consulta síntomas y reparaciones de cada vehículo en CarCare Diary.",
    imageAlt: "Pantalla de CarCare Diary para registrar una reparación del sistema de combustible",
  },
  seo: {
    title: "Olor a gasolina en el coche: causas y riesgos | CarCare Diary",
    description: "Descubre por qué el coche huele a gasolina, cuándo dejar de conducir y las causas posibles, desde el tapón del depósito hasta una fuga.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/why-does-my-car-smell-like-gas" },
      { hreflang: "fr", path: "/fr/blog/odeur-essence-voiture-causes" },
      { hreflang: "de", path: "/de/blog/benzingeruch-im-auto-ursachen" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/why-does-my-car-smell-like-gas" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whyDoesMyCarSmellLikeGasEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
