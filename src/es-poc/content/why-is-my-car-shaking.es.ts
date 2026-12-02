import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/coche-vibra-causas";

const faqs = [
  {
    question: "¿Por qué vibra el coche a alta velocidad pero no a baja velocidad?",
    answer: "Una vibración concentrada en una franja de velocidad suele relacionarse con el desequilibrio de una rueda. Otras posibilidades son un neumático irregular, un rodamiento desgastado o un problema en la transmisión. Un taller puede inspeccionar las ruedas y realizar un equilibrado para descartar la causa más frecuente.",
  },
  {
    question: "¿Por qué tiembla el coche al frenar?",
    answer: "Las pulsaciones que aparecen al pisar el freno suelen relacionarse con variaciones del espesor o depósitos en los discos. Las pastillas no ejercen una fricción uniforme y la vibración puede sentirse en el pedal o el volante. Debe revisarse el sistema de frenos.",
  },
  {
    question: "¿Por qué vibra el coche cuando está parado con el motor encendido?",
    answer: "Suele apuntar al motor o a sus soportes: fallos de encendido por bujías, bobinas o inyectores, entradas de aire no previstas, cuerpo de mariposa sucio o soportes deteriorados. Un ralentí muy irregular acompañado de avisos del motor requiere diagnóstico.",
  },
  {
    question: "¿Por qué tiembla el coche al acelerar?",
    answer: "Pueden ser juntas homocinéticas, palieres o ejes de transmisión, especialmente si la vibración aumenta bajo carga. También hay que descartar fallos de combustión o neumáticos dañados. El comportamiento exacto ayuda al mecánico a localizar la causa.",
  },
  {
    question: "¿Un neumático puede hacer que todo el coche vibre?",
    answer: "Sí. Un neumático desequilibrado, deformado, dañado por dentro o con desgaste irregular puede provocar vibraciones. Si hay un bulto o daño estructural, no basta con equilibrarlo: debe inspeccionarse y sustituirse cuando corresponda.",
  },
  {
    question: "¿Cómo registro reparaciones relacionadas con vibraciones?",
    answer: "Guarda en CarCare Diary el tipo de servicio, fecha, kilometraje y síntomas. Añade si se equilibraron ruedas, cambiaron discos, repararon soportes o se revisó la transmisión. Anotar si el problema se resolvió permite consultar el historial cuando reaparezca.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Vibraciones del coche",
  hero: {
    category: "Diagnóstico de problemas",
    readTime: "5 min de lectura",
    title: "¿Por qué tiembla o vibra mi coche?",
    lede: "La pista más útil es **cuándo aparece la vibración**. Si ocurre a alta velocidad, suele relacionarse con ruedas o neumáticos. Al frenar, puede apuntar a discos o pinzas. Al ralentí, a motor y soportes. Durante la aceleración, a transmisiones, juntas homocinéticas o fallos de combustión. Las causas van de pequeños desequilibrios a defectos que afectan a la seguridad.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  prefaceCallout: {
    title: "Importante",
    body: "Si una vibración aparece de repente, afecta a la dirección o al frenado, o resulta intensa, detente con seguridad y solicita inspección.",
  },
  shortAnswer: {
    label: "Respuesta rápida",
    body: "**A alta velocidad:** equilibrado de ruedas, neumáticos o rodamientos. **Al frenar:** discos y pinzas. **Al ralentí:** fallos de encendido, soportes del motor o admisión. **Al acelerar:** palieres, juntas homocinéticas, encendido o transmisión. El patrón orienta la búsqueda, pero no confirma un diagnóstico.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Detente y solicita revisión si",
      body: "El coche comienza a temblar violentamente o pierde estabilidad. Hay vibraciones fuertes al frenar, con desviación o pérdida de capacidad de frenado. Aparece tras un golpe, bache o posible daño de una rueda. Hay ruidos metálicos intensos, comportamiento anormal o advertencias críticas del motor.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Posibles causas según cuándo vibra" },
    { type: "subheading", text: "Vibra a velocidad elevada" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Ruedas desequilibradas:** una distribución irregular de peso causa oscilaciones que aumentan con la velocidad y pueden ser más perceptibles en una franja determinada. Un equilibrado permite comprobarlo.",
        "**Neumático deformado o con irregularidades internas:** diferencias de rigidez, deformaciones o daños pueden generar vibración aunque la cubierta parezca normal por fuera.",
        "**Rodamiento de rueda desgastado:** puede producir zumbido y vibraciones que cambian con la velocidad y con la carga lateral del vehículo. Necesita revisión por seguridad.",
        "**Árbol de transmisión o juntas desgastadas:** en ciertos vehículos, un eje deformado o una junta deteriorada puede vibrar a velocidades concretas.",
      ],
    },
    { type: "subheading", text: "Vibra cuando frenas" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Variaciones en la superficie o espesor de los discos:** el contacto irregular con las pastillas provoca pulsaciones en el pedal y, a veces, en el volante. A menudo se describe como «discos alabeados», aunque también puede deberse a depósitos o variaciones de espesor.",
        "**Pinza que no libera correctamente:** puede crear frenada desigual, exceso de temperatura y vibración; a veces también olor a quemado de una rueda.",
      ],
    },
    { type: "subheading", text: "Vibra al ralentí" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Fallo de encendido del motor:** una bujía, bobina o inyector defectuoso puede hacer que un cilindro trabaje de forma irregular. El ralentí se vuelve inestable y el motor tiembla.",
        "**Soporte de motor deteriorado:** los soportes aíslan las vibraciones normales del motor. Al desgastarse, transmiten más movimiento a la carrocería.",
        "**Fuga de vacío o problema de admisión:** la entrada de aire no medida puede alterar la mezcla y causar un ralentí irregular.",
      ],
    },
    { type: "subheading", text: "Vibra cuando aceleras" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Junta homocinética o palier en mal estado:** algunas averías aparecen especialmente bajo carga, al acelerar, y pueden variar al girar.",
        "**Fallo de combustión:** bujías, bobinas o alimentación de combustible pueden provocar tirones junto con vibraciones.",
        "**Neumáticos, soportes o transmisión:** también pueden intervenir daños de ruedas, soportes de motor o un eje de transmisión deteriorado.",
      ],
    },
    { type: "heading", text: "Cómo puede ayudar el historial de mantenimiento" },
    { type: "paragraph", text: "Comprueba si la vibración empezó después de montar neumáticos, equilibrar ruedas, sustituir discos, reparar la suspensión o realizar trabajos en motor o transmisión. El kilometraje y la fecha ayudan a relacionar el síntoma con una intervención concreta." },
    { type: "heading", text: "Cómo documentar vibraciones y reparaciones" },
    { type: "paragraph", text: "Anota el momento en que aparece: velocidad aproximada, frenada, aceleración, ralentí, temperatura del motor y condiciones de la carretera. Registra también el trabajo realizado y si la vibración desapareció. En CarCare Diary puedes guardar esas observaciones en las entradas de mantenimiento." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Por qué vibra el volante", href: "/es/blog/volante-vibra-causas" },
        { label: "Cuándo cambiar los discos de freno", href: "/es/blog/cuando-cambiar-discos-freno" },
        { label: "Desgaste irregular de neumáticos", href: "/es/blog/desgaste-irregular-neumaticos-causas" },
        { label: "Cuándo cambiar los amortiguadores", href: "/es/blog/cuando-cambiar-amortiguadores-coche" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "coche-vibra-causas",
  cta: {
    kind: "symptom",
    headline: "Anota los síntomas y las reparaciones de tu coche",
    endHeadline: "Guarda el historial de ruedas, frenos y motor",
    image: "log",
    subtitle: "Registra cuándo aparece la vibración y qué se reparó después.",
    endSubtitle: "Consulta el historial de cada vehículo en CarCare Diary.",
    imageAlt: "Pantalla de CarCare Diary para registrar síntomas y reparaciones",
  },
  seo: {
    title: "Por qué vibra el coche al conducir o frenar | CarCare Diary",
    description: "Identifica posibles causas de las vibraciones del coche según aparezcan a alta velocidad, al frenar, al ralentí o al acelerar.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/why-is-my-car-shaking" },
      { hreflang: "fr", path: "/fr/blog/voiture-vibre-tremble-causes" },
      { hreflang: "de", path: "/de/blog/auto-vibriert-ursachen" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/why-is-my-car-shaking" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whyIsMyCarShakingEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
