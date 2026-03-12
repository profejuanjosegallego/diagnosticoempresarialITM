import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "../layouts/AppLayout";
import RegisterPage from "../pages/RegisterPage";
import LoginPage from "../pages/LoginPage";
import ValoracionPage from "../pages/ValoracionPage";
import CompetitividadPage from "../pages/CompetitividadPage";
import ResultadosPage from "../pages/ResultadosPage";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth pages (no navbar) */}
        <Route path="/" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* App pages (with navbar) */}
        <Route element={<AppLayout />}>
          <Route path="/valoracion" element={<ValoracionPage />} />
          <Route path="/competitividad" element={<CompetitividadPage />} />
          <Route path="/resultados" element={<ResultadosPage />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
