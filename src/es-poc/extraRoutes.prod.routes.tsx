import { Route } from "react-router-dom";
import EsLandingPage from "./pages/EsLandingPage";
import EsCarMaintenanceTrackerPage from "./pages/EsCarMaintenanceTrackerPage";
import EsCarServiceHistoryPage from "./pages/EsCarServiceHistoryPage";
import EsVehicleMaintenanceLogPage from "./pages/EsVehicleMaintenanceLogPage";
import EsCarServiceHistoryAppPage from "./pages/EsCarServiceHistoryAppPage";
import EsVehicleServiceReminderPage from "./pages/EsVehicleServiceReminderPage";
import EsShareCarMaintenanceHistoryPage from "./pages/EsShareCarMaintenanceHistoryPage";
import EsHowCarCareDiaryWorksPage from "./pages/EsHowCarCareDiaryWorksPage";
import EsFleetManagementAppPage from "./pages/EsFleetManagementAppPage";
import EsFleetMaintenanceAppPage from "./pages/EsFleetMaintenanceAppPage";
import EsSmallBusinessFleetManagementAppPage from "./pages/EsSmallBusinessFleetManagementAppPage";
import EsCarRentalFleetMaintenanceAppPage from "./pages/EsCarRentalFleetMaintenanceAppPage";
import EsVehicleMaintenanceAppForDealersPage from "./pages/EsVehicleMaintenanceAppForDealersPage";
import EsBlogPage from "./EsBlogPage";
import { LocalizedGuideArticle } from "../pages/blog/LocalizedGuideArticle";
import { ES_BLOG_HUB_PATH, ES_HOME_PATH } from "./esSiteChrome";
import { getPublishedRegistryEntries } from "./registry.prod";

const published = getPublishedRegistryEntries();

/** Production ES routes — static imports for SSR prerender (no lazy). */
export const esPocRouteElement = (
  <>
    <Route path={ES_HOME_PATH} element={<EsLandingPage />} />
    <Route path="/es/app-mantenimiento-coche" element={<EsCarMaintenanceTrackerPage />} />
    <Route path="/es/historial-mantenimiento-coche" element={<EsCarServiceHistoryPage />} />
    <Route path="/es/app-historial-mantenimiento-coche" element={<EsCarServiceHistoryAppPage />} />
    <Route path="/es/registro-mantenimiento-vehiculo" element={<EsVehicleMaintenanceLogPage />} />
    <Route path="/es/recordatorios-mantenimiento-coche" element={<EsVehicleServiceReminderPage />} />
    <Route path="/es/compartir-historial-mantenimiento-coche" element={<EsShareCarMaintenanceHistoryPage />} />
    <Route path="/es/como-funciona-carcare-diary" element={<EsHowCarCareDiaryWorksPage />} />
    <Route path="/es/gestion-mantenimiento-flotas" element={<EsFleetManagementAppPage />} />
    <Route path="/es/app-mantenimiento-flotas" element={<EsFleetMaintenanceAppPage />} />
    <Route
      path="/es/mantenimiento-vehiculos-pequenas-empresas"
      element={<EsSmallBusinessFleetManagementAppPage />}
    />
    <Route path="/es/mantenimiento-flotas-alquiler-coches" element={<EsCarRentalFleetMaintenanceAppPage />} />
    <Route
      path="/es/historial-mantenimiento-vehiculos-compraventa"
      element={<EsVehicleMaintenanceAppForDealersPage />}
    />
    <Route path={ES_BLOG_HUB_PATH} element={<EsBlogPage />} />
    {published.map((entry) => (
      <Route key={entry.path} path={entry.path} element={<LocalizedGuideArticle content={entry.content} />} />
    ))}
  </>
);
