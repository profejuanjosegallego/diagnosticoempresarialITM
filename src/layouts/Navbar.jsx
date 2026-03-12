import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import { useAuth } from "../hooks/useAuth";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { nombre, logout } = useAuth();
  const location = useLocation();

  const links = [
    { to: "/valoracion", label: "Valoracion" },
    { to: "/competitividad", label: "Mapa de competitividad" },
  ];

  function handleLogout() {
    Swal.fire({
      title: "Deseas salir?",
      text: "Se cerrara la sesion actual.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Si, cerrar sesion",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#011C5B",
    }).then((result) => {
      if (result.isConfirmed) logout();
    });
  }

  return (
    <header className="bg-itm-blue sticky top-0 z-50 shadow-lg">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 rounded-btn text-sm font-medium transition-all duration-200
                  ${location.pathname === link.to
                    ? "bg-white/15 text-white"
                    : "text-white/70 hover:text-white hover:bg-white/10"
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            {nombre && (
              <span className="text-white/90 text-sm font-medium">
                {nombre}
              </span>
            )}
            <button
              onClick={handleLogout}
              className="px-4 py-1.5 text-sm font-medium text-white border border-white/40 rounded-btn hover:bg-white/10 transition-all duration-200 cursor-pointer"
            >
              Cerrar sesion
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white p-2 cursor-pointer"
            aria-label="Toggle navigation"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            menuOpen ? "max-h-60 pb-4" : "max-h-0"
          }`}
        >
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className={`block px-4 py-2 rounded-btn text-sm font-medium transition-colors mb-1
                ${location.pathname === link.to
                  ? "bg-white/15 text-white"
                  : "text-white/70 hover:text-white hover:bg-white/10"
                }`}
            >
              {link.label}
            </Link>
          ))}
          {nombre && (
            <div className="px-4 py-2 text-white/90 text-sm">{nombre}</div>
          )}
          <button
            onClick={handleLogout}
            className="mx-4 mt-2 px-4 py-1.5 text-sm text-white border border-white/40 rounded-btn hover:bg-white/10 transition-colors w-[calc(100%-2rem)] cursor-pointer"
          >
            Cerrar sesion
          </button>
        </div>
      </nav>
    </header>
  );
}
