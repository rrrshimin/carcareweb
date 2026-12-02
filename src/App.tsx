import { lazy, Suspense, useEffect } from "react";
import { Analytics } from "@vercel/analytics/react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import { MobileAppBanner } from "./components/MobileAppBanner";
import { frPocRouteElement } from "@fr-poc-routes";
import { dePocRouteElement } from "@de-poc-routes";
import { esPocRouteElement } from "@es-poc-routes";
import { itPocRouteElement } from "@it-poc-routes";

const dePocBuild = Boolean(import.meta.env.VITE_DE_POC);
const esPocBuild = Boolean(import.meta.env.VITE_ES_POC);
const itPocBuild = Boolean(import.meta.env.VITE_IT_POC);

const CarMaintenanceTrackerPage = lazy(() => import("./pages/CarMaintenanceTrackerPage"));
const CarServiceHistoryPage = lazy(() => import("./pages/CarServiceHistoryPage"));
const VehicleMaintenanceLogPage = lazy(() => import("./pages/VehicleMaintenanceLogPage"));
const BlogPage = lazy(() => import("./pages/BlogPage"));
const CarMaintenanceChecklistArticle = lazy(() => import("./pages/blog/CarMaintenanceChecklistArticle"));
const HowToTrackCarMaintenanceArticle = lazy(() => import("./pages/blog/HowToTrackCarMaintenanceArticle"));
const WhatToIncludeInCarServiceHistoryArticle = lazy(() => import("./pages/blog/WhatToIncludeInCarServiceHistoryArticle"));
const HowToKeepCarServiceRecordsOrganizedArticle = lazy(() => import("./pages/blog/HowToKeepCarServiceRecordsOrganizedArticle"));
const SupportPage = lazy(() => import("./pages/SupportPage"));
const VehiclePage = lazy(() => import("./pages/VehiclePage"));
const PrivacyPolicyPage = lazy(() => import("./pages/PrivacyPolicyPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));
const TermsPage = lazy(() => import("./pages/TermsPage"));
const HowCarCareDiaryWorksPage = lazy(() => import("./pages/HowCarCareDiaryWorksPage"));
const HelpPage = lazy(() => import("./pages/HelpPage"));
const GettingStartedArticle = lazy(() => import("./pages/help/GettingStartedArticle"));
const ShareVehicleHistoryArticle = lazy(() => import("./pages/help/ShareVehicleHistoryArticle"));
const LogFirstServiceArticle = lazy(() => import("./pages/help/LogFirstServiceArticle"));
const PlansArticle = lazy(() => import("./pages/help/PlansArticle"));
const MileageAccuracyArticle = lazy(() => import("./pages/help/MileageAccuracyArticle"));
const DeleteAccountPage = lazy(() => import("./pages/DeleteAccountPage"));
const FleetManagementAppPage = lazy(() => import("./pages/FleetManagementAppPage"));
const FleetLandingPage = lazy(() => import("./pages/fleet/FleetLandingPage"));
const FleetMaintenanceAppPage = lazy(() => import("./pages/FleetMaintenanceAppPage"));
const CarRentalFleetMaintenanceAppPage = lazy(() => import("./pages/CarRentalFleetMaintenanceAppPage"));
const SmallBusinessFleetManagementAppPage = lazy(() => import("./pages/SmallBusinessFleetManagementAppPage"));
const VehicleMaintenanceAppForDealersPage = lazy(() => import("./pages/VehicleMaintenanceAppForDealersPage"));
const BestCarMaintenanceAppsArticle = lazy(() => import("./pages/blog/BestCarMaintenanceAppsArticle"));
const CarServiceHistoryAppPage = lazy(() => import("./pages/CarServiceHistoryAppPage"));
const VehicleServiceReminderAppPage = lazy(() => import("./pages/VehicleServiceReminderAppPage"));
const ShareCarMaintenanceHistoryPage = lazy(() => import("./pages/ShareCarMaintenanceHistoryPage"));
const WhenToChangeEngineOilArticle = lazy(() => import("./pages/blog/WhenToChangeEngineOilArticle"));
const WhenToReplaceBrakePadsArticle = lazy(() => import("./pages/blog/WhenToReplaceBrakePadsArticle"));
const WhenToRotateTiresArticle = lazy(() => import("./pages/blog/WhenToRotateTiresArticle"));
const WhenToChangeBrakeFluidArticle = lazy(() => import("./pages/blog/WhenToChangeBrakeFluidArticle"));
const WhenToChangeCoolantArticle = lazy(() => import("./pages/blog/WhenToChangeCoolantArticle"));
const WhenToReplaceEngineAirFilterArticle = lazy(() => import("./pages/blog/WhenToReplaceEngineAirFilterArticle"));
const WhenToReplaceCabinAirFilterArticle = lazy(() => import("./pages/blog/WhenToReplaceCabinAirFilterArticle"));
const WhenToReplaceSparkPlugsArticle = lazy(() => import("./pages/blog/WhenToReplaceSparkPlugsArticle"));
const WhenToChangeTransmissionFluidArticle = lazy(() => import("./pages/blog/WhenToChangeTransmissionFluidArticle"));
const WhenToReplaceTimingBeltArticle = lazy(() => import("./pages/blog/WhenToReplaceTimingBeltArticle"));
const CarMaintenanceScheduleByMileageArticle = lazy(() => import("./pages/blog/CarMaintenanceScheduleByMileageArticle"));
const WhenToReplaceCarBatteryArticle = lazy(() => import("./pages/blog/WhenToReplaceCarBatteryArticle"));
const WhenToReplaceWindshieldWipersArticle = lazy(() => import("./pages/blog/WhenToReplaceWindshieldWipersArticle"));
const WhenToCheckTirePressureArticle = lazy(() => import("./pages/blog/WhenToCheckTirePressureArticle"));
const WhenToChangePowerSteeringFluidArticle = lazy(() => import("./pages/blog/WhenToChangePowerSteeringFluidArticle"));
const WhenToReplaceSerpentineBeltArticle = lazy(() => import("./pages/blog/WhenToReplaceSerpentineBeltArticle"));
const WhenToReplaceHeadlightsArticle = lazy(() => import("./pages/blog/WhenToReplaceHeadlightsArticle"));
const WhenToChangeFuelFilterArticle = lazy(() => import("./pages/blog/WhenToChangeFuelFilterArticle"));
const WhenToGetWheelAlignmentArticle = lazy(() => import("./pages/blog/WhenToGetWheelAlignmentArticle"));
const WhenToReplaceBrakeRotorsArticle = lazy(() => import("./pages/blog/WhenToReplaceBrakeRotorsArticle"));
const WhenToReplaceTiresArticle = lazy(() => import("./pages/blog/WhenToReplaceTiresArticle"));
const WhenToServiceCarAcArticle = lazy(() => import("./pages/blog/WhenToServiceCarAcArticle"));
const WhenToChangeOilFilterArticle = lazy(() => import("./pages/blog/WhenToChangeOilFilterArticle"));
const WhyIsMyCarOverheatingArticle = lazy(() => import("./pages/blog/WhyIsMyCarOverheatingArticle"));
const WhyAreMyBrakesSqueakingArticle = lazy(() => import("./pages/blog/WhyAreMyBrakesSqueakingArticle"));
const WhyIsMyCarShakingArticle = lazy(() => import("./pages/blog/WhyIsMyCarShakingArticle"));
const WhatDoesCheckEngineLightMeanArticle = lazy(() => import("./pages/blog/WhatDoesCheckEngineLightMeanArticle"));
const WhyIsMyCarLeakingOilArticle = lazy(() => import("./pages/blog/WhyIsMyCarLeakingOilArticle"));
const WhyDoesMyCarSmellLikeGasArticle = lazy(() => import("./pages/blog/WhyDoesMyCarSmellLikeGasArticle"));
const WhyWontMyCarStartArticle = lazy(() => import("./pages/blog/WhyWontMyCarStartArticle"));
const WhatCarFluidsShouldICheckArticle = lazy(() => import("./pages/blog/WhatCarFluidsShouldICheckArticle"));
const WhyAreMyTiresWearingUnevenlyArticle = lazy(() => import("./pages/blog/WhyAreMyTiresWearingUnevenlyArticle"));
const WhyIsThereWhiteSmokeFromExhaustArticle = lazy(() => import("./pages/blog/WhyIsThereWhiteSmokeFromExhaustArticle"));
const WhyDoesMyCarSmellLikeBurningArticle = lazy(() => import("./pages/blog/WhyDoesMyCarSmellLikeBurningArticle"));
const WhyIsMyFuelEconomyGettingWorseArticle = lazy(() => import("./pages/blog/WhyIsMyFuelEconomyGettingWorseArticle"));
const WhyIsMySteeringWheelShakingArticle = lazy(() => import("./pages/blog/WhyIsMySteeringWheelShakingArticle"));
const WhyIsMyCarPullingToOneSideArticle = lazy(() => import("./pages/blog/WhyIsMyCarPullingToOneSideArticle"));
const WhyDoesMyCarBatteryKeepDyingArticle = lazy(() => import("./pages/blog/WhyDoesMyCarBatteryKeepDyingArticle"));
const WhyIsMyCarLeakingCoolantArticle = lazy(() => import("./pages/blog/WhyIsMyCarLeakingCoolantArticle"));
const WhenToReplaceShocksAndStrutsArticle = lazy(() => import("./pages/blog/WhenToReplaceShocksAndStrutsArticle"));
const UsedCarInspectionChecklistArticle = lazy(() => import("./pages/blog/UsedCarInspectionChecklistArticle"));
const HowToPrepareCarForRoadTripArticle = lazy(() => import("./pages/blog/HowToPrepareCarForRoadTripArticle"));

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) return;
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

/** App shell + routes (used by BrowserRouter and FR SSG StaticRouter). */
export function AppContent() {
  return (
    <>
      <ScrollToTop />
      <MobileAppBanner />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/privacy"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <PrivacyPolicyPage />
            </Suspense>
          }
        />
        <Route
          path="/terms"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <TermsPage />
            </Suspense>
          }
        />
        <Route
          path="/support"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <SupportPage />
            </Suspense>
          }
        />
        <Route
          path="/car-maintenance-tracker"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <CarMaintenanceTrackerPage />
            </Suspense>
          }
        />
        <Route
          path="/car-service-history"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <CarServiceHistoryPage />
            </Suspense>
          }
        />
        <Route
          path="/vehicle-maintenance-log"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <VehicleMaintenanceLogPage />
            </Suspense>
          }
        />
        <Route
          path="/car-service-history-app"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <CarServiceHistoryAppPage />
            </Suspense>
          }
        />
        <Route
          path="/vehicle-service-reminder-app"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <VehicleServiceReminderAppPage />
            </Suspense>
          }
        />
        <Route
          path="/share-car-maintenance-history"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <ShareCarMaintenanceHistoryPage />
            </Suspense>
          }
        />
        <Route
          path="/blog"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <BlogPage />
            </Suspense>
          }
        />
        <Route
          path="/blog/car-maintenance-checklist"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <CarMaintenanceChecklistArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/how-to-track-car-maintenance"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <HowToTrackCarMaintenanceArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/what-to-include-in-a-car-service-history"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhatToIncludeInCarServiceHistoryArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/how-to-keep-car-service-records-organized"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <HowToKeepCarServiceRecordsOrganizedArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/best-car-maintenance-apps"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <BestCarMaintenanceAppsArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/when-to-change-engine-oil"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhenToChangeEngineOilArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/when-to-replace-brake-pads"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhenToReplaceBrakePadsArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/when-to-rotate-tires"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhenToRotateTiresArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/when-to-change-brake-fluid"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhenToChangeBrakeFluidArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/when-to-change-coolant"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhenToChangeCoolantArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/when-to-replace-engine-air-filter"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhenToReplaceEngineAirFilterArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/when-to-replace-cabin-air-filter"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhenToReplaceCabinAirFilterArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/when-to-replace-spark-plugs"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhenToReplaceSparkPlugsArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/when-to-change-transmission-fluid"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhenToChangeTransmissionFluidArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/when-to-replace-timing-belt"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhenToReplaceTimingBeltArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/car-maintenance-schedule-by-mileage"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <CarMaintenanceScheduleByMileageArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/when-to-replace-car-battery"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhenToReplaceCarBatteryArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/when-to-replace-windshield-wipers"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhenToReplaceWindshieldWipersArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/when-to-check-tire-pressure"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhenToCheckTirePressureArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/when-to-change-power-steering-fluid"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhenToChangePowerSteeringFluidArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/when-to-replace-serpentine-belt"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhenToReplaceSerpentineBeltArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/when-to-replace-headlights"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhenToReplaceHeadlightsArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/when-to-change-fuel-filter"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhenToChangeFuelFilterArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/when-to-get-wheel-alignment"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhenToGetWheelAlignmentArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/when-to-replace-brake-rotors"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhenToReplaceBrakeRotorsArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/when-to-replace-tires"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhenToReplaceTiresArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/when-to-service-car-ac"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhenToServiceCarAcArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/when-to-change-oil-filter"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhenToChangeOilFilterArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/why-is-my-car-overheating"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhyIsMyCarOverheatingArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/why-are-my-brakes-squeaking"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhyAreMyBrakesSqueakingArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/why-is-my-car-shaking"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhyIsMyCarShakingArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/what-does-check-engine-light-mean"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhatDoesCheckEngineLightMeanArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/why-is-my-car-leaking-oil"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhyIsMyCarLeakingOilArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/why-does-my-car-smell-like-gas"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhyDoesMyCarSmellLikeGasArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/why-wont-my-car-start"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhyWontMyCarStartArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/what-car-fluids-should-i-check"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhatCarFluidsShouldICheckArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/why-are-my-tires-wearing-unevenly"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhyAreMyTiresWearingUnevenlyArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/why-is-there-white-smoke-from-exhaust"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhyIsThereWhiteSmokeFromExhaustArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/why-does-my-car-smell-like-burning"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhyDoesMyCarSmellLikeBurningArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/why-is-my-fuel-economy-getting-worse"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhyIsMyFuelEconomyGettingWorseArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/why-is-my-steering-wheel-shaking"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhyIsMySteeringWheelShakingArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/why-is-my-car-pulling-to-one-side"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhyIsMyCarPullingToOneSideArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/why-does-my-car-battery-keep-dying"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhyDoesMyCarBatteryKeepDyingArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/why-is-my-car-leaking-coolant"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhyIsMyCarLeakingCoolantArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/when-to-replace-shocks-and-struts"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <WhenToReplaceShocksAndStrutsArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/used-car-inspection-checklist"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <UsedCarInspectionChecklistArticle />
            </Suspense>
          }
        />
        <Route
          path="/blog/how-to-prepare-car-for-road-trip"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <HowToPrepareCarForRoadTripArticle />
            </Suspense>
          }
        />
        {dePocBuild ? (
          dePocRouteElement
        ) : esPocBuild ? (
          esPocRouteElement
        ) : itPocBuild ? (
          itPocRouteElement
        ) : (
          <>
            {frPocRouteElement}
            {dePocRouteElement}
            {esPocRouteElement}
            {itPocRouteElement}
          </>
        )}
        <Route
          path="/help"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <HelpPage />
            </Suspense>
          }
        />
        <Route
          path="/help/getting-started-with-carcare-diary"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <GettingStartedArticle />
            </Suspense>
          }
        />
        <Route
          path="/help/updating-mileage-and-keeping-records-accurate"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <MileageAccuracyArticle />
            </Suspense>
          }
        />
        <Route
          path="/help/free-vs-multi-vehicle-plans"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <PlansArticle />
            </Suspense>
          }
        />
        <Route
          path="/help/how-to-log-your-first-service"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <LogFirstServiceArticle />
            </Suspense>
          }
        />
        <Route
          path="/help/how-to-share-your-vehicle-history"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <ShareVehicleHistoryArticle />
            </Suspense>
          }
        />
        <Route
          path="/how-carcare-diary-works"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <HowCarCareDiaryWorksPage />
            </Suspense>
          }
        />
        <Route
          path="/fleet-management-app"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <FleetManagementAppPage />
            </Suspense>
          }
        />
        <Route
          path="/fleet-us"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <FleetLandingPage locale="us" />
            </Suspense>
          }
        />
        <Route
          path="/fleet-uk"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <FleetLandingPage locale="uk" />
            </Suspense>
          }
        />
        <Route
          path="/fleet-fr"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <FleetLandingPage locale="fr" />
            </Suspense>
          }
        />
        <Route
          path="/fleet-maintenance-app"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <FleetMaintenanceAppPage />
            </Suspense>
          }
        />
        <Route
          path="/car-rental-fleet-maintenance-app"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <CarRentalFleetMaintenanceAppPage />
            </Suspense>
          }
        />
        <Route
          path="/small-business-fleet-management-app"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <SmallBusinessFleetManagementAppPage />
            </Suspense>
          }
        />
        <Route
          path="/vehicle-maintenance-app-for-dealers"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <VehicleMaintenanceAppForDealersPage />
            </Suspense>
          }
        />
        <Route
          path="/delete-account"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <DeleteAccountPage />
            </Suspense>
          }
        />
        <Route
          path="/:slug"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <VehiclePage />
            </Suspense>
          }
        />
        <Route
          path="*"
          element={
            <Suspense fallback={<ChunkLoading />}>
              <NotFoundPage />
            </Suspense>
          }
        />
      </Routes>
      <Analytics />
    </>
  );
}

function ChunkLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600" />
    </div>
  );
}

export default App;
