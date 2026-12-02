import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/preparar-coche-viaje-largo";

const faqs = [
  {
    question: "¿Cuánto tiempo antes de viajar debo revisar el coche?",
    answer: "Lo ideal es hacer la revisión general con una o dos semanas de margen, especialmente si sospechas que necesitará una reparación. El día previo comprueba de nuevo neumáticos, líquidos y luces. Si detectas problemas de frenado o neumáticos dañados, no salgas sin resolverlos.",
  },
  {
    question: "¿Debería hacer una revisión en el taller antes de un viaje largo?",
    answer: "Si se aproxima el mantenimiento programado, has tenido averías recientes o notas síntomas anormales, merece la pena revisarlo antes de salir. No siempre hace falta un servicio completo si todo está al día, pero el manual y el estado real del coche deben guiar la decisión.",
  },
  {
    question: "¿Qué hago si el coche se avería durante el viaje?",
    answer: "Detente en un lugar seguro, enciende las luces de emergencia según corresponda, protege a los ocupantes y contacta con asistencia. No intentes continuar si hay sobrecalentamiento, pérdida de frenos, problemas graves de dirección o neumáticos dañados. Respeta las normas locales al señalizar una avería.",
  },
  {
    question: "¿Cómo debo comprobar la presión de los neumáticos?",
    answer: "Mídela con los neumáticos fríos y compárala con la presión recomendada en la pegatina de la puerta o en el manual. Ajusta según la carga cuando el fabricante lo indique; no utilices como objetivo la cifra máxima grabada en el flanco.",
  },
  {
    question: "¿Un viaje largo cambia el intervalo de cambio de aceite?",
    answer: "No automáticamente. Sigue la recomendación del fabricante según el tipo de uso y las condiciones de conducción. Si el cambio de aceite ya está próximo o retrasado, puede ser razonable hacerlo antes del viaje en lugar de superarlo durante la ruta.",
  },
  {
    question: "¿Cómo registro la revisión antes del viaje en CarCare Diary?",
    answer: "Añade una entrada con la fecha, el kilometraje y el tipo de mantenimiento o inspección, y escribe las piezas revisadas y los resultados en las notas. Así podrás recordar qué comprobaste antes del viaje y consultar el historial más adelante.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Preparar el coche para viajar",
  hero: {
    category: "Guías",
    readTime: "6 min de lectura",
    title: "¿Cómo preparar el coche para un viaje largo?",
    lede: "Antes de salir a carretera, revisa los **niveles de líquidos, el estado y la presión de los neumáticos, los frenos, la batería, las luces y los limpiaparabrisas**. Lleva además el equipo necesario para resolver una incidencia y revisa si se acerca alguna intervención de mantenimiento. Una comprobación sencilla realizada con tiempo puede evitar sorpresas lejos de casa.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Comprueba aceite, refrigerante y líquido de frenos; revisa los cuatro neumáticos y el de repuesto, el funcionamiento de las luces y el estado de frenos, batería y correa de accesorios. Añade el equipo de emergencia y guarda las revisiones realizadas con fecha y kilometraje. Si detectas un problema de seguridad, soluciónalo **antes de iniciar el viaje**.",
  },
  blocks: [
    {
      type: "callout",
      tone: "warning",
      title: "Antes de salir",
      body: "Un bulto en el flanco, frenos esponjosos, sobrecalentamiento o un nivel de líquidos claramente bajo **no se resuelven en la carretera**. Revisa el coche con tiempo y no inicies el viaje si hay un problema de seguridad.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "1. Comprobar los líquidos" },
    {
      type: "list",
      variant: "check",
      items: [
        "**Aceite del motor:** comprueba nivel y estado según el manual del vehículo. Si está muy bajo o el cambio está vencido, atiéndelo antes de salir.",
        "**Refrigerante:** mira el nivel del depósito de expansión **solo con el motor frío**. Un nivel insuficiente aumenta el riesgo de sobrecalentamiento, especialmente en viajes largos o con calor.",
        "**Líquido de frenos:** normalmente debe encontrarse entre MIN y MAX. Un nivel muy bajo puede indicar desgaste o fuga y necesita revisión profesional.",
        "**Líquido lavaparabrisas:** rellénalo. El polvo, los insectos y la lluvia pueden empeorar la visibilidad rápidamente.",
        "**Líquido de dirección asistida (si existe):** en sistemas hidráulicos, verifica el nivel. Los coches con dirección eléctrica no tienen ese depósito.",
      ],
    },
    { type: "heading", text: "2. Revisar los neumáticos y la rueda de repuesto" },
    {
      type: "list",
      variant: "check",
      items: [
        "**Presión:** mide con los neumáticos fríos las cuatro ruedas y la de repuesto, si la hay. Usa el valor recomendado en la etiqueta del vehículo, no la presión máxima del flanco.",
        "**Profundidad del dibujo:** inspecciona cada neumático y respeta el mínimo legal aplicable al país y la temporada. Un neumático gastado pierde agarre, sobre todo con lluvia. **1,6 mm** no es un umbral universal.",
        "**Daños visibles:** busca cortes, bultos, deformaciones y desgaste desigual. Un bulto lateral puede indicar daño estructural y exige sustituir el neumático.",
        "**Rueda de repuesto o kit antipinchazos:** comprueba el estado, la presión y que tienes las herramientas adecuadas. Un kit de sellado solo sirve para ciertos pinchazos pequeños.",
      ],
    },
    { type: "heading", text: "3. Comprobar frenos y componentes mecánicos" },
    {
      type: "list",
      variant: "check",
      items: [
        "**Frenos:** si el pedal se siente esponjoso, el coche tira hacia un lado, aparecen vibraciones o se oyen chirridos y roces intensos, hazlos revisar antes de viajar. Las bajadas largas exigen mucho al sistema.",
        "**Batería:** si tiene varios años o ha fallado recientemente, solicita una prueba de estado. Es preferible descubrir una batería débil antes que en una parada remota.",
        "**Correa de accesorios:** busca grietas, deshilachados o superficies brillantes. Según el modelo, puede accionar el alternador y otros componentes importantes.",
        "**Filtro de aire del motor:** si está muy sucio o su sustitución está vencida, revisa o cambia el filtro según la recomendación del fabricante.",
        "**Escobillas limpiaparabrisas:** pruébalas. Si dejan rayas, saltan o no limpian bien, conviene sustituirlas antes de una ruta larga.",
      ],
    },
    { type: "heading", text: "4. Revisar las luces" },
    {
      type: "list",
      variant: "check",
      items: [
        "**Luces de cruce y carretera:** comprueba que funcionen en ambos lados.",
        "**Luces traseras, de freno e intermitentes:** si es posible, pide ayuda a otra persona para comprobarlas. Un piloto de freno averiado incrementa el riesgo de alcance.",
        "**Antinieblas y luz antiniebla trasera, si están instaladas:** verifica que funcionen antes de conducir con visibilidad reducida.",
      ],
    },
    { type: "heading", text: "5. Qué llevar en el coche" },
    {
      type: "list",
      variant: "check",
      items: [
        "**Cables de arranque o arrancador portátil:** útiles ante una batería descargada; utilízalos siguiendo el procedimiento del fabricante.",
        "**Herramientas básicas y equipo antipinchazos:** compresor, kit de reparación permitido o rueda de repuesto con herramientas compatibles.",
        "**Eslinga o cable de remolque:** solo cuando su uso sea adecuado para el vehículo y esté permitido por la normativa local.",
        "**Linterna:** para comprobar el vehículo si te detienes de noche.",
        "**Cable de carga y batería externa:** para mantener disponibles el móvil, la navegación y las llamadas de emergencia.",
        "**Teléfonos de asistencia:** guarda los de tu aseguradora, asistencia en carretera y servicios de emergencia.",
      ],
    },
    { type: "paragraph", text: "Las obligaciones sobre chaleco, triángulos, baliza y otros elementos cambian según el país. Confirma los requisitos de las rutas por las que vas a circular." },
    { type: "heading", text: "¿Con cuánta antelación debo revisar el coche?" },
    { type: "paragraph", text: "Haz una comprobación básica **una o dos semanas antes** del viaje para tener margen si hay que pedir una pieza o una cita en el taller. Revisa de nuevo presión, líquidos y luces el día anterior o antes de salir. Si el vehículo tiene síntomas anormales, no esperes a la fecha de partida para revisarlo." },
    { type: "heading", text: "Antes de salir, registra la revisión" },
    { type: "paragraph", text: "Anota los trabajos realizados, la fecha, el kilometraje, las piezas o líquidos utilizados y los resultados de la inspección. En CarCare Diary puedes guardar estos servicios en el historial del coche y consultar cuándo se hicieron. Registrar una revisión previa al viaje también ayuda a recordar qué quedaba pendiente después de regresar." },
    {
      type: "links",
      intro: "Guías relacionadas:",
      links: [
        { label: "Lista de mantenimiento del coche", href: "/es/blog/lista-mantenimiento-coche" },
        { label: "Cuándo cambiar el aceite", href: "/es/blog/cuando-cambiar-aceite-motor" },
        { label: "Presión de los neumáticos", href: "/es/blog/cuando-revisar-presion-neumaticos" },
        { label: "Aplicación de mantenimiento del coche", href: "/es/app-mantenimiento-coche" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "preparar-coche-viaje-largo",
  cta: {
    kind: "checklist",
    headline: "Lleva las revisiones al día antes de cada viaje",
    endHeadline: "Guarda la revisión previa al viaje en CarCare Diary",
    image: "log",
    subtitle: "Anota fecha, kilometraje y lo que comprobaste antes de salir.",
    endSubtitle: "Consulta el historial de cada vehículo en CarCare Diary.",
    imageAlt: "Pantalla de CarCare Diary para registrar una revisión previa al viaje",
  },
  seo: {
    title: "Preparar el coche para un viaje largo: checklist | CarCare Diary",
    description: "Qué revisar antes de viajar en coche: aceite, refrigerante, neumáticos, frenos, batería, luces y equipo de emergencia.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/how-to-prepare-car-for-road-trip" },
      { hreflang: "fr", path: "/fr/blog/preparer-voiture-long-trajet" },
      { hreflang: "de", path: "/de/blog/auto-vor-langer-fahrt-pruefen" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/how-to-prepare-car-for-road-trip" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const howToPrepareCarForRoadTripEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
