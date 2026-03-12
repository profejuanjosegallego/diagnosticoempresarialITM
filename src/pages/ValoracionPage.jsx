import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { useAuth } from "../hooks/useAuth";
import { preguntasFinancieras } from "../data/preguntasFinancieras";
import { preguntasCapitalHumano } from "../data/preguntasCapitalHumano";
import { preguntasInnovacion } from "../data/preguntasInnovacion";
import Alert from "../components/Alert";
import Card from "../components/Card";
import Tabs from "../components/Tabs";
import Button from "../components/Button";
import Tooltip from "../components/Tooltip";

const opciones = [
  { value: "", label: "Seleccione una opcion", disabled: true },
  { value: "1", label: "1 - No aplica" },
  { value: "2", label: "2 - Bajo cumplimiento" },
  { value: "3", label: "3 - Cumplimiento parcial" },
  { value: "4", label: "4 - Cumplimiento alto" },
];

function QuestionForm({ preguntas, storageKey, subcategorias, sessionKey, areaLabel, otherSessionKeys }) {
  const navigate = useNavigate();
  const [respuestas, setRespuestas] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKey)) || {};
    } catch {
      return {};
    }
  });
  const handleChange = useCallback((id, value) => {
    setRespuestas((prev) => {
      const next = { ...prev, [`item_${id}`]: value };
      localStorage.setItem(storageKey, JSON.stringify(next));
      return next;
    });
  }, [storageKey]);

  function handleSubmit(e) {
    e.preventDefault();
    const resultadosPorSubcategoria = {};
    const incompletas = [];

    subcategorias.forEach((sub) => (resultadosPorSubcategoria[sub] = 0));

    preguntas.forEach((pregunta) => {
      const valorStr = respuestas[`item_${pregunta.id}`];
      if (!valorStr) {
        incompletas.push(pregunta.id);
      } else {
        const valor = parseInt(valorStr, 10);
        const porcentajeDecimal = parseFloat(pregunta.porcentaje.replace("%", "")) / 100;
        const resultado = valor * porcentajeDecimal;
        resultadosPorSubcategoria[pregunta.subcategoria] += resultado;
      }
    });

    if (incompletas.length > 0) {
      return Swal.fire({
        title: "Faltan respuestas",
        text: "Por favor responde todas las preguntas antes de enviar.",
        icon: "warning",
        confirmButtonColor: "#011C5B",
      });
    }

    otherSessionKeys.forEach((key) => sessionStorage.removeItem(key));
    sessionStorage.setItem(sessionKey, JSON.stringify(resultadosPorSubcategoria));
    sessionStorage.setItem("areaSeleccionada", areaLabel);

    Swal.fire({
      title: "Buen trabajo",
      text: "Formulario enviado exitosamente",
      icon: "success",
      confirmButtonColor: "#011C5B",
    });

    setTimeout(() => navigate("/competitividad"), 1200);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {preguntas.map((pregunta, index) => (
        <div key={pregunta.id} className="animate-fade-in" style={{ animationDelay: `${index * 30}ms` }}>
          <div className="flex items-center gap-2 mb-1.5">
            <label
              htmlFor={`item_${pregunta.id}`}
              className="block text-sm font-medium text-itm-blue"
            >
              {index + 1}. {pregunta.texto}
            </label>
            <Tooltip text={pregunta.ayuda}>
              <button
                type="button"
                tabIndex={-1}
                className="flex-shrink-0 w-5 h-5 rounded-full bg-itm-blue/10 text-itm-blue text-xs font-bold
                  flex items-center justify-center hover:bg-itm-blue hover:text-white
                  transition-all duration-200 cursor-help"
                aria-label="Ayuda"
              >
                ?
              </button>
            </Tooltip>
          </div>
          <select
            id={`item_${pregunta.id}`}
            value={respuestas[`item_${pregunta.id}`] || ""}
            onChange={(e) => handleChange(pregunta.id, e.target.value)}
            className="w-full rounded-input border border-gray-300 px-3 py-2.5 text-sm text-itm-blue bg-white
              transition-all duration-200 focus:border-itm-blue focus:ring-2 focus:ring-itm-blue/20 focus:outline-none"
          >
            {opciones.map((opt) => (
              <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      ))}
      <Button type="submit" className="w-full mt-6">
        Enviar valoracion
      </Button>
    </form>
  );
}

export default function ValoracionPage() {
  const { requireAuth, nombre } = useAuth();

  useEffect(() => {
    requireAuth();
  }, []);

  const subcatFinancieras = [
    "Monitoreo de Costos y Contabilidad",
    "Administracion Financiera",
    "Normas Legales y Tributarias",
  ];

  const subcatCapitalHumano = [
    "Aspectos Generales",
    "Capacitacion y Promocion del Personal",
    "Cultura Organizacional",
    "Salud y Seguridad en el Trabajo",
  ];

  const subcatInnovacion = [
    "Estrategia, Liderazgo e Indicadores",
    "Experiencias, Habitos, Costumbres y Creencias",
    "Estructura y Diseño Organizacional",
    "Procesos, Gestion y Actividades",
    "Recursos e Infraestructura",
    "Capacidades de Absorcion",
  ];

  const tabs = [
    {
      label: "Contabilidad y Finanzas",
      content: (
        <div>
          <h4 className="text-lg font-bold text-itm-orange mb-2">Contabilidad y Finanzas</h4>
          <p className="text-sm text-itm-blue/60 mb-6">
            Evaluacion de costos, administracion financiera y cumplimiento tributario.
          </p>
          <QuestionForm
            preguntas={preguntasFinancieras}
            storageKey="respuestasFinancieras"
            subcategorias={subcatFinancieras}
            sessionKey="valoracionFinanciera"
            areaLabel="Contabilidad y Finanzas"
            otherSessionKeys={["valoracionCapitalHumano", "valoracionInnovacion"]}
          />
        </div>
      ),
    },
    {
      label: "Capital Humano",
      content: (
        <div>
          <h4 className="text-lg font-bold text-itm-orange mb-2">Capital Humano</h4>
          <p className="text-sm text-itm-blue/60 mb-6">
            Evaluacion de talento humano, clima laboral y procesos de gestion del conocimiento.
          </p>
          <QuestionForm
            preguntas={preguntasCapitalHumano}
            storageKey="respuestasCapitalHumano"
            subcategorias={subcatCapitalHumano}
            sessionKey="valoracionCapitalHumano"
            areaLabel="Capital Humano"
            otherSessionKeys={["valoracionFinanciera", "valoracionInnovacion"]}
          />
        </div>
      ),
    },
    {
      label: "Innovacion",
      content: (
        <div>
          <h4 className="text-lg font-bold text-itm-orange mb-2">Innovacion</h4>
          <p className="text-sm text-itm-blue/60 mb-6">
            Evaluacion de estrategia, cultura, estructura, procesos, recursos y capacidades de innovacion empresarial.
          </p>
          <QuestionForm
            preguntas={preguntasInnovacion}
            storageKey="respuestasInnovacion"
            subcategorias={subcatInnovacion}
            sessionKey="valoracionInnovacion"
            areaLabel="Innovacion"
            otherSessionKeys={["valoracionFinanciera", "valoracionCapitalHumano"]}
          />
        </div>
      ),
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Alert className="mb-8 animate-slide-up">
        <p className="leading-relaxed">
          Esta seccion del diagnostico busca evaluar diferentes aspectos estrategicos, operativos y financieros de
          su empresa mediante una serie de afirmaciones. Para cada afirmacion, seleccione el nivel que mejor
          representa la situacion actual de su organizacion, usando una escala del 1 al 4:
        </p>
        <div className="mt-4 space-y-1 text-xs">
          <p><strong>1 - No aplica:</strong> La afirmacion no es relevante para su empresa.</p>
          <p><strong>2 - Bajo cumplimiento:</strong> La empresa apenas ha iniciado o tiene grandes falencias en este aspecto.</p>
          <p><strong>3 - Cumplimiento parcial:</strong> Existen avances importantes, pero aun no se consolida completamente.</p>
          <p><strong>4 - Cumplimiento alto:</strong> La afirmacion se cumple en su totalidad y es parte activa de la gestion empresarial.</p>
        </div>
      </Alert>

      <h3 className="text-xl font-bold text-itm-orange mb-4">Selecciona entre las siguientes 3 areas:</h3>

      <Card>
        <Tabs tabs={tabs} />
      </Card>
    </div>
  );
}
