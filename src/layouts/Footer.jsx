import logoAlcaldia from "../assets/logo-alcaldia.svg";
import logosIcontec from "../assets/logos-icontec.svg";
import logoItm from "../assets/logoitm.png";

export default function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-itm-blue via-itm-blue-dark to-itm-blue" />
      <div className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-14">
        {/* Top: logos row */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-10 lg:gap-16">
          {/* ITM brand */}
          <div className="flex flex-col items-center lg:items-start gap-4 flex-shrink-0">
            <div className="bg-white rounded-xl px-5 py-4">
              <img src={logoItm} alt="Logo ITM" className="h-20 w-auto" />
            </div>
            <p className="text-white/50 text-xs font-medium tracking-wider uppercase">
              Diagnostico Empresarial
            </p>
          </div>

          {/* Divider (desktop) */}
          <div className="hidden lg:block w-px h-24 bg-white/10 self-center" />

          {/* Description */}
          <div className="flex-1 text-center lg:text-left">
            <p className="text-sm text-white/70 leading-relaxed max-w-xl">
              Proyecto desarrollado por la Facultad de Ciencias Economicas y Administrativas del ITM
              como parte de su compromiso con la innovacion, el emprendimiento y la transformacion digital
              en las organizaciones del territorio.
            </p>

            {/* Alliance logos */}
            <div className="flex items-center justify-center lg:justify-start gap-8 mt-6">
              <div className="bg-white rounded-xl px-6 py-4 flex items-center gap-8">
                <img src={logoAlcaldia} alt="Alcaldia de Medellin" className="h-20 w-auto" />
                <span className="w-px h-14 bg-gray-200" />
                <img src={logosIcontec} alt="Icontec" className="h-20 w-auto" />
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div className="flex flex-col items-center lg:items-end gap-3 flex-shrink-0">
            <h4 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-1">Plataforma</h4>
            <a href="/" className="text-sm text-white/60 hover:text-itm-orange transition-colors duration-200">Registro</a>
            <a href="/login" className="text-sm text-white/60 hover:text-itm-orange transition-colors duration-200">Iniciar sesion</a>
            <a href="/valoracion" className="text-sm text-white/60 hover:text-itm-orange transition-colors duration-200">Diagnostico</a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/40">
            &copy; 2025 Institucion Universitaria ITM - Todos los derechos reservados
          </p>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-white/40">Plataforma activa</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
