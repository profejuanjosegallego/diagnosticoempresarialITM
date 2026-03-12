import { useNavigate } from "react-router-dom";

export function useAuth() {
  const navigate = useNavigate();
  const nombre = sessionStorage.getItem("nombreUsuario");

  function requireAuth() {
    if (!nombre) {
      navigate("/", { replace: true });
      return false;
    }
    return true;
  }

  function logout() {
    sessionStorage.clear();
    navigate("/", { replace: true });
  }

  return { nombre, requireAuth, logout };
}
