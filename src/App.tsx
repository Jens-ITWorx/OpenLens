import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import ObservatoryPage from "./pages/ObservatoryPage";
import MunicipalitiesPage from "./pages/MunicipalitiesPage";
import MunicipalityTwinPage from "./pages/MunicipalityTwinPage";
import DatasetCatalogPage from "./pages/DatasetCatalogPage";
import DatasetUploadPage from "./pages/DatasetUploadPage";
import DatasetProfilePage from "./pages/DatasetProfilePage";
import ClaimsPage from "./pages/ClaimsPage";
import ClaimDetailPage from "./pages/ClaimDetailPage";
import CasesPage from "./pages/CasesPage";
import CaseWorkspacePage from "./pages/CaseWorkspacePage";
import OntologyPage from "./pages/OntologyPage";
import SettingsPage from "./pages/SettingsPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppLayout>
          <Routes>
            <Route path="/" element={<ObservatoryPage />} />
            <Route path="/municipalities" element={<MunicipalitiesPage />} />
            <Route path="/municipalities/:id" element={<MunicipalityTwinPage />} />
            <Route path="/datasets" element={<DatasetCatalogPage />} />
            <Route path="/datasets/upload" element={<DatasetUploadPage />} />
            <Route path="/datasets/:id/profile" element={<DatasetProfilePage />} />
            <Route path="/claims" element={<ClaimsPage />} />
            <Route path="/claims/:id" element={<ClaimDetailPage />} />
            <Route path="/cases" element={<CasesPage />} />
            <Route path="/cases/:id" element={<CaseWorkspacePage />} />
            <Route path="/ontology" element={<OntologyPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AppLayout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;