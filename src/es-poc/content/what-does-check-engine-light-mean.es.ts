import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/testigo-motor-encendido-causas";

const faqs = [
  {
    question: "¿Puedo conducir con el testigo del motor encendido?",
    answer: "Si la luz está fija y no hay otros síntomas, puede ser posible conducir con precaución hasta un taller, pero no debes posponer el diagnóstico indefinidamente. **Si parpadea**, el problema es más urgente: a menudo indica fallos de combustión activos que pueden sobrecalentar y dañar el catalizador. Reduce la velocidad, evita acelerar con fuerza, detente cuando sea seguro y solicita revisión cuanto antes.",
  },
  {
    question: "¿Qué diferencia hay entre una luz fija y una intermitente?",
    answer: "La luz fija indica un fallo registrado que puede no ser crítico de inmediato. La intermitente suele señalar un fallo activo, por ejemplo un fallo de combustión, que necesita atención rápida. Seguir conduciendo con fallos de combustión puede estropear el catalizador, cuya sustitución suele ser cara.",
  },
  {
    question: "¿Cómo averiguo qué código de error ha activado el testigo?",
    answer: "Puedes leerlo con un escáner OBD-II, pedir una lectura en un taller o concesionario, o utilizar un lector de códigos en una tienda de recambios que ofrezca el servicio. El código no determina por sí solo la causa raíz: identifica el sistema o sensor que ha detectado la anomalía, que después debe comprobarse.",
  },
  {
    question: "¿Puede apagarse solo el testigo del motor?",
    answer: "Sí, si desaparece la condición que activó el aviso. Por ejemplo, tras cerrar un tapón de combustible suelto, el sistema puede apagar la luz después de varios ciclos de conducción. Si el problema persiste, seguirá encendida o volverá a aparecer. Borrar el código sin reparar el fallo puede retrasar un diagnóstico correcto.",
  },
  {
    question: "¿Es lo mismo el testigo del motor que el aviso de mantenimiento?",
    answer: "No. El testigo de avería del motor, normalmente representado por el contorno de un motor, indica que el sistema de diagnóstico OBD ha detectado un fallo. El aviso de mantenimiento, que puede mostrar una llave inglesa o un mensaje de revisión, recuerda que se aproxima un servicio programado por tiempo o kilometraje. Son alertas distintas.",
  },
  {
    question: "¿Cómo llevo un historial de reparaciones por avisos del motor?",
    answer: "Cuando un taller lea el código y se repare la avería, registra el código, el diagnóstico, los componentes reparados o sustituidos, la fecha y el kilometraje. En CarCare Diary puedes incluir esos datos en las notas de mantenimiento para consultarlos si aparece otro fallo en el futuro.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Testigo del motor encendido",
  hero: {
    category: "Problemas y averías",
    readTime: "5 min de lectura",
    title: "¿Qué significa el testigo de avería del motor?",
    lede: "El testigo de avería del motor, también llamado **Check Engine** o indicador de fallo (MIL), se enciende cuando el sistema de diagnóstico del coche registra un código de error. Una luz fija indica que debes investigar el problema pronto. **Si parpadea, detente en cuanto puedas hacerlo con seguridad**: puede señalar fallos de combustión activos capaces de dañar el catalizador. Hay cientos de causas posibles, desde un tapón del depósito mal cerrado hasta un sensor de oxígeno defectuoso. Para saber qué provocó el aviso hay que leer el código con un escáner OBD.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Una **luz de avería del motor fija** indica que el vehículo ha registrado un fallo que normalmente no exige una parada inmediata, pero sí una revisión. Una **luz intermitente** es más urgente: puede indicar fallos de encendido activos. Reduce la velocidad, evita aceleraciones fuertes y detente en un lugar seguro para pedir revisión. Lee el código con un escáner OBD-II o acude al taller para identificar el sistema afectado.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Importante",
      body: "Esta guía describe causas frecuentes, pero no sustituye un diagnóstico. Un código señala un sistema o sensor, no necesariamente la pieza averiada. Si el testigo parpadea o el coche pierde potencia, funciona mal o presenta síntomas que afectan a la seguridad, solicita asistencia cuanto antes.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Luz fija o intermitente: cuál es la diferencia" },
    {
      type: "callout",
      tone: "warning",
      title: "Testigo del motor fijo",
      body: "Se ha almacenado un código de avería. El sistema detectó una anomalía que puede haber dejado de estar activa. Si no hay otros síntomas, suele ser posible conducir con precaución hasta un taller, pero no debes ignorar el aviso indefinidamente: conviene leer el código e investigar la causa.",
    },
    {
      type: "callout",
      tone: "danger",
      title: "Testigo del motor parpadeante",
      body: "Indica un fallo activo, a menudo un fallo de combustión en uno o más cilindros. Reduce la velocidad y evita exigir esfuerzo al motor. Detente cuando sea seguro y solicita revisión lo antes posible para evitar que el combustible sin quemar llegue al escape y dañe el catalizador.",
    },
    { type: "heading", text: "Qué comprobar primero" },
    {
      type: "list",
      variant: "steps",
      items: [
        "**Tapón del depósito:** comprueba que está bien cerrado; es una causa común y sencilla.",
        "**Otros síntomas:** observa si hay funcionamiento irregular, pérdida de potencia u olores extraños.",
        "**Estado de la luz:** anota si permanece fija o parpadea.",
        "**Código de avería:** léelo con un escáner OBD-II o pide una lectura en un taller o tienda de recambios que ofrezca ese servicio.",
        "**No borres el código** sin entender y solucionar la causa.",
      ],
    },
    { type: "heading", text: "Causas frecuentes del testigo del motor" },
    { type: "paragraph", text: "Son ejemplos comunes, no una lista exhaustiva. Un código orienta hacia un sistema o sensor, pero para diagnosticar la avería hace falta investigar más allá de su lectura." },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Tapón del depósito flojo, dañado o ausente",
          items: [
            "Es una de las causas más sencillas y frecuentes. Un tapón mal cerrado permite que escapen vapores de combustible y puede activar una avería del sistema de emisiones evaporativas. Apretarlo y circular varios ciclos puede hacer desaparecer el aviso si era la única causa.",
          ],
          variant: "bullet",
        },
        {
          title: "Fallo del sensor de oxígeno (sonda lambda)",
          items: [
            "Las sondas lambda analizan los gases de escape para ayudar a ajustar la mezcla de combustible. Si fallan, pueden aumentar el consumo y las emisiones, además de generar códigos de avería.",
          ],
          variant: "bullet",
        },
        {
          title: "Fallos de combustión en uno o varios cilindros",
          items: [
            "Un cilindro no está quemando correctamente la mezcla. Puede deberse a bujías, bobinas, inyectores o problemas de compresión. Los fallos de combustión pueden hacer parpadear el testigo y dañar el catalizador.",
          ],
          variant: "bullet",
        },
        {
          title: "Eficiencia insuficiente del catalizador",
          items: [
            "El catalizador reduce las emisiones nocivas. Un código de baja eficiencia puede indicar deterioro del propio catalizador, pero también problemas previos, como una sonda lambda defectuosa o fallos de combustión persistentes.",
          ],
          variant: "bullet",
        },
        {
          title: "Fallo del sensor de masa de aire (MAF)",
          items: [
            "El sensor MAF mide el aire que entra en el motor. La centralita utiliza esa información para calcular cuánto combustible inyectar. Si está sucio o falla, el motor puede funcionar irregularmente y registrar errores.",
          ],
          variant: "bullet",
        },
        {
          title: "Fallo del sistema EVAP",
          items: [
            "El sistema de emisiones evaporativas retiene los vapores del depósito. Una fuga, incluido un tapón mal cerrado, puede activar códigos EVAP. Muchas veces no provoca síntomas de conducción evidentes, pero requiere revisión.",
          ],
          variant: "bullet",
        },
        {
          title: "Bujía o bobina de encendido defectuosa",
          items: [
            "Las bujías gastadas y las bobinas averiadas pueden causar fallos de combustión. Los códigos que identifican el cilindro afectado ayudan a acotar el diagnóstico.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Qué información del mantenimiento puede ayudar" },
    {
      type: "list",
      variant: "check",
      items: [
        "Historial de cambios de bujías y trabajos de encendido: los fallos de combustión son una causa habitual del aviso.",
        "Cambios del filtro de aire y del filtro de combustible: pueden influir en el funcionamiento del motor.",
        "Historial de cambios de aceite: el aceite muy degradado puede afectar a determinados sistemas y sensores.",
        "Códigos de avería y reparaciones anteriores.",
        "Trabajos recientes cerca de sensores o componentes del sistema de emisiones.",
      ],
    },
    { type: "heading", text: "Cómo registrar las reparaciones relacionadas con el testigo de avería del motor" },
    { type: "paragraph", text: "Después de diagnosticar y reparar un fallo, guarda el código, qué se encontró, qué se cambió o ajustó, la fecha y el kilometraje. CarCare Diary permite añadir notas detalladas a cada registro para mantener un historial claro de avisos, diagnósticos y reparaciones durante la vida del vehículo." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Cuándo cambiar las bujías", href: "/blog/when-to-replace-spark-plugs" },
        { label: "Cuándo cambiar el aceite del motor", href: "/es/blog/cuando-cambiar-aceite-motor" },
        { label: "Cuándo cambiar el filtro de aire del motor", href: "/blog/when-to-replace-engine-air-filter" },
        { label: "App de historial de mantenimiento", href: "/es/app-historial-mantenimiento-coche" },
        { label: "App de mantenimiento del coche", href: "/es/app-mantenimiento-coche" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "testigo-motor-encendido-causas",
  cta: {
    kind: "symptom",
    headline: "Guarda el código, la reparación y el kilometraje",
    endHeadline: "Conserva un historial de todas las reparaciones",
    image: "log",
    subtitle: "Documenta las averías diagnosticadas y los trabajos realizados en tu coche.",
    endSubtitle: "Consulta fácilmente los códigos y mantenimientos anteriores cuando los necesites.",
    imageAlt: "Pantalla de CarCare Diary para añadir un registro de mantenimiento",
  },
  seo: {
    title: "Testigo del motor encendido: causas y qué hacer | CarCare Diary",
    description: "Descubre qué indica la luz de avería del motor, cuándo es urgente, cómo leer los códigos OBD-II y cómo documentar las reparaciones.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/what-does-check-engine-light-mean" },
      { hreflang: "fr", path: "/fr/blog/voyant-moteur-allume-signification" },
      { hreflang: "de", path: "/de/blog/motorkontrollleuchte-leuchtet-ursachen" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/what-does-check-engine-light-mean" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whatDoesCheckEngineLightMeanEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
