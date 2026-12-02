import { Route } from "react-router-dom";
import ItLandingPage from "./pages/ItLandingPage";
import ItCarMaintenanceTrackerPage from "./pages/ItCarMaintenanceTrackerPage";
import ItCarServiceHistoryPage from "./pages/ItCarServiceHistoryPage";
import ItVehicleMaintenanceLogPage from "./pages/ItVehicleMaintenanceLogPage";
import ItCarServiceHistoryAppPage from "./pages/ItCarServiceHistoryAppPage";
import ItVehicleServiceReminderPage from "./pages/ItVehicleServiceReminderPage";
import ItShareCarMaintenanceHistoryPage from "./pages/ItShareCarMaintenanceHistoryPage";
import ItHowCarCareDiaryWorksPage from "./pages/ItHowCarCareDiaryWorksPage";
import ItFleetManagementAppPage from "./pages/ItFleetManagementAppPage";
import ItFleetMaintenanceAppPage from "./pages/ItFleetMaintenanceAppPage";
import ItSmallBusinessFleetManagementAppPage from "./pages/ItSmallBusinessFleetManagementAppPage";
import ItCarRentalFleetMaintenanceAppPage from "./pages/ItCarRentalFleetMaintenanceAppPage";
import ItVehicleMaintenanceAppForDealersPage from "./pages/ItVehicleMaintenanceAppForDealersPage";
import ItBlogPage from "./ItBlogPage";
import { LocalizedGuideArticle } from "../pages/blog/LocalizedGuideArticle";
import { IT_BLOG_HUB_PATH, IT_HOME_PATH } from "./itSiteChrome";
import { getItPreviewRegistryEntries } from "./registry";

/** IT preview build only (Vite alias when IT_POC=1). Products + unpublished blog hub/guides. */
export const itPocRouteElement = (
  <>
    <Route path={IT_HOME_PATH} element={<ItLandingPage />} />
    <Route path="/it/app-manutenzione-auto" element={<ItCarMaintenanceTrackerPage />} />
    <Route path="/it/storico-manutenzione-auto" element={<ItCarServiceHistoryPage />} />
    <Route path="/it/app-storico-manutenzione-auto" element={<ItCarServiceHistoryAppPage />} />
    <Route path="/it/registro-manutenzione-auto" element={<ItVehicleMaintenanceLogPage />} />
    <Route path="/it/promemoria-manutenzione-auto" element={<ItVehicleServiceReminderPage />} />
    <Route path="/it/condividere-storico-manutenzione-auto" element={<ItShareCarMaintenanceHistoryPage />} />
    <Route path="/it/come-funziona-carcare-diary" element={<ItHowCarCareDiaryWorksPage />} />
    <Route path="/it/gestione-manutenzione-flotte" element={<ItFleetManagementAppPage />} />
    <Route path="/it/app-manutenzione-flotte" element={<ItFleetMaintenanceAppPage />} />
    <Route path="/it/gestione-flotta-piccole-imprese" element={<ItSmallBusinessFleetManagementAppPage />} />
    <Route path="/it/manutenzione-flotte-autonoleggio" element={<ItCarRentalFleetMaintenanceAppPage />} />
    <Route
      path="/it/storico-manutenzione-auto-concessionari"
      element={<ItVehicleMaintenanceAppForDealersPage />}
    />
    <Route path={IT_BLOG_HUB_PATH} element={<ItBlogPage />} />
    {getItPreviewRegistryEntries().map((entry) => (
      <Route
        key={entry.path}
        path={entry.path}
        element={<LocalizedGuideArticle content={entry.content} />}
      />
    ))}
  </>
);
