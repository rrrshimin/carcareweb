import type { FleetManagementAppCopy } from "./types";

export const fleetManagementAppCopyEs: FleetManagementAppCopy = {
  pageFaqs: [
    {
      question: "¿Qué es una app de gestión de flotas?",
      answer:
        "Es una herramienta para organizar mantenimiento, kilometraje e historial de varios vehículos. CarCare Diary se centra en flotas pequeñas, empresas locales y familias con varios coches, sin funciones complejas de logística.",
    },
    {
      question: "¿Puedo gestionar varios vehículos con CarCare Diary?",
      answer:
        "Sí, con los planes de pago. Cada vehículo tiene ficha, historial, kilometraje y recordatorios propios. Puedes añadir coches, furgonetas y otros vehículos de motor.",
    },
    {
      question: "¿Puedo controlar los kilómetros de cada vehículo?",
      answer:
        "Sí. Introduces la lectura del cuentakilómetros de cada unidad y la app la utiliza para calcular próximos servicios y mantener los registros actualizados.",
    },
    {
      question: "¿Cómo funcionan los recordatorios en una flota?",
      answer:
        "Cada vehículo tiene intervalos independientes. Al registrar aceite, frenos o filtros, CarCare Diary guarda fecha y kilómetros y calcula cuándo se aproxima la siguiente revisión según el intervalo definido.",
    },
    {
      question: "¿Puedo compartir el historial de un vehículo?",
      answer:
        "Sí. Puedes generar un enlace público a los registros compartibles, para consultarlos desde un navegador sin necesidad de crear una cuenta.",
    },
    {
      question: "¿CarCare Diary es gratis para flotas?",
      answer:
        "El plan Gratis cubre un vehículo. Base permite hasta 3 y Pro permite gestionar más, según el plan vigente. Las funciones para varios vehículos requieren un plan correspondiente; no hay contratos de hardware.",
    },
    {
      question: "¿Qué tipos de mantenimiento puedo registrar?",
      answer:
        "Aceite, filtros, frenos, neumáticos, bujías, baterías, líquidos, inspecciones y otros trabajos, con tipo de servicio, fecha, kilometraje, piezas y notas.",
    },
  ],
  seo: {
    title: "App para gestionar el mantenimiento de flotas | CarCare Diary",
    description:
      "Organiza revisiones, kilometraje, recordatorios e historial de los vehículos de tu flota desde una app sencilla para empresas pequeñas.",
    path: "/es/gestion-mantenimiento-flotas",
    jsonLdSoftwareDescription:
      "Aplicación de gestión del mantenimiento de flotas pequeñas. Registra servicios, kilometraje, recordatorios e historial compartible por vehículo.",
  },
  hero: {
    eyebrow: "CarCare Diary",
    titleLine: "Gestión de flotas para",
    titleAccent: "llevar el mantenimiento de cada vehículo",
    body:
      "CarCare Diary es una app móvil para iPhone y Android que te permite registrar las revisiones, los kilómetros y los recordatorios de cada vehículo de tu flota. Empieza gratis con un vehículo, sin configuraciones complejas ni necesidad de un panel web.",
    subline: "Empieza gratis · Planes para varios vehículos",
    imageAlt: "App CarCare Diary para gestionar una flota mediante registros de servicio y seguimiento de mantenimiento",
  },
  features: {
    eyebrow: "Funciones",
    heading: "Qué hace la app de flotas",
    intro:
      "Revisiones, kilometraje y recordatorios de cada vehículo, a la vista en el móvil.",
    items: [
      {
        title: "Fichas de varios vehículos",
        description:
          "Añade cada vehículo con marca, modelo, año y matrícula. Cada uno dispone de su propio historial, kilometraje y calendario de avisos.",
      },
      {
        title: "Revisiones por vehículo",
        description:
          "Registra cambios de aceite, frenos, filtros, neumáticos y otras intervenciones con fecha, kilómetros, piezas y observaciones.",
      },
      {
        title: "Control del kilometraje",
        description:
          "Actualiza el cuentakilómetros de cada unidad. Los kilómetros se vinculan a los registros para mantener un historial preciso.",
      },
      {
        title: "Recordatorios de mantenimiento",
        description:
          "Consulta cuándo toca la próxima revisión según los trabajos realizados y el kilometraje actual, sin gestionar recordatorios manuales de calendario.",
      },
      {
        title: "Historial completo de servicios",
        description:
          "Cada intervención se suma a un historial ordenado de su vehículo, que puedes revisar cuando necesites.",
      },
      {
        title: "Historial para compartir",
        description:
          "Genera un enlace público a los registros compartibles de cada vehículo. Útil al vender, consultar con el taller o aportar documentación.",
      },
    ],
    secondaryImageAlt:
      "Lista de vehículos de una flota en CarCare Diary con kilometraje y estado del mantenimiento",
  },
  compare: {
    eyebrow: "¿Por qué no tenerlo disperso?",
    heading: "Las notas dispersas no sirven cuando la flota crece",
    intro:
      "En papel o en hojas de cálculo, la información se pierde en cuanto hay varios vehículos. Una app reúne todo en un solo sitio.",
    withoutLabel: "Sin CarCare Diary",
    withLabel: "Con CarCare Diary",
    without: [
      "No recuerdas qué trabajo se hizo ni cuándo",
      "Se pasan los intervalos en varios vehículos",
      "Libretas, facturas y hojas de cálculo independientes",
      "No hay avisos hasta que algo falla",
      "Faltan documentos al vender",
      "Es difícil detectar qué vehículo está atrasado",
    ],
    with: [
      "El historial de cada vehículo está en una sola app",
      "Resumen de las revisiones que se aproximan",
      "Un registro organizado por cada vehículo",
      "Recordatorios según los kilómetros y trabajos registrados",
      "Enlaces para compartir el historial de servicios",
      "Vista general del mantenimiento de la flota",
    ],
  },
  who: {
    eyebrow: "¿Para quién es?",
    heading: "Para flotas pequeñas, no solo para grandes empresas",
    intro:
      "CarCare Diary encaja si quieres documentar con claridad el mantenimiento de varios vehículos.",
    personas: [
      {
        title: "Empresas locales",
        description:
          "Autónomos, repartidores y pequeños negocios con 2 a 10 vehículos. Conserva los registros de sus furgonetas y camionetas en el móvil.",
      },
      {
        title: "Vendedores y concesionarios",
        description:
          "Documenta las revisiones de los vehículos gestionados y comparte el historial con posibles compradores.",
      },
      {
        title: "Familias con varios coches",
        description:
          "Mantén un registro separado para cada vehículo del hogar, con kilómetros y avisos.",
      },
      {
        title: "Responsables de vehículos compartidos",
        description:
          "Organiza el mantenimiento y kilometraje de coches que utiliza o gestiona más de una persona.",
      },
    ],
  },
  lightweight: {
    eyebrow: "Alternativa ligera",
    heading: "Los sistemas empresariales de flotas suelen ser excesivos",
    body1:
      "Las grandes plataformas de flotas están orientadas a operaciones logísticas con decenas de vehículos, responsables especializados y dispositivos específicos. Si solo necesitas controlar el mantenimiento de unos pocos, ese coste y complejidad no suelen compensar.",
    body2:
      "CarCare Diary está diseñada para equipos y hogares cuyo objetivo es documentar revisiones. No requiere GPS ni contratos por usuario: registra qué trabajo se hizo en cada vehículo, cuándo y con cuántos kilómetros.",
    enterpriseLabel: "Software empresarial de flotas",
    ccdLabel: "CarCare Diary se centra en",
    enterprise: [
      "Seguimiento GPS en tiempo real",
      "Monitorización del comportamiento del conductor",
      "Asignación de rutas y despachos",
      "Listas de cumplimiento e inspecciones empresariales",
      "Integraciones de tarjetas de combustible",
      "Hardware telemático y ELD",
      "Licencias por usuario y portales de administración",
    ],
    ccd: [
      "Registro de servicios e historial por vehículo",
      "Kilometraje y recordatorios por intervalos",
      "Gestión de varios vehículos desde la app móvil",
      "Enlaces para compartir registros de mantenimiento",
      "Configuración sencilla: añade un coche y empieza a registrar",
      "Sin hardware ni alta compleja",
      "Empieza gratis con planes de pago claros para varios vehículos",
    ],
    relatedPrefix: "Páginas relacionadas:",
    links: [
      { to: "/es/app-mantenimiento-flotas", label: "App de mantenimiento de flotas" },
      { to: "/es/app-mantenimiento-coche", label: "App de mantenimiento del coche" },
    ],
  },
  faq: {
    eyebrow: "Preguntas frecuentes",
    heading: "Preguntas frecuentes sobre la gestión de flotas",
    intro:
      "Así organizan las flotas pequeñas sus registros de mantenimiento con CarCare Diary.",
  },
  cta: {
    eyebrow: "Descargar app",
    heading: "Empieza a organizar el mantenimiento de tu flota",
    body:
      "App móvil para iPhone y Android. Añade vehículos, registra revisiones, controla los kilómetros y conserva el historial de cada unidad en un solo lugar. Empieza gratis con un vehículo.",
    links: [
      { to: "/es/app-mantenimiento-flotas", label: "App de mantenimiento de flotas" },
      { to: "/es/app-mantenimiento-coche", label: "Control del mantenimiento del coche" },
      { to: "/es/registro-mantenimiento-vehiculo", label: "Registro de mantenimiento" },
    ],
  },
};
