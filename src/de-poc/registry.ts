import type { LocalizedGuideRegistryEntry } from "../content/guides/types";
import { howToTrackCarMaintenanceDe } from "./content/how-to-track-car-maintenance.de";
import { whatToIncludeInACarServiceHistoryDe } from "./content/what-to-include-in-a-car-service-history.de";
import { carMaintenanceScheduleByMileageDe } from "./content/car-maintenance-schedule-by-mileage.de";
import { whenToChangeEngineOilDe } from "./content/when-to-change-engine-oil.de";
import { whenToChangeCoolantDe } from "./content/when-to-change-coolant.de";
import { whenToReplaceBrakePadsDe } from "./content/when-to-replace-brake-pads.de";
import { whenToCheckTirePressureDe } from "./content/when-to-check-tire-pressure.de";
import { whyWontMyCarStartDe } from "./content/why-wont-my-car-start.de";
import { howToKeepCarServiceRecordsOrganizedDe } from "./content/how-to-keep-car-service-records-organized.de";
import { howToPrepareCarForRoadTripDe } from "./content/how-to-prepare-car-for-road-trip.de";
import { carMaintenanceChecklistDe } from "./content/car-maintenance-checklist.de";
import { usedCarInspectionChecklistDe } from "./content/used-car-inspection-checklist.de";
import { whatCarFluidsShouldICheckDe } from "./content/what-car-fluids-should-i-check.de";
import { whatDoesCheckEngineLightMeanDe } from "./content/what-does-check-engine-light-mean.de";
import { whenToChangeBrakeFluidDe } from "./content/when-to-change-brake-fluid.de";
import { whenToChangeFuelFilterDe } from "./content/when-to-change-fuel-filter.de";
import { whenToChangeOilFilterDe } from "./content/when-to-change-oil-filter.de";
import { whenToChangePowerSteeringFluidDe } from "./content/when-to-change-power-steering-fluid.de";
import { whenToChangeTransmissionFluidDe } from "./content/when-to-change-transmission-fluid.de";
import { whenToGetWheelAlignmentDe } from "./content/when-to-get-wheel-alignment.de";
import { whenToReplaceBrakeRotorsDe } from "./content/when-to-replace-brake-rotors.de";
import { whenToReplaceCabinAirFilterDe } from "./content/when-to-replace-cabin-air-filter.de";
import { whenToReplaceCarBatteryDe } from "./content/when-to-replace-car-battery.de";
import { whenToReplaceEngineAirFilterDe } from "./content/when-to-replace-engine-air-filter.de";
import { whenToReplaceHeadlightsDe } from "./content/when-to-replace-headlights.de";
import { whenToReplaceSerpentineBeltDe } from "./content/when-to-replace-serpentine-belt.de";
import { whenToReplaceShocksAndStrutsDe } from "./content/when-to-replace-shocks-and-struts.de";
import { whenToReplaceSparkPlugsDe } from "./content/when-to-replace-spark-plugs.de";
import { whenToReplaceTimingBeltDe } from "./content/when-to-replace-timing-belt.de";
import { whenToReplaceTiresDe } from "./content/when-to-replace-tires.de";
import { whenToReplaceWindshieldWipersDe } from "./content/when-to-replace-windshield-wipers.de";
import { whenToRotateTiresDe } from "./content/when-to-rotate-tires.de";
import { whenToServiceCarAcDe } from "./content/when-to-service-car-ac.de";
import { whyAreMyBrakesSqueakingDe } from "./content/why-are-my-brakes-squeaking.de";
import { whyAreMyTiresWearingUnevenlyDe } from "./content/why-are-my-tires-wearing-unevenly.de";
import { whyDoesMyCarBatteryKeepDyingDe } from "./content/why-does-my-car-battery-keep-dying.de";
import { whyDoesMyCarSmellLikeBurningDe } from "./content/why-does-my-car-smell-like-burning.de";
import { whyDoesMyCarSmellLikeGasDe } from "./content/why-does-my-car-smell-like-gas.de";
import { whyIsMyCarLeakingCoolantDe } from "./content/why-is-my-car-leaking-coolant.de";
import { whyIsMyCarLeakingOilDe } from "./content/why-is-my-car-leaking-oil.de";
import { whyIsMyCarOverheatingDe } from "./content/why-is-my-car-overheating.de";
import { whyIsMyCarPullingToOneSideDe } from "./content/why-is-my-car-pulling-to-one-side.de";
import { whyIsMyCarShakingDe } from "./content/why-is-my-car-shaking.de";
import { whyIsMyFuelEconomyGettingWorseDe } from "./content/why-is-my-fuel-economy-getting-worse.de";
import { whyIsMySteeringWheelShakingDe } from "./content/why-is-my-steering-wheel-shaking.de";
import { whyIsThereWhiteSmokeFromExhaustDe } from "./content/why-is-there-white-smoke-from-exhaust.de";

