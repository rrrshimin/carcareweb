import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/es/blog/checklist-comprar-coche-segunda-mano";

const faqs = [
  {
    question: "¿Conviene contratar siempre una inspección antes de comprar?",
    answer:
      "Sí, sobre todo si el gasto es importante. Un mecánico independiente, preferiblemente con elevador, puede examinar daños, fugas y desgaste que no se ven en una revisión visual o una prueba de conducción. El coste suele ser moderado frente a una avería oculta. También merece la pena aunque compres a un concesionario.",
  },
  {
    question: "¿Qué documentos de mantenimiento debería tener un coche usado?",
    answer:
      "Lo ideal son justificantes de cambios regulares de aceite con kilometraje, mantenimientos importantes (correa de distribución, refrigerante, aceite de transmisión), trabajos de neumáticos y frenos, y reparaciones anteriores. Un historial constante es una buena señal; los grandes periodos sin información, sobre todo con muchos kilómetros, son un riesgo. Pide facturas o un libro de mantenimiento siempre que sea posible.",
  },
  {
    question: "¿Qué es un historial compartido de CarCare Diary?",
    answer:
      "El propietario puede generar un enlace público a los mantenimientos que ha registrado en la aplicación. Como comprador, puedes pedirlo para ver servicios, cambios de aceite, reparaciones y notas anotadas antes de ir a ver el coche. Esos datos son los que el usuario ha introducido: un enlace público no es un historial oficial verificado ni un informe independiente del estado del vehículo.",
  },
  {
    question: "¿Cómo puedo saber si un coche ha sufrido un accidente?",
    answer:
      "Holguras desiguales entre paneles, diferencias de pintura y masilla visible pueden dar pistas. En muchos mercados, informes de historial (Carfax, AutoCheck o equivalentes locales) recogen determinados accidentes, reclamaciones y cambios de propietario. Una inspección en elevador también puede mostrar reparaciones estructurales ocultas por la carrocería.",
  },
  {
    question: "¿Qué problemas caros conviene detectar antes de comprar un coche usado?",
    answer:
      "Una junta de culata dañada o una culata agrietada, averías graves de transmisión automática, rotura de la correa de distribución en motores de interferencia, corrosión estructural importante y fugas activas de aceite del motor o de la caja de cambios. Algunas reparaciones pueden igualar o superar el valor del coche. Una inspección previa debería centrarse especialmente en estos puntos.",
  },
  {
    question: "¿Puedo negociar el precio según los resultados de la inspección?",
    answer:
      "Sí. Los problemas detectados son motivos legítimos para negociar. Puedes pedir que se reparen antes de la entrega, reducir el precio según un presupuesto o desistir de la compra. Un informe y un presupuesto de taller por escrito ayudan a que la negociación sea más clara.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Lista para revisar un coche de segunda mano",
  hero: {
    category: "Guías",
    readTime: "7 min de lectura",
    title: "Lista para revisar un coche de segunda mano",
    lede: "Comprar un coche de segunda mano implica confiar en información que no siempre puedes comprobar a simple vista. El vehículo puede estar limpio y funcionar bien en una vuelta corta, y aun así ocultar mantenimiento atrasado, daños antiguos o problemas mecánicos que aparecen después. Una inspección sistemática del exterior, el habitáculo, el compartimento del motor, los bajos y la conducción reduce el riesgo de una reparación cara. **No sustituye una inspección independiente** de un taller antes de comprar.",
  },
  lastUpdatedLabel: "Última actualización: diciembre de 2026",
  shortAnswer: {
    label: "Respuesta rápida",
    body: "Antes de comprar, revisa **holguras entre paneles y diferencias de pintura, óxido, desgaste de neumáticos, estado del aceite y del refrigerante, todos los testigos, frenado y dirección durante la prueba de conducción, y el historial de mantenimiento disponible**. Para una compra importante, es muy recomendable que un mecánico independiente inspeccione el coche antes de cerrar la operación.",
  },
  blocks: [
    { type: "heading", text: "1. Revisión exterior: carrocería, pintura, neumáticos y luces" },
    { type: "subheading", text: "Separaciones y alineación entre paneles" },
    {
      type: "paragraph",
      text: "Los huecos desiguales entre puertas, capó, aletas o parachoques pueden indicar daños por accidente o reparaciones. Observa los empalmes con atención; bordes irregulares o restos de masilla merecen una explicación.",
    },
    { type: "subheading", text: "Diferencias de color entre paneles" },
    {
      type: "paragraph",
      text: "Una pequeña variación entre piezas adyacentes puede significar que un panel se repintó tras una reparación. Revísalo con luz natural y desde distintos ángulos.",
    },
    { type: "subheading", text: "Óxido, burbujas en la pintura y corrosión" },
    {
      type: "paragraph",
      text: "Presta especial atención a los pasos de rueda, umbrales, bajos de las puertas, juntas de las ventanas y el suelo del maletero. El óxido superficial puede ocultar corrosión más profunda. El óxido estructural debe valorarlo un profesional.",
    },
    { type: "subheading", text: "Cristales: impactos, grietas o delaminación" },
    {
      type: "paragraph",
      text: "Comprueba el parabrisas, las ventanillas laterales y la luneta. Las grietas y los impactos grandes pueden afectar a la seguridad y añadir un coste. Las zonas blanquecinas o empañadas entre las capas del cristal pueden indicar delaminación.",
    },
    { type: "subheading", text: "Estado y patrón de desgaste de los neumáticos" },
    {
      type: "paragraph",
      text: "Revisa la profundidad del dibujo y el estado de las cuatro ruedas. Un borde interior muy gastado puede apuntar a problemas de alineación; un desgaste ondulado, a amortiguadores deteriorados. Neumáticos de marcas o modelos distintos pueden indicar un recambio orientado a reducir gastos, pero por sí solos no demuestran un mal cuidado.",
    },
    { type: "subheading", text: "Luces: grietas, humedad y lentes opacas" },
    {
      type: "paragraph",
      text: "Comprueba que todas las luces funcionan, si las cubiertas están agrietadas y si hay humedad o un amarilleo fuerte en los faros. Una mala iluminación reduce la seguridad y puede complicar la inspección técnica.",
    },
    { type: "heading", text: "2. Revisión del interior: kilometraje, electricidad y humedad" },
    { type: "subheading", text: "Kilometraje y coherencia con el desgaste" },
    {
      type: "paragraph",
      text: "Comprueba que la lectura del cuentakilómetros encaje con la edad y el estado del coche. Pedales, volante, laterales de asientos o palanca de cambios muy gastados en un vehículo supuestamente poco usado son motivo para investigar. Los justificantes de mantenimiento y, si existen, informes de inspección ayudan a contrastar la cifra.",
    },
    { type: "subheading", text: "Testigos del cuadro al dar contacto" },
    {
      type: "paragraph",
      text: "Da el contacto según el procedimiento del vehículo: los indicadores relevantes deberían encenderse un momento como autocomprobación y apagarse después. Lo que se muestra varía según el modelo. Los testigos que quedan encendidos o aparecen en marcha hay que aclararlos antes de comprar.",
    },
    { type: "subheading", text: "Aire acondicionado y calefacción" },
    {
      type: "paragraph",
      text: "Pon el climatizador en frío máximo y después en calor. Si enfría poco, puede haber pérdida de refrigerante, un problema de compresor u otros defectos. No des por hecho que basta una recarga barata.",
    },
    { type: "subheading", text: "Mandos, interruptores y elevalunas" },
    {
      type: "paragraph",
      text: "Prueba ventanillas eléctricas, retrovisores, ajustes de asientos, infoentretenimiento, tomas USB y el resto de mandos. Muchas averías pequeñas se acumulan rápido en costes de reparación.",
    },
    { type: "subheading", text: "Estado y ajuste de los asientos" },
    {
      type: "paragraph",
      text: "Todos deben ajustarse y bloquearse correctamente. Busca roturas, manchas o señales de humedad en la tapicería, como olor a moho o cercos de agua.",
    },
    { type: "subheading", text: "Olores dentro del coche" },
    {
      type: "paragraph",
      text: "Un olor a humedad o moho puede indicar filtraciones: toca la moqueta y revisa el revestimiento del maletero. El olor persistente a tabaco suele ser difícil de eliminar por completo.",
    },
    { type: "subheading", text: "Maletero y zona de la rueda de repuesto" },
    {
      type: "paragraph",
      text: "Levanta la tapa. Busca humedad, óxido, marcas de reparación y comprueba si incluye rueda de repuesto completa, de emergencia o kit reparapinchazos.",
    },
    { type: "heading", text: "3. Comprobaciones bajo el capó: líquidos, correas y fugas" },
    { type: "subheading", text: "Nivel y estado del aceite" },
    {
      type: "paragraph",
      text: "Si el motor dispone de varilla, comprueba el nivel según el procedimiento del fabricante: debe quedar entre MIN y MAX. Un aceite lechoso o espumoso puede sugerir contaminación por refrigerante; uno muy espeso y sucio, intervalos descuidados. Un solo vistazo no basta para diagnosticar la causa exacta.",
    },
    { type: "subheading", text: "Nivel y color del refrigerante" },
    {
      type: "paragraph",
      text: "Comprueba el depósito de expansión **solo con el motor frío**. El color adecuado depende del tipo de refrigerante; no debería verse oxidado, marrón ni contaminado. Una película de aceite en la superficie puede apuntar a un problema de junta de culata. **Nunca abras el tapón del radiador en caliente.**",
    },
    { type: "subheading", text: "Nivel del líquido de frenos" },
    {
      type: "paragraph",
      text: "Un nivel bajo puede deberse al desgaste de las pastillas, pero también a una fuga peligrosa. Un líquido muy oscuro puede indicar que lleva demasiado tiempo sin sustituirse. Si el nivel o el tacto del pedal son anómalos, la instalación de frenos debe revisarla un profesional.",
    },
    { type: "subheading", text: "Fugas de aceite visibles" },
    {
      type: "paragraph",
      text: "Busca manchas o zonas húmedas en la tapa de válvulas, el bloque, el cárter y los bajos. Una pequeña exudación en juntas antiguas es relativamente frecuente; una fuga activa hay que diagnosticarla y tenerla en cuenta en el presupuesto.",
    },
    { type: "subheading", text: "Correas: estado y tensión" },
    {
      type: "paragraph",
      text: "La correa de accesorios no debería presentar grietas, fibras desprendidas ni un brillo excesivo por deslizamiento. Si el motor usa correa de distribución, pide que te documenten **cuándo se cambió**. Un servicio de distribución omitido puede provocar daños graves en el motor.",
    },
    { type: "subheading", text: "Bornes de batería: corrosión o conexiones flojas" },
    {
      type: "paragraph",
      text: "Una acumulación abundante de residuos blancos o verdiazules en los bornes, o conexiones flojas, puede indicar una batería descuidada o un problema del sistema de carga.",
    },
    { type: "subheading", text: "Estado del filtro de aire" },
    {
      type: "paragraph",
      text: "Un filtro extremadamente sucio u obstruido puede ser una señal de mantenimiento atrasado en otros elementos. No extraigas de ahí, por sí solo, conclusiones sobre todo el vehículo.",
    },
    { type: "heading", text: "4. Prueba de conducción: comportamiento y ruidos" },
    { type: "subheading", text: "Arranque en frío" },
    {
      type: "paragraph",
      text: "Un motor sano debería arrancar sin insistir demasiado, sin un funcionamiento irregular persistente y sin humo anómalo. Un poco de vapor blanco en un día frío puede ser normal; el humo persistente y un ralentí irregular después de calentarse no lo son.",
    },
    { type: "subheading", text: "Frenada" },
    {
      type: "paragraph",
      text: "El coche debería detenerse en línea recta. El pedal debe notarse firme y controlable, no blando ni esponjoso. Chirridos metálicos, vibraciones o un desvío al frenar hay que investigarlos.",
    },
    { type: "subheading", text: "Aceleración" },
    {
      type: "paragraph",
      text: "Vacilaciones, tirones, fallos de combustión o una pérdida evidente de potencia pueden indicar problemas de motor, encendido o sistema de combustible.",
    },
    { type: "subheading", text: "Cambios de marcha, manuales o automáticos" },
    {
      type: "paragraph",
      text: "En un automático, las marchas deben entrar de forma fluida, sin golpes excesivos, retrasos ni sacudidas. En un manual, los cambios deben ser claros y precisos; un roce o un crujido al engranar es una señal de alerta.",
    },
    { type: "subheading", text: "Dirección y trayectoria" },
    {
      type: "paragraph",
      text: "En una carretera plana, el coche no debería tirar de forma evidente hacia un lado. La dirección debe responder con precisión y de manera uniforme. Anota vibraciones, golpes o puntos duros.",
    },
    { type: "subheading", text: "Ruidos de suspensión" },
    {
      type: "paragraph",
      text: "Escucha golpes, traqueteos o crujidos al pasar baches y al girar despacio. Pueden estar relacionados con amortiguadores, puntales, rótulas o silentblocks desgastados.",
    },
    { type: "subheading", text: "Testigos durante la conducción" },
    {
      type: "paragraph",
      text: "Conduce el tiempo suficiente para que el motor se caliente y los sistemas de diagnosis realicen sus comprobaciones. Anota cualquier aviso nuevo y acláralo antes de comprar.",
    },
    { type: "heading", text: "5. Qué hacer con lo que encuentres" },
    { type: "subheading", text: "Pide una inspección profesional antes de comprar" },
    {
      type: "paragraph",
      text: "Un mecánico independiente, con el coche elevado, puede detectar óxido estructural, daños de chasis, fugas ocultas o suspensión desgastada que no se aprecian en una revisión visual o una prueba de conducción. Reserva parte del presupuesto de compra para esta inspección.",
    },
    { type: "subheading", text: "Solicita un informe de historial del vehículo" },
    {
      type: "paragraph",
      text: "Según el mercado, informes de historial, documentos de inspección técnica u otros registros pueden mostrar accidentes, cambios de propietario y kilometrajes anteriores. Son útiles, pero no exhaustivos, y no sustituyen una inspección física.",
    },
    { type: "subheading", text: "Negocia a partir de los problemas detectados" },
    {
      type: "paragraph",
      text: "Cualquier problema identificado puede justificar una reducción de precio o pedir que se repare antes de comprar. Un presupuesto de reparación por escrito ayuda a negociar con cifras concretas. También puedes desistir de la compra.",
    },
    { type: "subheading", text: "Renuncia a la compra si faltan registros y aparecen señales preocupantes" },
    {
      type: "paragraph",
      text: "Un coche sin historial de mantenimiento que además presenta problemas serios en la inspección implica un riesgo alto. Hay otros vehículos en el mercado; una mala compra no es obligatoria.",
    },
    { type: "heading", text: "Después de comprarlo: empieza a registrar su mantenimiento" },
    {
      type: "paragraph",
      text: "Una vez que sea tuyo, apunta lo que sabes: kilometraje de compra, trabajos realizados antes o durante la entrega y problemas encontrados durante la revisión. Con CarCare Diary puedes guardar a partir de ese momento los servicios y reparaciones **que registres** en cada vehículo. Ese historial documenta lo anotado por el usuario; no es un historial oficial verificado. Más adelante puedes compartir un enlace público de consulta al venderlo.",
    },
    {
      type: "links",
      intro: "Para profundizar:",
      links: [
        { label: "Qué incluir en el historial de mantenimiento", href: "/es/blog/que-incluir-historial-mantenimiento-coche" },
        { label: "Lista de mantenimiento del coche", href: "/es/blog/lista-mantenimiento-coche" },
        { label: "Mantenimiento del coche por kilometraje", href: "/es/blog/mantenimiento-coche-por-kilometros" },
        { label: "Compartir el historial de mantenimiento", href: "/es/compartir-historial-mantenimiento-coche" },
        { label: "Historial de mantenimiento del coche", href: "/es/historial-mantenimiento-coche" },
      ],
    },
  ],
  faqHeading: "Preguntas frecuentes",
  faqs: [...faqs],
  ctaSlug: "checklist-comprar-coche-segunda-mano",
  cta: {
    kind: "checklist",
    headline: "Empieza a registrar el mantenimiento desde el primer día",
    endHeadline: "Lleva el mantenimiento de tu nuevo coche desde el principio",
    image: "log",
    subtitle: "Anota los servicios y el kilometraje de tu próximo coche y conserva todo en un historial.",
    endSubtitle: "Conserva reparaciones, revisiones y recordatorios en una sola aplicación.",
    imageAlt: "Pantalla de CarCare Diary para añadir un registro de mantenimiento",
  },
  seo: {
    title: "Checklist para comprar un coche de segunda mano | CarCare Diary",
    description:
      "Lista práctica para revisar carrocería, interior, motor y prueba de conducción antes de comprar un coche usado, incluido su historial de mantenimiento.",
    path: PATH,
    ogType: "article",
    lang: "es",
    ogLocale: "es_ES",
    alternates: [
      { hreflang: "en", path: "/blog/used-car-inspection-checklist" },
      { hreflang: "fr", path: "/fr/blog/checklist-achat-voiture-occasion" },
      { hreflang: "de", path: "/de/blog/gebrauchtwagen-checkliste-kauf" },
      { hreflang: "es", path: PATH },
      { hreflang: "x-default", path: "/blog/used-car-inspection-checklist" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export const usedCarInspectionChecklistEs: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
