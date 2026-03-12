import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { obtenerEmpresas } from "../services/api";
import Input from "../components/Input";
import Button from "../components/Button";
import Footer from "../layouts/Footer";
import logoItm from "../assets/logoitm.png";

export default function LoginPage() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();

  async function onSubmit(data) {
    const correo = data.emailLogin.trim();
    const password = data.passwordLogin;

    if (!correo || !password) {
      return Swal.fire({
        title: "Campos incompletos",
        text: "Por favor ingresa tu correo y contrasena.",
        icon: "warning",
        confirmButtonColor: "#011C5B",
      });
    }

    try {
      Swal.fire({
        title: "Consultando base de datos...",
        text: "Estamos verificando tus credenciales, por favor espera.",
        allowOutsideClick: false,
        didOpen: () => Swal.showLoading(),
      });

      const empresas = await obtenerEmpresas();
      Swal.close();

      const empresaEncontrada = empresas.find(
        (emp) => emp.correo === correo && emp.password === password
      );

      if (empresaEncontrada) {
        sessionStorage.setItem("nombreUsuario", empresaEncontrada.nombreResponsable);

        await Swal.fire({
          title: "Bienvenido",
          text: `Hola, ${empresaEncontrada.nombreResponsable}`,
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        });

        navigate("/valoracion", { replace: true });
      } else {
        Swal.fire({
          title: "Credenciales incorrectas",
          text: "El correo o la contrasena no coinciden con nuestros registros.",
          icon: "error",
          confirmButtonColor: "#011C5B",
        });
      }
    } catch (error) {
      Swal.close();
      Swal.fire({
        title: "Error de conexion",
        text: "No se pudo contactar con el servidor.",
        icon: "error",
        confirmButtonColor: "#011C5B",
      });
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Split layout */}
      <main className="flex-1 flex flex-col lg:flex-row">
        {/* Left panel: Brand */}
        <div className="relative lg:w-1/2 overflow-hidden bg-gradient-to-br from-itm-blue via-itm-blue-light to-itm-blue-dark flex items-center justify-center px-8 py-16 lg:py-0">
          {/* Dot grid */}
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "28px 28px",
            }}
          />
          {/* Glow */}
          <div className="absolute top-1/4 right-0 w-72 h-72 bg-itm-orange/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-56 h-56 bg-white/5 rounded-full blur-3xl" />

          <div className="relative text-center lg:text-left max-w-md animate-slide-up">
            <div className="inline-block p-4 bg-white rounded-2xl shadow-lg mb-6">
              <img src={logoItm} alt="Logo ITM" className="h-16 w-auto" />
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold text-white leading-tight">
              Ingreso a la plataforma
            </h1>
            <p className="mt-3 text-white/50 text-sm leading-relaxed">
              Diagnostico empresarial para pymes. Accede a tu cuenta para continuar con la evaluacion de tu organizacion.
            </p>

            {/* Stats */}
            <div className="flex items-center justify-center lg:justify-start gap-6 mt-8">
              {[
                { value: "9", label: "Areas evaluadas" },
                { value: "IA", label: "Interpretacion" },
                { value: "PDF", label: "Reporte" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-xl font-bold text-itm-orange">{stat.value}</div>
                  <div className="text-xs text-white/40 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right panel: Form */}
        <div className="lg:w-1/2 flex items-center justify-center px-6 py-12 lg:py-0 bg-[#FAFBFD]">
          <div className="w-full max-w-sm animate-scale-in">
            {/* Card */}
            <div className="bg-white rounded-2xl shadow-card border border-gray-100 overflow-hidden">
              <div className="px-6 pt-8 pb-2">
                <h2 className="text-xl font-bold text-itm-blue">Bienvenido de vuelta</h2>
                <p className="text-xs text-itm-blue/50 mt-1">Ingresa tus credenciales para continuar</p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="px-6 pb-6 pt-4 space-y-5">
                <Input
                  label="Correo electronico"
                  id="emailLogin"
                  type="email"
                  placeholder="correo@empresa.com"
                  {...register("emailLogin", { required: "Campo requerido" })}
                  error={errors.emailLogin?.message}
                />
                <Input
                  label="Contrasena"
                  id="passwordLogin"
                  type="password"
                  placeholder="Tu contrasena"
                  {...register("passwordLogin", { required: "Campo requerido" })}
                  error={errors.passwordLogin?.message}
                />
                <Button type="submit" className="w-full">
                  Iniciar sesion
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Button>
              </form>

              <div className="px-6 py-4 bg-itm-gray-light/40 border-t border-gray-100 text-center">
                <p className="text-sm text-itm-blue/50">
                  No tienes una cuenta?{" "}
                  <Link to="/" className="text-itm-orange font-semibold hover:underline">
                    Registrate
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
