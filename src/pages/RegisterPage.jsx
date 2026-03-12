import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { registrarEmpresa } from "../services/api";
import Input from "../components/Input";
import Select from "../components/Select";
import Button from "../components/Button";
import Footer from "../layouts/Footer";
import logoItm from "../assets/logoitm.png";

const sectores = [
  "1. Textil y Confecciones",
  "2. Flores",
  "3. Calzado, Cueros y Manufactura",
  "4. Servicios y Software",
  "5. Autopartes",
  "6. Agroindustrial",
  "7. Metalurgia y Metalmecanica",
  "8. Regalos y Artesanias",
  "9. Pecuario y Avicola",
  "10. Agricola",
  "11. Editorial y Artes Graficas",
];

const tamanos = ["Microempresa", "Pequeña", "Mediana", "Grande"];

const steps = [
  { id: 1, label: "Empresa", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" },
  { id: 2, label: "Responsable", icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" },
  { id: 3, label: "Seguridad", icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" },
];

export default function RegisterPage() {
  const { register, handleSubmit, formState: { errors }, trigger } = useForm({ defaultValues: { sector: "", tamano: "" } });
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  async function goNext() {
    let fields = [];
    if (step === 1) fields = ["empresa", "sector", "tamano", "ubicacion"];
    if (step === 2) fields = ["nombre", "cargo", "email", "telefono"];
    const valid = await trigger(fields);
    if (valid) setStep((s) => Math.min(s + 1, 3));
  }

  function goBack() {
    setStep((s) => Math.max(s - 1, 1));
  }

  async function onSubmit(data) {
    if (!data.terminos) {
      return Swal.fire({
        title: "Faltan respuestas",
        text: "Por favor completa todos los campos antes de enviar.",
        icon: "warning",
        confirmButtonColor: "#011C5B",
      });
    }

    if (data.password !== data.confirmPassword) {
      return Swal.fire({
        title: "Contrasenas no coinciden",
        text: "Verifica que ambas contrasenas sean iguales.",
        icon: "error",
        confirmButtonColor: "#011C5B",
      });
    }

    const payload = {
      nombreEmpresa: data.empresa.trim(),
      sector: data.sector.split(". ")[1] || "",
      tamanoEmpresa: data.tamano.trim(),
      ubicacion: data.ubicacion.trim(),
      nombreResponsable: data.nombre.trim(),
      cargoResponsable: data.cargo.trim(),
      correo: data.email.trim(),
      telefono: data.telefono.trim(),
      password: data.password,
      terminos: data.terminos,
    };

    try {
      Swal.fire({
        title: "Registrando empresa...",
        text: "Estamos guardando tu informacion en la base de datos.",
        allowOutsideClick: false,
        didOpen: () => Swal.showLoading(),
      });

      await registrarEmpresa(payload);
      Swal.close();

      await Swal.fire({
        title: "Registro exitoso",
        text: "Tu empresa ha sido registrada correctamente.",
        icon: "success",
        confirmButtonText: "Continuar",
        confirmButtonColor: "#011C5B",
      });

      sessionStorage.setItem("nombreUsuario", payload.nombreResponsable);
      navigate("/valoracion", { replace: true });
    } catch (error) {
      Swal.close();
      Swal.fire({
        title: "Error",
        text: error.message || "No se pudo conectar con el servidor.",
        icon: "error",
        confirmButtonColor: "#011C5B",
      });
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-itm-blue via-itm-blue-light to-itm-blue-dark">
        {/* Dot grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Glow orbs */}
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-itm-orange/15 rounded-full blur-3xl" />
        <div className="absolute -bottom-16 -left-16 w-56 h-56 bg-white/5 rounded-full blur-3xl" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="flex flex-col sm:flex-row items-center gap-6 animate-slide-up">
            <div className="p-4 bg-white rounded-2xl shadow-lg">
              <img src={logoItm} alt="Logo ITM" className="h-14 sm:h-16 w-auto" />
            </div>
            <div className="text-center sm:text-left">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                Plataforma de diagnostico empresarial
              </h1>
              <p className="mt-2 text-sm sm:text-base text-white/60 max-w-xl leading-relaxed">
                Esta plataforma te permite diagnosticar el estado actual de tu empresa en diversas dimensiones estrategicas clave para su crecimiento.{" "}
                <span className="text-itm-orange font-semibold">El proceso es sencillo:</span> Registrate, completa la informacion solicitada y obten un informe personalizado con oportunidades de mejora para tu organizacion.
              </p>
            </div>
          </div>

          {/* Feature pills */}
          <div className="flex flex-wrap justify-center sm:justify-start gap-3 mt-8 animate-fade-in">
            {["Diagnostico integral", "Informe con IA", "Descarga PDF"].map((t) => (
              <span key={t} className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-xs font-medium text-white/80 border border-white/10">
                <span className="w-1.5 h-1.5 rounded-full bg-itm-orange" />
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Curved bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 50" fill="none" className="w-full h-auto">
            <path d="M0 50h1440V25C1200 45 240 0 0 25v25z" fill="#FAFBFD" />
          </svg>
        </div>
      </div>

      {/* Form section */}
      <main className="flex-1 relative -mt-2">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          {/* Stepper */}
          <div className="flex items-center justify-center gap-2 mb-8 animate-slide-up">
            {steps.map((s, i) => (
              <div key={s.id} className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => { if (s.id < step) setStep(s.id); }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer
                    ${step === s.id
                      ? "bg-itm-blue text-white shadow-btn scale-105"
                      : step > s.id
                        ? "bg-itm-orange/10 text-itm-orange"
                        : "bg-gray-100 text-gray-400"
                    }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={s.icon} />
                  </svg>
                  <span className="hidden sm:inline">{s.label}</span>
                  <span className="sm:hidden">{s.id}</span>
                </button>
                {i < steps.length - 1 && (
                  <div className={`w-8 h-0.5 rounded-full transition-colors duration-300 ${step > s.id ? "bg-itm-orange" : "bg-gray-200"}`} />
                )}
              </div>
            ))}
          </div>

          {/* Card */}
          <div className="bg-white rounded-2xl shadow-card border border-gray-100 overflow-hidden animate-scale-in">
            {/* Card header */}
            <div className="px-6 sm:px-8 pt-6 pb-4 border-b border-gray-100 bg-gradient-to-r from-itm-gray-light to-white">
              <h2 className="text-lg font-bold text-itm-blue">
                {step === 1 && "Informacion de la empresa"}
                {step === 2 && "Datos del responsable"}
                {step === 3 && "Seguridad y confirmacion"}
              </h2>
              <p className="text-xs text-itm-blue/50 mt-0.5">
                Paso {step} de 3 &mdash; {step === 1 ? "Cuentanos sobre tu organizacion" : step === 2 ? "Quien sera el contacto principal?" : "Protege tu cuenta"}
              </p>
            </div>

            {/* Form body */}
            <form onSubmit={handleSubmit(onSubmit)} className="px-6 sm:px-8 py-6">
              {/* Step 1: Empresa */}
              <div className={`space-y-5 transition-all duration-300 ${step === 1 ? "block animate-fade-in" : "hidden"}`}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <Input
                    label="Nombre de la empresa"
                    id="empresa"
                    placeholder="Ej: Innovatech S.A.S"
                    {...register("empresa", { required: "Campo requerido" })}
                    error={errors.empresa?.message}
                  />
                  <Select
                    label="Sector en que se ubica la empresa"
                    id="sector"
                    placeholder="Seleccione un sector"
                    options={sectores}
                    {...register("sector", { required: "Selecciona un sector" })}
                    error={errors.sector?.message}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <Select
                    label="Tamano de la empresa"
                    id="tamano"
                    placeholder="Selecciona una opcion"
                    options={tamanos}
                    {...register("tamano", { required: "Selecciona un tamano" })}
                    error={errors.tamano?.message}
                  />
                  <Input
                    label="Ubicacion (ciudad, pais)"
                    id="ubicacion"
                    placeholder="Ej: Medellin, Colombia"
                    {...register("ubicacion", { required: "Campo requerido" })}
                    error={errors.ubicacion?.message}
                  />
                </div>
              </div>

              {/* Step 2: Responsable */}
              <div className={`space-y-5 transition-all duration-300 ${step === 2 ? "block animate-fade-in" : "hidden"}`}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <Input
                    label="Nombre completo"
                    id="nombre"
                    placeholder="Ej: Maria Lopez"
                    {...register("nombre", { required: "Campo requerido" })}
                    error={errors.nombre?.message}
                  />
                  <Input
                    label="Cargo en la empresa"
                    id="cargo"
                    placeholder="Ej: Gerente General"
                    {...register("cargo", { required: "Campo requerido" })}
                    error={errors.cargo?.message}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <Input
                    label="Correo electronico"
                    id="email"
                    type="email"
                    placeholder="correo@empresa.com"
                    {...register("email", { required: "Campo requerido" })}
                    error={errors.email?.message}
                  />
                  <Input
                    label="Numero de contacto"
                    id="telefono"
                    type="tel"
                    placeholder="Ej: 300 123 4567"
                    {...register("telefono", { required: "Campo requerido" })}
                    error={errors.telefono?.message}
                  />
                </div>
              </div>

              {/* Step 3: Seguridad */}
              <div className={`space-y-5 transition-all duration-300 ${step === 3 ? "block animate-fade-in" : "hidden"}`}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <Input
                    label="Contrasena"
                    id="password"
                    type="password"
                    placeholder="Min. 6 caracteres"
                    {...register("password", { required: "Campo requerido" })}
                    error={errors.password?.message}
                  />
                  <Input
                    label="Confirmar contrasena"
                    id="confirmPassword"
                    type="password"
                    placeholder="Repite tu contrasena"
                    {...register("confirmPassword", { required: "Campo requerido" })}
                    error={errors.confirmPassword?.message}
                  />
                </div>

                {/* Terms */}
                <div className="flex items-start gap-3 p-4 rounded-xl bg-itm-gray-light/60 border border-gray-200/80">
                  <input
                    type="checkbox"
                    id="terminos"
                    className="mt-0.5 h-4 w-4 rounded border-gray-300 text-itm-blue focus:ring-itm-blue"
                    {...register("terminos")}
                  />
                  <label htmlFor="terminos" className="text-xs text-itm-blue/70 leading-relaxed">
                    Declaro haber leido y aceptado los terminos y condiciones de uso, asi como la politica de tratamiento y proteccion de datos personales del ITM
                  </label>
                </div>
              </div>

              {/* Navigation buttons */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={goBack}
                    className="flex items-center gap-2 text-sm font-medium text-itm-blue/60 hover:text-itm-blue transition-colors cursor-pointer"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Anterior
                  </button>
                ) : (
                  <div />
                )}

                {step < 3 ? (
                  <Button type="button" onClick={goNext}>
                    Siguiente
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Button>
                ) : (
                  <Button type="submit">
                    Registrarse
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </Button>
                )}
              </div>
            </form>

            {/* Card footer */}
            <div className="px-6 sm:px-8 py-4 bg-itm-gray-light/40 border-t border-gray-100 text-center">
              <p className="text-sm text-itm-blue/50">
                Ya tienes una cuenta?{" "}
                <Link to="/login" className="text-itm-orange font-semibold hover:underline">
                  Inicia sesion
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
