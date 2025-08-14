import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import Navigation from "./components/Navigation";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

import PitchPage from "./pages/PitchPage";
import PorterBotPage from "./pages/PorterBotPage";
import PlatformPage from "./pages/PlatformPage";
import NotFound from "./pages/NotFound";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import SubmitPage from "./components/SubmitIdeaForm";
import DashboardPitch from "./components/pitch/DashboardPitch";
const queryClient = new QueryClient();

const AppLayout = () => {
  const location = useLocation();
  const hideNavOn = ["/", "/login", "/register"];
  const shouldShowNav = !hideNavOn.includes(location.pathname);

  return (
    <>
      {shouldShowNav && <Navigation />}
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        {/*<Route path="/dashboard" element={<Dashboard />} /> <-- Dashboard de pitch */}
        <Route path="/pitch" element={<DashboardPitch />} />
        <Route path="/porter-bot" element={<PorterBotPage />} />
        <Route path="/platform" element={<PlatformPage />} />
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/SubmitPage" element={<SubmitPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Toaster />
      <BrowserRouter>
        <HelmetProvider>
          <AppLayout />
        </HelmetProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
