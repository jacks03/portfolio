import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import App from "../App";
import { AuthProvider } from "../contexts/AuthContext";
import AdminLogin from "../pages/admin/AdminLogin";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminProjects from "../pages/admin/AdminProjects";
import AdminSkills from "../pages/admin/AdminSkills";
import ProtectedRoute from "../components/admin/ProtectedRoute";
import AdminCertifications from "../components/admin/AdminCertifications";
import AdminExperience from "../components/admin/AdminExperience";
import AdminMessages from "../pages/admin/AdminMessages";

export default function AppRouter() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Portafolio público */}
          <Route path="/" element={<App />} />

          {/* Inicio de sesión administrativo */}
          <Route
            path="/admin"
            element={<Navigate to="/admin/login" replace />}
          />
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Rutas protegidas del panel administrativo */}
          <Route element={<ProtectedRoute />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/projects" element={<AdminProjects />} />
            <Route path="/admin/skills" element={<AdminSkills />} />
            <Route
              path="/admin/certifications"
              element={<AdminCertifications />}
            />
            <Route path="/admin/experience" element={<AdminExperience />} />
            <Route path="/admin/messages" element={<AdminMessages />} />
          </Route>

          {/* Rutas inexistentes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
