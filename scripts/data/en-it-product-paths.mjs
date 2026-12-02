/** EN → IT product marketing paths (mirrors src/it-poc/itSiteChrome.ts EN_TO_IT_PRODUCT_PATH). */
export const EN_TO_IT_PRODUCT_PATH = {
  "/": "/it",
  "/car-maintenance-tracker": "/it/app-manutenzione-auto",
  "/car-service-history": "/it/storico-manutenzione-auto",
  "/car-service-history-app": "/it/app-storico-manutenzione-auto",
  "/vehicle-maintenance-log": "/it/registro-manutenzione-auto",
  "/vehicle-service-reminder-app": "/it/promemoria-manutenzione-auto",
  "/share-car-maintenance-history": "/it/condividere-storico-manutenzione-auto",
  "/how-carcare-diary-works": "/it/come-funziona-carcare-diary",
  "/fleet-management-app": "/it/gestione-manutenzione-flotte",
  "/fleet-maintenance-app": "/it/app-manutenzione-flotte",
  "/small-business-fleet-management-app": "/it/gestione-flotta-piccole-imprese",
  "/car-rental-fleet-maintenance-app": "/it/manutenzione-flotte-autonoleggio",
  "/vehicle-maintenance-app-for-dealers": "/it/storico-manutenzione-auto-concessionari",
};

export const IT_TO_EN_PRODUCT_PATH = Object.fromEntries(
  Object.entries(EN_TO_IT_PRODUCT_PATH).map(([en, it]) => [it, en]),
);
