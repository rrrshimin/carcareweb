import type { LocalizedGuideRegistryEntry } from "../content/guides/types";
import { carMaintenanceChecklistIt } from "./content/car-maintenance-checklist.it";
import { carMaintenanceScheduleByMileageIt } from "./content/car-maintenance-schedule-by-mileage.it";
import { whatToIncludeInACarServiceHistoryIt } from "./content/what-to-include-in-a-car-service-history.it";
import { whenToChangeCoolantIt } from "./content/when-to-change-coolant.it";
import { usedCarInspectionChecklistIt } from "./content/used-car-inspection-checklist.it";
import { whatCarFluidsShouldICheckIt } from "./content/what-car-fluids-should-i-check.it";
import { whatDoesCheckEngineLightMeanIt } from "./content/what-does-check-engine-light-mean.it";
import { whenToChangeBrakeFluidIt } from "./content/when-to-change-brake-fluid.it";
import { whenToChangeEngineOilIt } from "./content/when-to-change-engine-oil.it";
import { whenToChangeFuelFilterIt } from "./content/when-to-change-fuel-filter.it";
import { whenToChangeOilFilterIt } from "./content/when-to-change-oil-filter.it";
import { whenToChangePowerSteeringFluidIt } from "./content/when-to-change-power-steering-fluid.it";
import { whenToChangeTransmissionFluidIt } from "./content/when-to-change-transmission-fluid.it";
import { whenToCheckTirePressureIt } from "./content/when-to-check-tire-pressure.it";
import { whenToGetWheelAlignmentIt } from "./content/when-to-get-wheel-alignment.it";
import { whenToReplaceBrakePadsIt } from "./content/when-to-replace-brake-pads.it";
import { whenToReplaceBrakeRotorsIt } from "./content/when-to-replace-brake-rotors.it";
import { whenToReplaceCabinAirFilterIt } from "./content/when-to-replace-cabin-air-filter.it";
import { whenToReplaceCarBatteryIt } from "./content/when-to-replace-car-battery.it";
import { whenToReplaceEngineAirFilterIt } from "./content/when-to-replace-engine-air-filter.it";
import { whenToReplaceHeadlightsIt } from "./content/when-to-replace-headlights.it";
import { whenToReplaceSerpentineBeltIt } from "./content/when-to-replace-serpentine-belt.it";
import { whenToReplaceShocksAndStrutsIt } from "./content/when-to-replace-shocks-and-struts.it";
import { whenToReplaceSparkPlugsIt } from "./content/when-to-replace-spark-plugs.it";
import { whenToReplaceTimingBeltIt } from "./content/when-to-replace-timing-belt.it";
import { whenToReplaceTiresIt } from "./content/when-to-replace-tires.it";
import { whenToReplaceWindshieldWipersIt } from "./content/when-to-replace-windshield-wipers.it";
import { whenToRotateTiresIt } from "./content/when-to-rotate-tires.it";
import { whenToServiceCarAcIt } from "./content/when-to-service-car-ac.it";
import { whyAreMyBrakesSqueakingIt } from "./content/why-are-my-brakes-squeaking.it";
import { whyAreMyTiresWearingUnevenlyIt } from "./content/why-are-my-tires-wearing-unevenly.it";
import { whyDoesMyCarBatteryKeepDyingIt } from "./content/why-does-my-car-battery-keep-dying.it";
import { whyDoesMyCarSmellLikeBurningIt } from "./content/why-does-my-car-smell-like-burning.it";
import { whyDoesMyCarSmellLikeGasIt } from "./content/why-does-my-car-smell-like-gas.it";
import { howToTrackCarMaintenanceIt } from "./content/how-to-track-car-maintenance.it";
import { howToKeepCarServiceRecordsOrganizedIt } from "./content/how-to-keep-car-service-records-organized.it";
import { howToPrepareCarForRoadTripIt } from "./content/how-to-prepare-car-for-road-trip.it";
import { whyIsMyCarLeakingCoolantIt } from "./content/why-is-my-car-leaking-coolant.it";
import { whyIsMyCarLeakingOilIt } from "./content/why-is-my-car-leaking-oil.it";
import { whyIsMyCarOverheatingIt } from "./content/why-is-my-car-overheating.it";
import { whyIsMyCarPullingToOneSideIt } from "./content/why-is-my-car-pulling-to-one-side.it";
import { whyIsMyCarShakingIt } from "./content/why-is-my-car-shaking.it";
import { whyIsMyFuelEconomyGettingWorseIt } from "./content/why-is-my-fuel-economy-getting-worse.it";
import { whyIsMySteeringWheelShakingIt } from "./content/why-is-my-steering-wheel-shaking.it";
import { whyIsThereWhiteSmokeFromExhaustIt } from "./content/why-is-there-white-smoke-from-exhaust.it";
import { whyWontMyCarStartIt } from "./content/why-wont-my-car-start.it";

