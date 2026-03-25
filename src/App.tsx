import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { RoleProvider, useRole } from "@/contexts/RoleContext";
import { AppLayout } from "@/components/layout/AppLayout";
import AuthPage from "@/pages/auth/AuthPage";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import VenueManagement from "@/pages/admin/VenueManagement";
import EventManagement from "@/pages/admin/EventManagement";
import AdminExhibitors from "@/pages/admin/AdminExhibitors";
import UserManagement from "@/pages/admin/UserManagement";
import ExhibitorDashboard from "@/pages/exhibitor/ExhibitorDashboard";
import ExhibitorEvents from "@/pages/exhibitor/ExhibitorEvents";
import ExhibitorLeads from "@/pages/exhibitor/ExhibitorLeads";
import QRScanner from "@/pages/exhibitor/QRScanner";
import VisitorEvents from "@/pages/visitor/VisitorEvents";
import VisitorQR from "@/pages/visitor/VisitorQR";
import VisitorExhibitors from "@/pages/visitor/VisitorExhibitors";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

function AppRoutes() {
  const { role } = useRole();

  return (
    <Routes>
      <Route path="/auth" element={<AuthPage />} />
      <Route path="/" element={
        <Navigate to={role === "admin" ? "/admin" : role === "exhibitor" ? "/exhibitor" : "/visitor"} replace />
      } />

      {/* Admin */}
      <Route path="/admin" element={<AppLayout><AdminDashboard /></AppLayout>} />
      <Route path="/admin/venues" element={<AppLayout><VenueManagement /></AppLayout>} />
      <Route path="/admin/events" element={<AppLayout><EventManagement /></AppLayout>} />
      <Route path="/admin/exhibitors" element={<AppLayout><AdminExhibitors /></AppLayout>} />
      <Route path="/admin/users" element={<AppLayout><UserManagement /></AppLayout>} />

      {/* Exhibitor */}
      <Route path="/exhibitor" element={<AppLayout><ExhibitorDashboard /></AppLayout>} />
      <Route path="/exhibitor/events" element={<AppLayout><ExhibitorEvents /></AppLayout>} />
      <Route path="/exhibitor/leads" element={<AppLayout><ExhibitorLeads /></AppLayout>} />
      <Route path="/exhibitor/scanner" element={<AppLayout><QRScanner /></AppLayout>} />

      {/* Visitor */}
      <Route path="/visitor" element={<AppLayout><VisitorEvents /></AppLayout>} />
      <Route path="/visitor/qr" element={<AppLayout><VisitorQR /></AppLayout>} />
      <Route path="/visitor/exhibitors" element={<AppLayout><VisitorExhibitors /></AppLayout>} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <RoleProvider>
          <AppRoutes />
        </RoleProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
