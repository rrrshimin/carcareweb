import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/bateria-coche-se-descarga-constantemente";

const faqs = [
  {
    question: "¿Cómo sé si falla la batería o el alternador?",
    answer: "Una pista: si el coche arranca después de usar pinzas o cargar la batería, pero vuelve a descargarse tras poco tiempo de conducción, el alternador podría no estar recargándola. Si, en cambio, conserva la carga durante varios trayectos, quizá se trató de una descarga puntual. No es una prueba concluyente: un taller puede comprobar ambos componentes con equipos adecuados.",
  },
  {
    question: "¿Qué es un consumo parásito de la batería?",
    answer: "Es la corriente que sigue saliendo de la batería cuando el coche está apagado y debería encontrarse en reposo. Un consumo bajo es normal; el origen cita como referencia típica **menos de 50 mA**, aunque el valor aceptable varía por vehículo y equipamiento. Un consumo mucho mayor puede señalar un módulo, relé o accesorio que permanece activo. Para localizarlo se miden los circuitos con herramientas apropiadas.",
  },
  {
    question: "¿Los trayectos cortos pueden descargar la batería?",
    answer: "Sí, con el tiempo. Cada arranque utiliza bastante corriente y el alternador necesita cierto tiempo de funcionamiento para recuperarla. Si casi todos los desplazamientos duran menos de diez minutos, la batería puede ir perdiendo carga durante semanas. Un mantenedor de batería adecuado puede ser útil para vehículos usados casi siempre en recorridos cortos.",
  },
  {
    question: "¿Cuántos años dura una batería de coche?",
    answer: "Habitualmente entre **3 y 5 años**, pero influyen el calor, las costumbres de conducción, los accesorios y la calidad de la batería. Las descargas profundas repetidas acortan su duración. Saber cuándo se instaló la última es una referencia importante.",
  },
  {
    question: "¿Siempre se enciende el testigo de batería si falla el alternador?",
    answer: "No. Un alternador que todavía suministra algo de corriente, pero no la suficiente, puede no activar el aviso hasta que el voltaje cae mucho. Es posible que la batería se descargue progresivamente sin testigos. Si ocurre repetidamente y no aparece otra causa, conviene comprobar el alternador.",
  },
  {
    question: "¿Cómo llevo el historial de batería y sistema de carga?",
    answer: "Registra los cambios de batería con fecha, kilometraje, marca y características. Añade los arranques con pinzas, las pruebas del sistema eléctrico y las reparaciones del alternador. CarCare Diary permite guardar esos detalles en el historial del vehículo.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Batería del coche se descarga",
  hero: {
    category: "Diagnóstico de problemas",
    readTime: "5 min de lectura",
    title: "¿Por qué se descarga la batería del coche una y otra vez?",
    lede: "Una batería descargada una sola vez puede ser simplemente antigua o haberse quedado sin carga por un descuido. Pero si **vuelve a descargarse después de arrancar con pinzas o recargarla**, puede haber otro problema: un fallo del sistema de carga, un consumo eléctrico cuando el coche está apagado o trayectos tan cortos que no permiten reponer la energía usada al arrancar. Revisar estas posibilidades en orden ayuda a evitar la sustitución repetida de una batería que quizá no sea la causa.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  prefaceCallout: {
    title: "Importante",
    body: "Esta guía explica causas posibles, no diagnostica tu coche. Para valorar correctamente batería y alternador suelen hacer falta pruebas de carga y mediciones eléctricas realizadas con los instrumentos apropiados.",
  },
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Las causas frecuentes son una **batería envejecida, bornes corroídos, alternador defectuoso, consumo eléctrico parásito, muchos recorridos cortos o temperaturas extremas**. Si vuelve a agotarse después de una carga completa, conviene comprobar el alternador y el consumo con el vehículo apagado.",
  },
  blocks: [
    { type: "heading", text: "Causas habituales de descarga repetida" },
    { type: "subheading", text: "Batería antigua o deteriorada" },
    { type: "paragraph", text: "Muchas baterías duran entre **3 y 5 años**, aunque depende del clima y del uso. Con la edad pierden capacidad. Una batería puede mostrar una tensión aparentemente correcta en reposo y, aun así, ser incapaz de entregar la corriente necesaria para arrancar. Una **prueba de carga**, no solo una lectura de voltaje, permite evaluar mejor su estado." },
    { type: "subheading", text: "Bornes flojos, dañados o con corrosión" },
    { type: "paragraph", text: "Una conexión deficiente limita la corriente hacia el motor de arranque y desde el alternador hacia la batería. Una corrosión abundante puede impedir la carga correcta aunque alternador y batería funcionen bien. Revisa que los terminales estén limpios y los cables bien sujetos; si no sabes hacerlo con seguridad, acude a un taller." },
    { type: "subheading", text: "Alternador defectuoso" },
    { type: "paragraph", text: "El alternador recarga la batería con el motor en marcha. Si funciona mal, la carga puede ser insuficiente y la batería se va agotando. Entre las señales están el testigo de batería, los faros que se atenúan al ralentí o accesorios eléctricos que funcionan de forma extraña. Una descarga repetida tras conducir puede apuntar a este sistema." },
    { type: "subheading", text: "Consumo eléctrico parásito" },
    { type: "paragraph", text: "Al apagar el coche es normal que ciertos elementos, como el reloj o la alarma, consuman una pequeña cantidad de corriente. Pero un relé defectuoso, un módulo que no entra en reposo o un accesorio añadido y mal conectado pueden vaciar incluso una batería sana durante la noche. Para localizar el circuito responsable hay que medir el consumo y realizar comprobaciones sistemáticas." },
    { type: "subheading", text: "Trayectos demasiado cortos" },
    { type: "paragraph", text: "Arrancar un motor consume mucha energía. Si casi todos los desplazamientos duran menos de **10-15 minutos**, el alternador podría no tener tiempo de recuperarla por completo, sobre todo con frío y otros consumos eléctricos. Con el tiempo, la carga disminuye. Recorridos más largos ocasionales o un cargador-mantenedor adecuado pueden ayudar." },
    { type: "subheading", text: "Temperaturas extremas" },
    { type: "paragraph", text: "El frío reduce la capacidad disponible y puede impedir el arranque de una batería que funcionaba durante el verano. El calor, por su parte, acelera su envejecimiento. Una batería ya debilitada suele mostrar sus problemas al bajar la temperatura." },
    { type: "subheading", text: "Luz o accesorio encendido" },
    { type: "paragraph", text: "La iluminación interior, del maletero o de la guantera puede agotar una batería en una noche. Algunos coches cortan estos consumos automáticamente, otros no. También conviene revisar los accesorios instalados posteriormente que sigan consumiendo corriente con el contacto quitado." },
    { type: "heading", text: "Qué comprobar primero" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Antigüedad de la batería: si tiene más de 3-4 años, merece una revisión.",
        "Corrosión, daños o conexiones flojas en los terminales.",
        "Luces o accesorios que hayan quedado encendidos.",
        "Si el problema aparece solo después de varios días sin utilizar el vehículo.",
        "Si vuelve a descargarse incluso tras cargarla por completo y conducir normalmente.",
      ],
    },
    { type: "primaryCta" },
    { type: "heading", text: "Qué puede revelar el historial del coche" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Fecha del último cambio de batería, marca y especificaciones.",
        "Episodios anteriores de arranque con pinzas y su frecuencia.",
        "Comprobaciones o reparaciones previas del alternador y sistema de carga.",
        "Trabajos eléctricos recientes y accesorios añadidos al vehículo.",
      ],
    },
    { type: "heading", text: "Cómo registrar averías de batería y carga" },
    { type: "paragraph", text: "En CarCare Diary puedes anotar cada cambio de batería con fecha, kilometraje y modelo instalado, además de las pruebas de carga, reparaciones del alternador y episodios de descarga. Conocer la edad real de la batería ayuda mucho cuando el problema se repite." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Cuándo cambiar la batería del coche", href: "/es/blog/cuando-cambiar-bateria-coche" },
        { label: "Por qué el coche no arranca", href: "/es/blog/por-que-mi-coche-no-arranca" },
        { label: "Plan de mantenimiento por kilómetros", href: "/es/blog/mantenimiento-coche-por-kilometros" },
        { label: "Aplicación de mantenimiento del coche", href: "/es/app-mantenimiento-coche" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "bateria-coche-se-descarga-constantemente",
  cta: {
    kind: "symptom",
    headline: "Guarda los cambios de batería y las reparaciones eléctricas",
    endHeadline: "Un historial claro para localizar problemas repetidos de batería",
    image: "log",
    subtitle: "Registra pinzas, pruebas de carga y el modelo instalado con fecha y kilometraje.",
    endSubtitle: "Consulta el historial eléctrico de cada vehículo en CarCare Diary.",
    imageAlt: "Pantalla de CarCare Diary para registrar un cambio de batería",
  },
  seo: {
    title: "Batería del coche se descarga: causas y soluciones | CarCare Diary",
    description: "Descubre por qué la batería del coche se descarga una y otra vez: alternador, consumo parásito, trayectos cortos y qué revisar.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/why-does-my-car-battery-keep-dying" },
      { hreflang: "fr", path: "/fr/blog/batterie-voiture-se-decharge-souvent" },
      { hreflang: "de", path: "/de/blog/autobatterie-immer-wieder-leer" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/why-does-my-car-battery-keep-dying" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const whyDoesMyCarBatteryKeepDyingEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