/** IT localized guides — production extraRoutes when `published: true`. */
export const IT_POC_REGISTRY: readonly LocalizedGuideRegistryEntry[] = [
  {
    id: "when-to-change-engine-oil",
    locale: "it",
    slug: "quando-cambiare-olio-motore",
    path: "/it/blog/quando-cambiare-olio-motore",
    published: true,
    content: whenToChangeEngineOilIt,
  },
  {
    id: "when-to-change-coolant",
    locale: "it",
    slug: "quando-cambiare-liquido-refrigerante",
    path: "/it/blog/quando-cambiare-liquido-refrigerante",
    published: true,
    content: whenToChangeCoolantIt,
  },
  {
    id: "when-to-replace-brake-pads",
    locale: "it",
    slug: "quando-cambiare-pastiglie-freni",
    path: "/it/blog/quando-cambiare-pastiglie-freni",
    published: true,
    content: whenToReplaceBrakePadsIt,
  },
  {
    id: "why-wont-my-car-start",
    locale: "it",
    slug: "perche-la-macchina-non-parte",
    path: "/it/blog/perche-la-macchina-non-parte",
    published: true,
    content: whyWontMyCarStartIt,
  },
  {
    id: "car-maintenance-checklist",
    locale: "it",
    slug: "checklist-manutenzione-auto",
    path: "/it/blog/checklist-manutenzione-auto",
    published: true,
    content: carMaintenanceChecklistIt,
  },
  {
    id: "car-maintenance-schedule-by-mileage",
    locale: "it",
    slug: "manutenzione-auto-per-chilometraggio",
    path: "/it/blog/manutenzione-auto-per-chilometraggio",
    published: true,
    content: carMaintenanceScheduleByMileageIt,
  },
  {
    id: "what-to-include-in-a-car-service-history",
    locale: "it",
    slug: "cosa-inserire-storico-manutenzione-auto",
    path: "/it/blog/cosa-inserire-storico-manutenzione-auto",
    published: true,
    content: whatToIncludeInACarServiceHistoryIt,
  },
  {
    id: "when-to-check-tire-pressure",
    locale: "it",
    slug: "quando-controllare-pressione-pneumatici",
    path: "/it/blog/quando-controllare-pressione-pneumatici",
    published: true,
    content: whenToCheckTirePressureIt,
  },
  {
    id: "what-does-check-engine-light-mean",
    locale: "it",
    slug: "spia-motore-accesa-cosa-significa",
    path: "/it/blog/spia-motore-accesa-cosa-significa",
    published: true,
    content: whatDoesCheckEngineLightMeanIt,
  },
  {
    id: "when-to-change-brake-fluid",
    locale: "it",
    slug: "quando-cambiare-liquido-freni",
    path: "/it/blog/quando-cambiare-liquido-freni",
    published: true,
    content: whenToChangeBrakeFluidIt,
  },
  {
    id: "what-car-fluids-should-i-check",
    locale: "it",
    slug: "quali-liquidi-auto-controllare",
    path: "/it/blog/quali-liquidi-auto-controllare",
    published: true,
    content: whatCarFluidsShouldICheckIt,
  },
  {
    id: "used-car-inspection-checklist",
    locale: "it",
    slug: "checklist-acquisto-auto-usata",
    path: "/it/blog/checklist-acquisto-auto-usata",
    published: true,
    content: usedCarInspectionChecklistIt,
  },
  {
    id: "when-to-change-oil-filter",
    locale: "it",
    slug: "quando-cambiare-filtro-olio",
    path: "/it/blog/quando-cambiare-filtro-olio",
    published: true,
    content: whenToChangeOilFilterIt,
  },
  {
    id: "when-to-change-fuel-filter",
    locale: "it",
    slug: "quando-cambiare-filtro-carburante",
    path: "/it/blog/quando-cambiare-filtro-carburante",
    published: true,
    content: whenToChangeFuelFilterIt,
  },
  {
    id: "when-to-change-power-steering-fluid",
    locale: "it",
    slug: "quando-cambiare-liquido-servosterzo",
    path: "/it/blog/quando-cambiare-liquido-servosterzo",
    published: true,
    content: whenToChangePowerSteeringFluidIt,
  },
  {
    id: "when-to-change-transmission-fluid",
    locale: "it",
    slug: "quando-cambiare-olio-cambio",
    path: "/it/blog/quando-cambiare-olio-cambio",
    published: true,
    content: whenToChangeTransmissionFluidIt,
  },
  {
    id: "when-to-get-wheel-alignment",
    locale: "it",
    slug: "quando-fare-convergenza-auto",
    path: "/it/blog/quando-fare-convergenza-auto",
    published: true,
    content: whenToGetWheelAlignmentIt,
  },
  {
    id: "when-to-replace-brake-rotors",
    locale: "it",
    slug: "quando-cambiare-dischi-freno",
    path: "/it/blog/quando-cambiare-dischi-freno",
    published: true,
    content: whenToReplaceBrakeRotorsIt,
  },
  {
    id: "when-to-replace-cabin-air-filter",
    locale: "it",
    slug: "quando-cambiare-filtro-abitacolo",
    path: "/it/blog/quando-cambiare-filtro-abitacolo",
    published: true,
    content: whenToReplaceCabinAirFilterIt,
  },
  {
    id: "when-to-replace-car-battery",
    locale: "it",
    slug: "quando-cambiare-batteria-auto",
    path: "/it/blog/quando-cambiare-batteria-auto",
    published: true,
    content: whenToReplaceCarBatteryIt,
  },
  {
    id: "when-to-replace-engine-air-filter",
    locale: "it",
    slug: "quando-cambiare-filtro-aria-motore",
    path: "/it/blog/quando-cambiare-filtro-aria-motore",
    published: true,
    content: whenToReplaceEngineAirFilterIt,
  },
  {
    id: "when-to-replace-headlights",
    locale: "it",
    slug: "quando-cambiare-lampadine-fari-auto",
    path: "/it/blog/quando-cambiare-lampadine-fari-auto",
    published: true,
    content: whenToReplaceHeadlightsIt,
  },
  {
    id: "when-to-replace-serpentine-belt",
    locale: "it",
    slug: "quando-cambiare-cinghia-servizi-auto",
    path: "/it/blog/quando-cambiare-cinghia-servizi-auto",
    published: true,
    content: whenToReplaceSerpentineBeltIt,
  },
  {
    id: "when-to-replace-shocks-and-struts",
    locale: "it",
    slug: "quando-cambiare-ammortizzatori-auto",
    path: "/it/blog/quando-cambiare-ammortizzatori-auto",
    published: true,
    content: whenToReplaceShocksAndStrutsIt,
  },
  {
    id: "when-to-replace-spark-plugs",
    locale: "it",
    slug: "quando-cambiare-candele-auto",
    path: "/it/blog/quando-cambiare-candele-auto",
    published: true,
    content: whenToReplaceSparkPlugsIt,
  },
  {
    id: "when-to-replace-timing-belt",
    locale: "it",
    slug: "quando-cambiare-cinghia-distribuzione",
    path: "/it/blog/quando-cambiare-cinghia-distribuzione",
    published: true,
    content: whenToReplaceTimingBeltIt,
  },
  {
    id: "when-to-replace-tires",
    locale: "it",
    slug: "quando-cambiare-pneumatici-auto",
    path: "/it/blog/quando-cambiare-pneumatici-auto",
    published: true,
    content: whenToReplaceTiresIt,
  },
  {
    id: "when-to-replace-windshield-wipers",
    locale: "it",
    slug: "quando-cambiare-spazzole-tergicristallo",
    path: "/it/blog/quando-cambiare-spazzole-tergicristallo",
    published: true,
    content: whenToReplaceWindshieldWipersIt,
  },
  {
    id: "when-to-rotate-tires",
    locale: "it",
    slug: "ogni-quanti-chilometri-invertire-pneumatici",
    path: "/it/blog/ogni-quanti-chilometri-invertire-pneumatici",
    published: true,
    content: whenToRotateTiresIt,
  },
  {
    id: "when-to-service-car-ac",
    locale: "it",
    slug: "quando-controllare-aria-condizionata-auto",
    path: "/it/blog/quando-controllare-aria-condizionata-auto",
    published: true,
    content: whenToServiceCarAcIt,
  },
  {
    id: "why-are-my-brakes-squeaking",
    locale: "it",
    slug: "perche-freni-auto-fischiano",
    path: "/it/blog/perche-freni-auto-fischiano",
    published: true,
    content: whyAreMyBrakesSqueakingIt,
  },
  {
    id: "why-are-my-tires-wearing-unevenly",
    locale: "it",
    slug: "usura-irregolare-pneumatici-cause",
    path: "/it/blog/usura-irregolare-pneumatici-cause",
    published: true,
    content: whyAreMyTiresWearingUnevenlyIt,
  },
  {
    id: "why-does-my-car-battery-keep-dying",
    locale: "it",
    slug: "batteria-auto-si-scarica-continuamente",
    path: "/it/blog/batteria-auto-si-scarica-continuamente",
    published: true,
    content: whyDoesMyCarBatteryKeepDyingIt,
  },
  {
    id: "why-does-my-car-smell-like-burning",
    locale: "it",
    slug: "odore-bruciato-auto-cause",
    path: "/it/blog/odore-bruciato-auto-cause",
    published: true,
    content: whyDoesMyCarSmellLikeBurningIt,
  },
  {
    id: "why-does-my-car-smell-like-gas",
    locale: "it",
    slug: "odore-benzina-auto-cause",
    path: "/it/blog/odore-benzina-auto-cause",
    published: true,
    content: whyDoesMyCarSmellLikeGasIt,
  },
  {
    id: "how-to-track-car-maintenance",
    locale: "it",
    slug: "come-registrare-manutenzione-auto",
    path: "/it/blog/come-registrare-manutenzione-auto",
    published: true,
    content: howToTrackCarMaintenanceIt,
  },
  {
    id: "how-to-keep-car-service-records-organized",
    locale: "it",
    slug: "organizzare-storico-manutenzione-auto",
    path: "/it/blog/organizzare-storico-manutenzione-auto",
    published: true,
    content: howToKeepCarServiceRecordsOrganizedIt,
  },
  {
    id: "how-to-prepare-car-for-road-trip",
    locale: "it",
    slug: "preparare-auto-viaggio-lungo",
    path: "/it/blog/preparare-auto-viaggio-lungo",
    published: true,
    content: howToPrepareCarForRoadTripIt,
  },
  {
    id: "why-is-my-car-leaking-coolant",
    locale: "it",
    slug: "perdita-liquido-refrigerante-auto",
    path: "/it/blog/perdita-liquido-refrigerante-auto",
    published: true,
    content: whyIsMyCarLeakingCoolantIt,
  },
  {
    id: "why-is-my-car-leaking-oil",
    locale: "it",
    slug: "perche-auto-perde-olio",
    path: "/it/blog/perche-auto-perde-olio",
    published: true,
    content: whyIsMyCarLeakingOilIt,
  },
  {
    id: "why-is-my-car-overheating",
    locale: "it",
    slug: "perche-motore-auto-si-surriscalda",
    path: "/it/blog/perche-motore-auto-si-surriscalda",
    published: true,
    content: whyIsMyCarOverheatingIt,
  },
  {
    id: "why-is-my-car-pulling-to-one-side",
    locale: "it",
    slug: "auto-tira-da-un-lato-cause",
    path: "/it/blog/auto-tira-da-un-lato-cause",
    published: true,
    content: whyIsMyCarPullingToOneSideIt,
  },
  {
    id: "why-is-my-car-shaking",
    locale: "it",
    slug: "perche-auto-vibra-cause",
    path: "/it/blog/perche-auto-vibra-cause",
    published: true,
    content: whyIsMyCarShakingIt,
  },
  {
    id: "why-is-my-fuel-economy-getting-worse",
    locale: "it",
    slug: "auto-consuma-piu-carburante-cause",
    path: "/it/blog/auto-consuma-piu-carburante-cause",
    published: true,
    content: whyIsMyFuelEconomyGettingWorseIt,
  },
  {
    id: "why-is-my-steering-wheel-shaking",
    locale: "it",
    slug: "perche-volante-auto-vibra",
    path: "/it/blog/perche-volante-auto-vibra",
    published: true,
    content: whyIsMySteeringWheelShakingIt,
  },
  {
    id: "why-is-there-white-smoke-from-exhaust",
    locale: "it",
    slug: "fumo-bianco-scarico-auto",
    path: "/it/blog/fumo-bianco-scarico-auto",
    published: true,
    content: whyIsThereWhiteSmokeFromExhaustIt,
  },
];

for (const entry of IT_POC_REGISTRY) {
  if (entry.content.seo.path !== entry.path) {
    throw new Error(`IT registry "${entry.id}" content.seo.path must match path`);
  }
  const expectedFaqs =
    entry.id === "when-to-check-tire-pressure" ||
    entry.id === "when-to-replace-shocks-and-struts" ||
    entry.id === "why-is-my-car-pulling-to-one-side"
      ? 7
      : 6;
  if (entry.content.faqs.length !== expectedFaqs) {
    throw new Error(`IT registry "${entry.id}" must have ${expectedFaqs} FAQs`);
  }
}

export function getItPreviewRegistryEntries(): readonly LocalizedGuideRegistryEntry[] {
  return IT_POC_REGISTRY;
}

export function getItRegistryEntryByPath(path: string): LocalizedGuideRegistryEntry | undefined {
  return IT_POC_REGISTRY.find((entry) => entry.path === path);
}