/** DE localized guides — bundled via extraRoutes (preview + production). */
export const DE_POC_REGISTRY: readonly LocalizedGuideRegistryEntry[] = [
  {
    id: "how-to-track-car-maintenance",
    locale: "de" as const,
    slug: "autowartung-dokumentieren",
    path: "/de/blog/autowartung-dokumentieren",
    published: true,
    content: howToTrackCarMaintenanceDe,
  },
  {
    id: "what-to-include-in-a-car-service-history",
    locale: "de" as const,
    slug: "was-gehoert-in-auto-servicehistorie",
    path: "/de/blog/was-gehoert-in-auto-servicehistorie",
    published: true,
    content: whatToIncludeInACarServiceHistoryDe,
  },
  {
    id: "car-maintenance-schedule-by-mileage",
    locale: "de" as const,
    slug: "auto-wartungsplan-kilometer",
    path: "/de/blog/auto-wartungsplan-kilometer",
    published: true,
    content: carMaintenanceScheduleByMileageDe,
  },
  {
    id: "when-to-change-engine-oil",
    locale: "de" as const,
    slug: "wann-motoroel-wechseln",
    path: "/de/blog/wann-motoroel-wechseln",
    published: true,
    content: whenToChangeEngineOilDe,
  },
  {
    id: "when-to-change-coolant",
    locale: "de" as const,
    slug: "wann-kuehlmittel-wechseln",
    path: "/de/blog/wann-kuehlmittel-wechseln",
    published: true,
    content: whenToChangeCoolantDe,
  },
  {
    id: "when-to-replace-brake-pads",
    locale: "de" as const,
    slug: "wann-bremsbelaege-wechseln",
    path: "/de/blog/wann-bremsbelaege-wechseln",
    published: true,
    content: whenToReplaceBrakePadsDe,
  },
  {
    id: "when-to-check-tire-pressure",
    locale: "de" as const,
    slug: "wann-reifendruck-pruefen",
    path: "/de/blog/wann-reifendruck-pruefen",
    published: true,
    content: whenToCheckTirePressureDe,
  },
  {
    id: "why-wont-my-car-start",
    locale: "de" as const,
    slug: "auto-springt-nicht-an-ursachen",
    path: "/de/blog/auto-springt-nicht-an-ursachen",
    published: true,
    content: whyWontMyCarStartDe,
  },
  {
    id: "how-to-keep-car-service-records-organized",
    locale: "de" as const,
    slug: "auto-serviceunterlagen-organisieren",
    path: "/de/blog/auto-serviceunterlagen-organisieren",
    published: true,
    content: howToKeepCarServiceRecordsOrganizedDe,
  },
  {
    id: "how-to-prepare-car-for-road-trip",
    locale: "de" as const,
    slug: "auto-vor-langer-fahrt-pruefen",
    path: "/de/blog/auto-vor-langer-fahrt-pruefen",
    published: true,
    content: howToPrepareCarForRoadTripDe,
  },
  {
    id: "car-maintenance-checklist",
    locale: "de" as const,
    slug: "auto-wartungscheckliste",
    path: "/de/blog/auto-wartungscheckliste",
    published: true,
    content: carMaintenanceChecklistDe,
  },
  {
    id: "used-car-inspection-checklist",
    locale: "de" as const,
    slug: "gebrauchtwagen-checkliste-kauf",
    path: "/de/blog/gebrauchtwagen-checkliste-kauf",
    published: true,
    content: usedCarInspectionChecklistDe,
  },
  {
    id: "what-car-fluids-should-i-check",
    locale: "de" as const,
    slug: "auto-fluessigkeiten-kontrollieren",
    path: "/de/blog/auto-fluessigkeiten-kontrollieren",
    published: true,
    content: whatCarFluidsShouldICheckDe,
  },
  {
    id: "what-does-check-engine-light-mean",
    locale: "de" as const,
    slug: "motorkontrollleuchte-leuchtet-ursachen",
    path: "/de/blog/motorkontrollleuchte-leuchtet-ursachen",
    published: true,
    content: whatDoesCheckEngineLightMeanDe,
  },
  {
    id: "when-to-change-brake-fluid",
    locale: "de" as const,
    slug: "wann-bremsfluessigkeit-wechseln",
    path: "/de/blog/wann-bremsfluessigkeit-wechseln",
    published: true,
    content: whenToChangeBrakeFluidDe,
  },
  {
    id: "when-to-change-fuel-filter",
    locale: "de" as const,
    slug: "wann-kraftstofffilter-wechseln",
    path: "/de/blog/wann-kraftstofffilter-wechseln",
    published: true,
    content: whenToChangeFuelFilterDe,
  },
  {
    id: "when-to-change-oil-filter",
    locale: "de" as const,
    slug: "wann-oelfilter-wechseln",
    path: "/de/blog/wann-oelfilter-wechseln",
    published: true,
    content: whenToChangeOilFilterDe,
  },
  {
    id: "when-to-change-power-steering-fluid",
    locale: "de" as const,
    slug: "wann-servolenkungsoel-wechseln",
    path: "/de/blog/wann-servolenkungsoel-wechseln",
    published: true,
    content: whenToChangePowerSteeringFluidDe,
  },
  {
    id: "when-to-change-transmission-fluid",
    locale: "de" as const,
    slug: "wann-getriebeoel-wechseln",
    path: "/de/blog/wann-getriebeoel-wechseln",
    published: true,
    content: whenToChangeTransmissionFluidDe,
  },
  {
    id: "when-to-get-wheel-alignment",
    locale: "de" as const,
    slug: "wann-achsvermessung-spureinstellung",
    path: "/de/blog/wann-achsvermessung-spureinstellung",
    published: true,
    content: whenToGetWheelAlignmentDe,
  },
  {
    id: "when-to-replace-brake-rotors",
    locale: "de" as const,
    slug: "wann-bremsscheiben-wechseln",
    path: "/de/blog/wann-bremsscheiben-wechseln",
    published: true,
    content: whenToReplaceBrakeRotorsDe,
  },
  {
    id: "when-to-replace-cabin-air-filter",
    locale: "de" as const,
    slug: "wann-innenraumfilter-wechseln",
    path: "/de/blog/wann-innenraumfilter-wechseln",
    published: true,
    content: whenToReplaceCabinAirFilterDe,
  },
  {
    id: "when-to-replace-car-battery",
    locale: "de" as const,
    slug: "wann-autobatterie-wechseln",
    path: "/de/blog/wann-autobatterie-wechseln",
    published: true,
    content: whenToReplaceCarBatteryDe,
  },
  {
    id: "when-to-replace-engine-air-filter",
    locale: "de" as const,
    slug: "wann-motorluftfilter-wechseln",
    path: "/de/blog/wann-motorluftfilter-wechseln",
    published: true,
    content: whenToReplaceEngineAirFilterDe,
  },
  {
    id: "when-to-replace-headlights",
    locale: "de" as const,
    slug: "wann-scheinwerferlampen-wechseln",
    path: "/de/blog/wann-scheinwerferlampen-wechseln",
    published: true,
    content: whenToReplaceHeadlightsDe,
  },
  {
    id: "when-to-replace-serpentine-belt",
    locale: "de" as const,
    slug: "wann-keilrippenriemen-wechseln",
    path: "/de/blog/wann-keilrippenriemen-wechseln",
    published: true,
    content: whenToReplaceSerpentineBeltDe,
  },
  {
    id: "when-to-replace-shocks-and-struts",
    locale: "de" as const,
    slug: "wann-stossdaempfer-federbeine-wechseln",
    path: "/de/blog/wann-stossdaempfer-federbeine-wechseln",
    published: true,
    content: whenToReplaceShocksAndStrutsDe,
  },
  {
    id: "when-to-replace-spark-plugs",
    locale: "de" as const,
    slug: "wann-zuendkerzen-wechseln",
    path: "/de/blog/wann-zuendkerzen-wechseln",
    published: true,
    content: whenToReplaceSparkPlugsDe,
  },
  {
    id: "when-to-replace-timing-belt",
    locale: "de" as const,
    slug: "wann-zahnriemen-wechseln",
    path: "/de/blog/wann-zahnriemen-wechseln",
    published: true,
    content: whenToReplaceTimingBeltDe,
  },
  {
    id: "when-to-replace-tires",
    locale: "de" as const,
    slug: "wann-autoreifen-wechseln",
    path: "/de/blog/wann-autoreifen-wechseln",
    published: true,
    content: whenToReplaceTiresDe,
  },
  {
    id: "when-to-replace-windshield-wipers",
    locale: "de" as const,
    slug: "wann-scheibenwischer-wechseln",
    path: "/de/blog/wann-scheibenwischer-wechseln",
    published: true,
    content: whenToReplaceWindshieldWipersDe,
  },
  {
    id: "when-to-rotate-tires",
    locale: "de" as const,
    slug: "wann-reifen-position-wechseln",
    path: "/de/blog/wann-reifen-position-wechseln",
    published: true,
    content: whenToRotateTiresDe,
  },
  {
    id: "when-to-service-car-ac",
    locale: "de" as const,
    slug: "auto-klimaanlage-warten-wann",
    path: "/de/blog/auto-klimaanlage-warten-wann",
    published: true,
    content: whenToServiceCarAcDe,
  },
  {
    id: "why-are-my-brakes-squeaking",
    locale: "de" as const,
    slug: "bremsen-quietschen-ursachen",
    path: "/de/blog/bremsen-quietschen-ursachen",
    published: true,
    content: whyAreMyBrakesSqueakingDe,
  },
  {
    id: "why-are-my-tires-wearing-unevenly",
    locale: "de" as const,
    slug: "reifen-ungleichmaessig-abgefahren-ursachen",
    path: "/de/blog/reifen-ungleichmaessig-abgefahren-ursachen",
    published: true,
    content: whyAreMyTiresWearingUnevenlyDe,
  },
  {
    id: "why-does-my-car-battery-keep-dying",
    locale: "de" as const,
    slug: "autobatterie-immer-wieder-leer",
    path: "/de/blog/autobatterie-immer-wieder-leer",
    published: true,
    content: whyDoesMyCarBatteryKeepDyingDe,
  },
  {
    id: "why-does-my-car-smell-like-burning",
    locale: "de" as const,
    slug: "brandgeruch-im-auto-ursachen",
    path: "/de/blog/brandgeruch-im-auto-ursachen",
    published: true,
    content: whyDoesMyCarSmellLikeBurningDe,
  },
  {
    id: "why-does-my-car-smell-like-gas",
    locale: "de" as const,
    slug: "benzingeruch-im-auto-ursachen",
    path: "/de/blog/benzingeruch-im-auto-ursachen",
    published: true,
    content: whyDoesMyCarSmellLikeGasDe,
  },
  {
    id: "why-is-my-car-leaking-coolant",
    locale: "de" as const,
    slug: "kuehlmittelverlust-auto-ursachen",
    path: "/de/blog/kuehlmittelverlust-auto-ursachen",
    published: true,
    content: whyIsMyCarLeakingCoolantDe,
  },
  {
    id: "why-is-my-car-leaking-oil",
    locale: "de" as const,
    slug: "oelverlust-auto-ursachen",
    path: "/de/blog/oelverlust-auto-ursachen",
    published: true,
    content: whyIsMyCarLeakingOilDe,
  },
  {
    id: "why-is-my-car-overheating",
    locale: "de" as const,
    slug: "motor-ueberhitzt-ursachen",
    path: "/de/blog/motor-ueberhitzt-ursachen",
    published: true,
    content: whyIsMyCarOverheatingDe,
  },
  {
    id: "why-is-my-car-pulling-to-one-side",
    locale: "de" as const,
    slug: "auto-zieht-zur-seite-ursachen",
    path: "/de/blog/auto-zieht-zur-seite-ursachen",
    published: true,
    content: whyIsMyCarPullingToOneSideDe,
  },
  {
    id: "why-is-my-car-shaking",
    locale: "de" as const,
    slug: "auto-vibriert-ursachen",
    path: "/de/blog/auto-vibriert-ursachen",
    published: true,
    content: whyIsMyCarShakingDe,
  },
  {
    id: "why-is-my-fuel-economy-getting-worse",
    locale: "de" as const,
    slug: "auto-verbraucht-mehr-sprit-ursachen",
    path: "/de/blog/auto-verbraucht-mehr-sprit-ursachen",
    published: true,
    content: whyIsMyFuelEconomyGettingWorseDe,
  },
  {
    id: "why-is-my-steering-wheel-shaking",
    locale: "de" as const,
    slug: "lenkrad-vibriert-ursachen",
    path: "/de/blog/lenkrad-vibriert-ursachen",
    published: true,
    content: whyIsMySteeringWheelShakingDe,
  },
  {
    id: "why-is-there-white-smoke-from-exhaust",
    locale: "de" as const,
    slug: "weisser-rauch-auspuff-ursachen",
    path: "/de/blog/weisser-rauch-auspuff-ursachen",
    published: true,
    content: whyIsThereWhiteSmokeFromExhaustDe,
  },
];

for (const entry of DE_POC_REGISTRY) {
  const expectedPath = `/de/blog/${entry.slug}`;
  if (entry.path !== expectedPath) {
    throw new Error(`Registry entry "${entry.id}" path must be ${expectedPath}`);
  }
  if (entry.content.seo.path !== entry.path) {
    throw new Error(`Registry entry "${entry.id}" content.seo.path must match path`);
  }
  if (!entry.content.seo.title?.trim() || !entry.content.seo.description?.trim()) {
    throw new Error(`Registry entry "${entry.id}" requires seo.title and seo.description`);
  }
}

export function getDePreviewRegistryEntries(): readonly LocalizedGuideRegistryEntry[] {
  return DE_POC_REGISTRY;
}

export function getPublishedRegistryEntries(): readonly LocalizedGuideRegistryEntry[] {
  return DE_POC_REGISTRY.filter((entry) => entry.published === true);
}

export function getRegistryEntryByPath(path: string): LocalizedGuideRegistryEntry | undefined {
  return DE_POC_REGISTRY.find((entry) => entry.path === path);
}
