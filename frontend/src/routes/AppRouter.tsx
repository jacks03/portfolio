import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import App from "../App";
import { AuthProvider } from "../contexts/AuthContext";
import AdminLogin from "../pages/admin/AdminLogin";
import AdminDashboard from "../pages/admin/AdminDashboard";
import ProtectedRoute from "../components/admin/ProtectedRoute";
import AdminProjects from "../pages/admin/AdminProjects";

export default function AppRouter() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Portafolio público */}
          <Route path="/" element={<App />} />

          {/* Inicio de sesión administrativo */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Panel de administración */}
          <Route element={<ProtectedRoute />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />

            <Route path="/admin/projects" element={<AdminProjects />} />
          </Route>
          {/* Rutas inexistentes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
