import type { LocalizedGuideRegistryEntry } from "../content/guides/types";
import { carMaintenanceChecklistEs } from "./content/car-maintenance-checklist.es";
import { carMaintenanceScheduleByMileageEs } from "./content/car-maintenance-schedule-by-mileage.es";
import { whatToIncludeInACarServiceHistoryEs } from "./content/what-to-include-in-a-car-service-history.es";
import { whenToChangeCoolantEs } from "./content/when-to-change-coolant.es";
import { whenToChangeEngineOilEs } from "./content/when-to-change-engine-oil.es";
import { whenToReplaceBrakePadsEs } from "./content/when-to-replace-brake-pads.es";
import { whyWontMyCarStartEs } from "./content/why-wont-my-car-start.es";
import { whenToCheckTirePressureEs } from "./content/when-to-check-tire-pressure.es";
import { whatDoesCheckEngineLightMeanEs } from "./content/what-does-check-engine-light-mean.es";
import { whenToChangeBrakeFluidEs } from "./content/when-to-change-brake-fluid.es";
import { whatCarFluidsShouldICheckEs } from "./content/what-car-fluids-should-i-check.es";
import { usedCarInspectionChecklistEs } from "./content/used-car-inspection-checklist.es";
import { whenToChangeOilFilterEs } from "./content/when-to-change-oil-filter.es";
import { whenToChangeFuelFilterEs } from "./content/when-to-change-fuel-filter.es";
import { whenToChangePowerSteeringFluidEs } from "./content/when-to-change-power-steering-fluid.es";
import { whenToChangeTransmissionFluidEs } from "./content/when-to-change-transmission-fluid.es";
import { whenToGetWheelAlignmentEs } from "./content/when-to-get-wheel-alignment.es";
import { whenToReplaceBrakeRotorsEs } from "./content/when-to-replace-brake-rotors.es";
import { whenToReplaceCabinAirFilterEs } from "./content/when-to-replace-cabin-air-filter.es";
import { whenToReplaceCarBatteryEs } from "./content/when-to-replace-car-battery.es";
import { whenToReplaceEngineAirFilterEs } from "./content/when-to-replace-engine-air-filter.es";
import { whenToReplaceHeadlightsEs } from "./content/when-to-replace-headlights.es";
import { whenToReplaceSerpentineBeltEs } from "./content/when-to-replace-serpentine-belt.es";
import { whenToReplaceShocksAndStrutsEs } from "./content/when-to-replace-shocks-and-struts.es";
import { whenToReplaceSparkPlugsEs } from "./content/when-to-replace-spark-plugs.es";
import { whenToReplaceTimingBeltEs } from "./content/when-to-replace-timing-belt.es";
import { whenToReplaceTiresEs } from "./content/when-to-replace-tires.es";
import { whenToReplaceWindshieldWipersEs } from "./content/when-to-replace-windshield-wipers.es";
import { whenToRotateTiresEs } from "./content/when-to-rotate-tires.es";
import { whenToServiceCarAcEs } from "./content/when-to-service-car-ac.es";
import { whyAreMyBrakesSqueakingEs } from "./content/why-are-my-brakes-squeaking.es";
import { whyAreMyTiresWearingUnevenlyEs } from "./content/why-are-my-tires-wearing-unevenly.es";
import { whyDoesMyCarBatteryKeepDyingEs } from "./content/why-does-my-car-battery-keep-dying.es";
import { whyDoesMyCarSmellLikeBurningEs } from "./content/why-does-my-car-smell-like-burning.es";
import { whyDoesMyCarSmellLikeGasEs } from "./content/why-does-my-car-smell-like-gas.es";
import { howToKeepCarServiceRecordsOrganizedEs } from "./content/how-to-keep-car-service-records-organized.es";
import { howToPrepareCarForRoadTripEs } from "./content/how-to-prepare-car-for-road-trip.es";
import { howToTrackCarMaintenanceEs } from "./content/how-to-track-car-maintenance.es";
import { whyIsMyCarLeakingCoolantEs } from "./content/why-is-my-car-leaking-coolant.es";
import { whyIsMyCarLeakingOilEs } from "./content/why-is-my-car-leaking-oil.es";
import { whyIsMyCarOverheatingEs } from "./content/why-is-my-car-overheating.es";
import { whyIsMyCarPullingToOneSideEs } from "./content/why-is-my-car-pulling-to-one-side.es";
import { whyIsMyCarShakingEs } from "./content/why-is-my-car-shaking.es";
import { whyIsMyFuelEconomyGettingWorseEs } from "./content/why-is-my-fuel-economy-getting-worse.es";
import { whyIsMySteeringWheelShakingEs } from "./content/why-is-my-steering-wheel-shaking.es";
import { whyIsThereWhiteSmokeFromExhaustEs } from "./content/why-is-there-white-smoke-from-exhaust.es";

