import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useHealthcareStore } from "./lib/store";

// Layout
import Layout from '@/components/Layout';
import Login from '@/pages/Login';
import Dashboard from '@/pages/Dashboard';
import Patients from '@/pages/Patients';
import Appointments from '@/pages/Appointments';
import MedicalRecords from '@/pages/medicalRecord';
import MedicalKnowledge from '@/pages/MedicalKnowledge';
import DietPlans from '@/pages/DitePlans';
import ExercisePlans from '@/pages/ExercisePlans';
import Index from '@/pages/index';
import NotFound from '@/pages/NotFound';

const queryClient = new QueryClient();

// Protected Route Component
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useHealthcareStore();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }>
            <Route index element={<Dashboard />} />
            <Route path="patients" element={<Patients />} />
            <Route path="appointments" element={<Appointments />} />
            <Route path="medical-records" element={<MedicalRecords />} />
            <Route path="diet-plans" element={<DietPlans />} />
            <Route path="exercise-plans" element={<ExercisePlans />} />
            <Route path="my-appointments" element={<Appointments />} />
            <Route path="my-records" element={<MedicalRecords />} />
            <Route path="records" element={<MedicalRecords />} />
            <Route path="wellness" element={<div className="p-6">Coming Soon: Wellness Plans</div>} />
            <Route path="doctors" element={<div className="p-6">Coming Soon: Doctor Management</div>} />
            <Route path="knowledge" element={<MedicalKnowledge />} />
          </Route>
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
