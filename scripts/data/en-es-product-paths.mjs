/** EN → ES product marketing paths (mirrors src/es-poc/esSiteChrome.ts EN_TO_ES_PRODUCT_PATH). */
export const EN_TO_ES_PRODUCT_PATH = {
  "/": "/es",
  "/car-maintenance-tracker": "/es/app-mantenimiento-coche",
  "/car-service-history": "/es/historial-mantenimiento-coche",
  "/car-service-history-app": "/es/app-historial-mantenimiento-coche",
  "/vehicle-maintenance-log": "/es/registro-mantenimiento-vehiculo",
  "/vehicle-service-reminder-app": "/es/recordatorios-mantenimiento-coche",
  "/share-car-maintenance-history": "/es/compartir-historial-mantenimiento-coche",
  "/how-carcare-diary-works": "/es/como-funciona-carcare-diary",
  "/fleet-management-app": "/es/gestion-mantenimiento-flotas",
  "/fleet-maintenance-app": "/es/app-mantenimiento-flotas",
  "/small-business-fleet-management-app": "/es/mantenimiento-vehiculos-pequenas-empresas",
  "/car-rental-fleet-maintenance-app": "/es/mantenimiento-flotas-alquiler-coches",
  "/vehicle-maintenance-app-for-dealers": "/es/historial-mantenimiento-vehiculos-compraventa",
};

export const ES_TO_EN_PRODUCT_PATH = Object.fromEntries(
  Object.entries(EN_TO_ES_PRODUCT_PATH).map(([en, es]) => [es, en]),
);
