import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CareProvider } from "@/contexts/CareContext";
import { AppLayout } from "@/components/layout/AppLayout";
import Dashboard from "./pages/Dashboard";
import MaternalTrends from "./pages/MaternalTrends";
import FetalMonitoring from "./pages/FetalMonitoring";
import PostpartumRecovery from "./pages/PostpartumRecovery";
import Nutrition from "./pages/Nutrition";
import Alerts from "./pages/Alerts";
import Timeline from "./pages/Timeline";
import DoctorView from "./pages/DoctorView";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <CareProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppLayout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/maternal-trends" element={<MaternalTrends />} />
              <Route path="/fetal-monitoring" element={<FetalMonitoring />} />
              <Route path="/postpartum" element={<PostpartumRecovery />} />
              <Route path="/nutrition" element={<Nutrition />} />
              <Route path="/alerts" element={<Alerts />} />
              <Route path="/timeline" element={<Timeline />} />
              <Route path="/doctor" element={<DoctorView />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AppLayout>
        </BrowserRouter>
      </CareProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