/** ES localized guides — production extraRoutes when `published: true`. Best Apps stays unpublished. */
export const ES_POC_REGISTRY: readonly LocalizedGuideRegistryEntry[] = [
  {
    id: "car-maintenance-checklist",
    locale: "es",
    slug: "lista-mantenimiento-coche",
    path: "/es/blog/lista-mantenimiento-coche",
    published: true,
    content: carMaintenanceChecklistEs,
  },
  {
    id: "car-maintenance-schedule-by-mileage",
    locale: "es",
    slug: "mantenimiento-coche-por-kilometros",
    path: "/es/blog/mantenimiento-coche-por-kilometros",
    published: true,
    content: carMaintenanceScheduleByMileageEs,
  },
  {
    id: "what-to-include-in-a-car-service-history",
    locale: "es",
    slug: "que-incluir-historial-mantenimiento-coche",
    path: "/es/blog/que-incluir-historial-mantenimiento-coche",
    published: true,
    content: whatToIncludeInACarServiceHistoryEs,
  },
  {
    id: "when-to-change-coolant",
    locale: "es",
    slug: "cuando-cambiar-liquido-refrigerante",
    path: "/es/blog/cuando-cambiar-liquido-refrigerante",
    published: true,
    content: whenToChangeCoolantEs,
  },
  {
    id: "when-to-change-engine-oil",
    locale: "es",
    slug: "cuando-cambiar-aceite-motor",
    path: "/es/blog/cuando-cambiar-aceite-motor",
    published: true,
    content: whenToChangeEngineOilEs,
  },
  {
    id: "when-to-replace-brake-pads",
    locale: "es",
    slug: "cuando-cambiar-pastillas-freno",
    path: "/es/blog/cuando-cambiar-pastillas-freno",
    published: true,
    content: whenToReplaceBrakePadsEs,
  },
  {
    id: "why-wont-my-car-start",
    locale: "es",
    slug: "por-que-mi-coche-no-arranca",
    path: "/es/blog/por-que-mi-coche-no-arranca",
    published: true,
    content: whyWontMyCarStartEs,
  },
  {
    id: "when-to-check-tire-pressure",
    locale: "es",
    slug: "cuando-revisar-presion-neumaticos",
    path: "/es/blog/cuando-revisar-presion-neumaticos",
    published: true,
    content: whenToCheckTirePressureEs,
  },
  {
    id: "what-does-check-engine-light-mean",
    locale: "es",
    slug: "testigo-motor-encendido-causas",
    path: "/es/blog/testigo-motor-encendido-causas",
    published: true,
    content: whatDoesCheckEngineLightMeanEs,
  },
  {
    id: "when-to-change-brake-fluid",
    locale: "es",
    slug: "cuando-cambiar-liquido-frenos",
    path: "/es/blog/cuando-cambiar-liquido-frenos",
    published: true,
    content: whenToChangeBrakeFluidEs,
  },
  {
    id: "what-car-fluids-should-i-check",
    locale: "es",
    slug: "que-liquidos-coche-revisar",
    path: "/es/blog/que-liquidos-coche-revisar",
    published: true,
    content: whatCarFluidsShouldICheckEs,
  },
  {
    id: "used-car-inspection-checklist",
    locale: "es",
    slug: "checklist-comprar-coche-segunda-mano",
    path: "/es/blog/checklist-comprar-coche-segunda-mano",
    published: true,
    content: usedCarInspectionChecklistEs,
  },
  {
    id: "when-to-change-oil-filter",
    locale: "es",
    slug: "cuando-cambiar-filtro-aceite",
    path: "/es/blog/cuando-cambiar-filtro-aceite",
    published: true,
    content: whenToChangeOilFilterEs,
  },
  {
    id: "when-to-change-fuel-filter",
    locale: "es",
    slug: "cuando-cambiar-filtro-combustible",
    path: "/es/blog/cuando-cambiar-filtro-combustible",
    published: true,
    content: whenToChangeFuelFilterEs,
  },
  {
    id: "when-to-change-power-steering-fluid",
    locale: "es",
    slug: "cuando-cambiar-liquido-direccion-asistida",
    path: "/es/blog/cuando-cambiar-liquido-direccion-asistida",
    published: true,
    content: whenToChangePowerSteeringFluidEs,
  },
  {
    id: "when-to-change-transmission-fluid",
    locale: "es",
    slug: "cuando-cambiar-aceite-transmision",
    path: "/es/blog/cuando-cambiar-aceite-transmision",
    published: true,
    content: whenToChangeTransmissionFluidEs,
  },
  {
    id: "when-to-get-wheel-alignment",
    locale: "es",
    slug: "cuando-hacer-alineacion-ruedas",
    path: "/es/blog/cuando-hacer-alineacion-ruedas",
    published: true,
    content: whenToGetWheelAlignmentEs,
  },
  {
    id: "when-to-replace-brake-rotors",
    locale: "es",
    slug: "cuando-cambiar-discos-freno",
    path: "/es/blog/cuando-cambiar-discos-freno",
    published: true,
    content: whenToReplaceBrakeRotorsEs,
  },
  {
    id: "when-to-replace-cabin-air-filter",
    locale: "es",
    slug: "cuando-cambiar-filtro-habitaculo",
    path: "/es/blog/cuando-cambiar-filtro-habitaculo",
    published: true,
    content: whenToReplaceCabinAirFilterEs,
  },
  {
    id: "when-to-replace-car-battery",
    locale: "es",
    slug: "cuando-cambiar-bateria-coche",
    path: "/es/blog/cuando-cambiar-bateria-coche",
    published: true,
    content: whenToReplaceCarBatteryEs,
  },
  {
    id: "when-to-replace-engine-air-filter",
    locale: "es",
    slug: "cuando-cambiar-filtro-aire-motor",
    path: "/es/blog/cuando-cambiar-filtro-aire-motor",
    published: true,
    content: whenToReplaceEngineAirFilterEs,
  },
  {
    id: "when-to-replace-headlights",
    locale: "es",
    slug: "cuando-cambiar-bombillas-faros-coche",
    path: "/es/blog/cuando-cambiar-bombillas-faros-coche",
    published: true,
    content: whenToReplaceHeadlightsEs,
  },
  {
    id: "when-to-replace-serpentine-belt",
    locale: "es",
    slug: "cuando-cambiar-correa-accesorios-coche",
    path: "/es/blog/cuando-cambiar-correa-accesorios-coche",
    published: true,
    content: whenToReplaceSerpentineBeltEs,
  },
  {
    id: "when-to-replace-shocks-and-struts",
    locale: "es",
    slug: "cuando-cambiar-amortiguadores-coche",
    path: "/es/blog/cuando-cambiar-amortiguadores-coche",
    published: true,
    content: whenToReplaceShocksAndStrutsEs,
  },
  {
    id: "when-to-replace-spark-plugs",
    locale: "es",
    slug: "cuando-cambiar-bujias-coche",
    path: "/es/blog/cuando-cambiar-bujias-coche",
    published: true,
    content: whenToReplaceSparkPlugsEs,
  },
  {
    id: "when-to-replace-timing-belt",
    locale: "es",
    slug: "cuando-cambiar-correa-distribucion-coche",
    path: "/es/blog/cuando-cambiar-correa-distribucion-coche",
    published: true,
    content: whenToReplaceTimingBeltEs,
  },
  {
    id: "when-to-replace-tires",
    locale: "es",
    slug: "cuando-cambiar-neumaticos-coche",
    path: "/es/blog/cuando-cambiar-neumaticos-coche",
    published: true,
    content: whenToReplaceTiresEs,
  },
  {
    id: "when-to-replace-windshield-wipers",
    locale: "es",
    slug: "cuando-cambiar-escobillas-limpiaparabrisas",
    path: "/es/blog/cuando-cambiar-escobillas-limpiaparabrisas",
    published: true,
    content: whenToReplaceWindshieldWipersEs,
  },
  {
    id: "when-to-rotate-tires",
    locale: "es",
    slug: "cada-cuanto-rotar-neumaticos",
    path: "/es/blog/cada-cuanto-rotar-neumaticos",
    published: true,
    content: whenToRotateTiresEs,
  },
  {
    id: "when-to-service-car-ac",
    locale: "es",
    slug: "cuando-revisar-aire-acondicionado-coche",
    path: "/es/blog/cuando-revisar-aire-acondicionado-coche",
    published: true,
    content: whenToServiceCarAcEs,
  },
  {
    id: "why-are-my-brakes-squeaking",
    locale: "es",
    slug: "por-que-chirrian-frenos-coche",
    path: "/es/blog/por-que-chirrian-frenos-coche",
    published: true,
    content: whyAreMyBrakesSqueakingEs,
  },
  {
    id: "why-are-my-tires-wearing-unevenly",
    locale: "es",
    slug: "desgaste-irregular-neumaticos-causas",
    path: "/es/blog/desgaste-irregular-neumaticos-causas",
    published: true,
    content: whyAreMyTiresWearingUnevenlyEs,
  },
  {
    id: "why-does-my-car-battery-keep-dying",
    locale: "es",
    slug: "bateria-coche-se-descarga-constantemente",
    path: "/es/blog/bateria-coche-se-descarga-constantemente",
    published: true,
    content: whyDoesMyCarBatteryKeepDyingEs,
  },
  {
    id: "why-does-my-car-smell-like-burning",
    locale: "es",
    slug: "olor-quemado-coche-causas",
    path: "/es/blog/olor-quemado-coche-causas",
    published: true,
    content: whyDoesMyCarSmellLikeBurningEs,
  },
  {
    id: "why-does-my-car-smell-like-gas",
    locale: "es",
    slug: "olor-gasolina-coche-causas",
    path: "/es/blog/olor-gasolina-coche-causas",
    published: true,
    content: whyDoesMyCarSmellLikeGasEs,
  },
  {
    id: "how-to-keep-car-service-records-organized",
    locale: "es",
    slug: "organizar-historial-mantenimiento-coche",
    path: "/es/blog/organizar-historial-mantenimiento-coche",
    published: true,
    content: howToKeepCarServiceRecordsOrganizedEs,
  },
  {
    id: "how-to-prepare-car-for-road-trip",
    locale: "es",
    slug: "preparar-coche-viaje-largo",
    path: "/es/blog/preparar-coche-viaje-largo",
    published: true,
    content: howToPrepareCarForRoadTripEs,
  },
  {
    id: "how-to-track-car-maintenance",
    locale: "es",
    slug: "como-registrar-mantenimiento-coche",
    path: "/es/blog/como-registrar-mantenimiento-coche",
    published: true,
    content: howToTrackCarMaintenanceEs,
  },
  {
    id: "why-is-my-car-leaking-coolant",
    locale: "es",
    slug: "perdida-liquido-refrigerante-coche",
    path: "/es/blog/perdida-liquido-refrigerante-coche",
    published: true,
    content: whyIsMyCarLeakingCoolantEs,
  },
  {
    id: "why-is-my-car-leaking-oil",
    locale: "es",
    slug: "fuga-aceite-motor-coche",
    path: "/es/blog/fuga-aceite-motor-coche",
    published: true,
    content: whyIsMyCarLeakingOilEs,
  },
  {
    id: "why-is-my-car-overheating",
    locale: "es",
    slug: "motor-coche-se-calienta-causas",
    path: "/es/blog/motor-coche-se-calienta-causas",
    published: true,
    content: whyIsMyCarOverheatingEs,
  },
  {
    id: "why-is-my-car-pulling-to-one-side",
    locale: "es",
    slug: "coche-se-desvia-hacia-un-lado",
    path: "/es/blog/coche-se-desvia-hacia-un-lado",
    published: true,
    content: whyIsMyCarPullingToOneSideEs,
  },
  {
    id: "why-is-my-car-shaking",
    locale: "es",
    slug: "coche-vibra-causas",
    path: "/es/blog/coche-vibra-causas",
    published: true,
    content: whyIsMyCarShakingEs,
  },
  {
    id: "why-is-my-fuel-economy-getting-worse",
    locale: "es",
    slug: "por-que-coche-consume-mas-combustible",
    path: "/es/blog/por-que-coche-consume-mas-combustible",
    published: true,
    content: whyIsMyFuelEconomyGettingWorseEs,
  },
  {
    id: "why-is-my-steering-wheel-shaking",
    locale: "es",
    slug: "volante-vibra-causas",
    path: "/es/blog/volante-vibra-causas",
    published: true,
    content: whyIsMySteeringWheelShakingEs,
  },
  {
    id: "why-is-there-white-smoke-from-exhaust",
    locale: "es",
    slug: "humo-blanco-escape-coche",
    path: "/es/blog/humo-blanco-escape-coche",
    published: true,
    content: whyIsThereWhiteSmokeFromExhaustEs,
  },
];

for (const entry of ES_POC_REGISTRY) {
  if (entry.content.seo.path !== entry.path) {
    throw new Error(`ES registry "${entry.id}" content.seo.path must match path`);
  }
  const expectedFaqs =
    entry.id === "when-to-check-tire-pressure" ||
    entry.id === "when-to-replace-shocks-and-struts" ||
    entry.id === "why-is-my-car-pulling-to-one-side"
      ? 7
      : 6;
  if (entry.content.faqs.length !== expectedFaqs) {
    throw new Error(`ES registry "${entry.id}" must have ${expectedFaqs} FAQs`);
  }
}

export function getEsPreviewRegistryEntries(): readonly LocalizedGuideRegistryEntry[] {
  return ES_POC_REGISTRY;
}

export function getEsRegistryEntryByPath(path: string): LocalizedGuideRegistryEntry | undefined {
  return ES_POC_REGISTRY.find((entry) => entry.path === path);
}
