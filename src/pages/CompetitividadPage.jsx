import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import Chart from "react-apexcharts";
import { useAuth } from "../hooks/useAuth";
import { interpretarConIA } from "../services/api";
import { generarReportePDF } from "../utils/pdf";
import Alert from "../components/Alert";
import Card from "../components/Card";
import Button from "../components/Button";
import Loader from "../components/Loader";
import Accordion from "../components/Accordion";

export default function CompetitividadPage() {
  const { requireAuth } = useAuth();
  const navigate = useNavigate();

  const [datos, setDatos] = useState(null);
  const [tipo, setTipo] = useState("");
  const [iaResult, setIaResult] = useState(null);
  const [iaLoading, setIaLoading] = useState(false);
  const [iaError, setIaError] = useState("");
  const [pdfLoading, setPdfLoading] = useState(false);

  useEffect(() => {
    if (!requireAuth()) return;

    const datosFinancieros = JSON.parse(sessionStorage.getItem("valoracionFinanciera"));
    const datosCapitalHumano = JSON.parse(sessionStorage.getItem("valoracionCapitalHumano"));
    const datosInnovacion = JSON.parse(sessionStorage.getItem("valoracionInnovacion"));

    if (datosFinancieros) {
      setDatos(datosFinancieros);
      setTipo("Contabilidad y Finanzas");
    } else if (datosCapitalHumano) {
      setDatos(datosCapitalHumano);
      setTipo("Capital Humano");
    } else if (datosInnovacion) {
      setDatos(datosInnovacion);
      setTipo("Innovacion");
    } else {
      Swal.fire({
        title: "Sin datos",
        text: "No se encontro ninguna valoracion registrada.",
        icon: "warning",
        confirmButtonText: "Volver",
        confirmButtonColor: "#011C5B",
      }).then(() => navigate("/valoracion"));
    }
  }, []);

  useEffect(() => {
    if (datos && tipo) {
      sessionStorage.setItem(
        "diagnosticoIA",
        JSON.stringify({ area: tipo, resultados: datos })
      );
    }
  }, [datos, tipo]);

  if (!datos) return <Loader text="Cargando resultados..." />;

  const etiquetas = Object.keys(datos);
  const valores = Object.values(datos);
  const promedio = valores.reduce((a, b) => a + b, 0) / valores.length;
  const porcentajes = valores.map((v) => Math.round((v / 4) * 100));

  // --- Radar chart ---
  const radarOptions = {
    chart: {
      type: "radar",
      toolbar: { show: false },
      dropShadow: { enabled: true, blur: 8, left: 1, top: 2, opacity: 0.2 },
      animations: { enabled: true, easing: "easeinout", speed: 1000 },
    },
    colors: ["#011C5B"],
    fill: {
      type: "gradient",
      gradient: {
        shade: "dark",
        type: "vertical",
        shadeIntensity: 0.4,
        gradientToColors: ["#0A2D7A"],
        stops: [0, 100],
        opacityFrom: 0.3,
        opacityTo: 0.05,
      },
    },
    stroke: { width: 3, colors: ["#011C5B"], curve: "smooth" },
    markers: {
      size: 5,
      colors: ["#011C5B"],
      strokeColors: "#fff",
      strokeWidth: 2,
      hover: { size: 7 },
    },
    xaxis: {
      categories: etiquetas,
      labels: {
        style: {
          fontSize: "11px",
          colors: "#334155",
          fontWeight: 600,
        },
      },
    },
    yaxis: { show: false, min: 0, max: 5, tickAmount: 5 },
    plotOptions: {
      radar: {
        size: undefined,
        polygons: {
          strokeColors: "#e2e8f0",
          connectorColors: "#cbd5e1",
          fill: { colors: ["#f8fafc", "#ffffff"] },
        },
      },
    },
    tooltip: {
      theme: "dark",
      y: { formatter: (val) => val.toFixed(2) + " / 4.00" },
    },
    legend: { show: false },
  };

  // --- Bar chart (gradient 3D-style bars) ---
  const barOptions = {
    chart: {
      type: "bar",
      toolbar: { show: false },
      animations: {
        enabled: true,
        easing: "easeinout",
        speed: 1000,
        animateGradually: { enabled: true, delay: 150 },
        dynamicAnimation: { enabled: true, speed: 350 },
      },
    },
    plotOptions: {
      bar: {
        borderRadius: 8,
        borderRadiusApplication: "end",
        columnWidth: "55%",
        distributed: true,
        dataLabels: { position: "top" },
      },
    },
    colors: etiquetas.map((_, i) => {
      const palette = ["#011C5B", "#0A2D7A", "#003863", "#1a4a8a", "#2d5da1"];
      return palette[i % palette.length];
    }),
    fill: {
      type: "gradient",
      gradient: {
        shade: "light",
        type: "vertical",
        shadeIntensity: 0.25,
        gradientToColors: etiquetas.map(() => "#F19800"),
        stops: [0, 100],
        opacityFrom: 1,
        opacityTo: 0.85,
      },
    },
    dataLabels: {
      enabled: true,
      formatter: (val) => val.toFixed(1),
      offsetY: -22,
      style: { fontSize: "12px", fontWeight: 700, colors: ["#011C5B"] },
    },
    xaxis: {
      categories: etiquetas,
      labels: { style: { fontSize: "11px", colors: "#64748b" }, rotate: -35, rotateAlways: true },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: { min: 0, max: 5, tickAmount: 5, labels: { formatter: (val) => val.toFixed(1), style: { colors: "#94a3b8" } } },
    grid: { borderColor: "#f1f5f9", strokeDashArray: 4 },
    tooltip: {
      theme: "dark",
      y: { formatter: (val) => val.toFixed(2) + " / 4.00" },
    },
    legend: { show: false },
  };

  const barSeries = [{ name: "Puntaje", data: valores }];

  // --- Radial bar (gauge for average score) ---
  const gaugeOptions = {
    chart: { type: "radialBar", animations: { enabled: true, speed: 1200 } },
    plotOptions: {
      radialBar: {
        startAngle: -135,
        endAngle: 135,
        hollow: { size: "65%", background: "transparent" },
        track: { background: "#e2e8f0", strokeWidth: "100%", dropShadow: { enabled: true, top: 2, left: 0, blur: 4, opacity: 0.08 } },
        dataLabels: {
          name: { fontSize: "13px", color: "#64748b", offsetY: 60 },
          value: {
            offsetY: -5,
            fontSize: "32px",
            fontWeight: 700,
            color: "#011C5B",
            formatter: () => promedio.toFixed(2),
          },
        },
      },
    },
    fill: {
      type: "gradient",
      gradient: {
        shade: "dark",
        type: "horizontal",
        shadeIntensity: 0.5,
        gradientToColors: ["#F19800"],
        stops: [0, 100],
      },
    },
    stroke: { lineCap: "round" },
    colors: ["#011C5B"],
    labels: ["Promedio general"],
  };

  const gaugeSeries = [Math.round((promedio / 4) * 100)];

  // --- Polar area (subcategory comparison) ---
  const polarOptions = {
    chart: {
      type: "polarArea",
      animations: { enabled: true, speed: 800, dynamicAnimation: { enabled: true } },
    },
    labels: etiquetas,
    colors: ["#011C5B", "#0A2D7A", "#003863", "#F19800", "#C17A00", "#1a4a8a"],
    fill: {
      type: "gradient",
      gradient: { shade: "dark", shadeIntensity: 0.4, stops: [0, 90] },
    },
    stroke: { width: 2, colors: ["#fff"] },
    plotOptions: {
      polarArea: {
        rings: { strokeWidth: 1, strokeColor: "#e2e8f0" },
        spokes: { strokeWidth: 1, connectorColors: "#e2e8f0" },
      },
    },
    yaxis: { show: false },
    tooltip: {
      theme: "dark",
      y: { formatter: (val) => val.toFixed(2) + " / 4.00" },
    },
    legend: { position: "bottom", fontSize: "12px" },
  };

  const polarSeries = valores;

  async function handleIA() {
    setIaLoading(true);
    setIaError("");
    try {
      const result = await interpretarConIA(datos);
      setIaResult(result);
    } catch (err) {
      setIaError(err.message);
    } finally {
      setIaLoading(false);
    }
  }

  async function handlePDF() {
    setPdfLoading(true);
    try {
      await generarReportePDF(datos, tipo);
    } catch (err) {
      Swal.fire({
        title: "Advertencia",
        text: "El reporte se genero, pero hubo un problema con el logo.",
        icon: "info",
        confirmButtonColor: "#011C5B",
      });
    } finally {
      setPdfLoading(false);
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Intro */}
      <Alert className="animate-slide-up">
        <p className="leading-relaxed">
          Esta seccion presenta una visualizacion integral del nivel de competitividad de la empresa, a partir de la
          valoracion realizada en areas clave como planeacion estrategica, produccion, calidad, finanzas, talento
          humano, gestion ambiental, entre otras.
        </p>
        <p className="mt-3 leading-relaxed">
          A traves de una tabla resumen y graficas comparativas, se muestra el puntaje obtenido en cada
          area y su nivel de cumplimiento, facilitando la identificacion de fortalezas y
          oportunidades de mejora.
        </p>
      </Alert>

      {/* Score Gauge + Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card hover className="animate-slide-up flex flex-col items-center justify-center">
          <h4 className="text-lg font-bold text-itm-orange mb-2 text-center">Puntaje Global</h4>
          <Chart options={gaugeOptions} series={gaugeSeries} type="radialBar" height={280} />
          <p className="text-xs text-itm-blue/50 mt-1">Escala: 0 - 4</p>
        </Card>

        <Card hover className="animate-slide-up lg:col-span-2">
          <h3 className="text-xl font-bold text-itm-orange mb-4">Resultados del analisis</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-itm-blue/10">
                  <th className="text-left py-3 px-4 font-semibold text-itm-blue">Subcategoria</th>
                  <th className="text-left py-3 px-4 font-semibold text-itm-blue">Resultado</th>
                  <th className="text-left py-3 px-4 font-semibold text-itm-blue">Nivel</th>
                  <th className="text-left py-3 px-4 font-semibold text-itm-blue w-32">Barra</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(datos).map(([subcategoria, valor], i) => {
                  let nivel = "";
                  let color = "";
                  let barColor = "";
                  if (valor < 2) { nivel = "Bajo"; color = "text-red-600 bg-red-50"; barColor = "bg-red-500"; }
                  else if (valor < 3) { nivel = "Medio"; color = "text-amber-600 bg-amber-50"; barColor = "bg-amber-500"; }
                  else if (valor < 4) { nivel = "Alto"; color = "text-emerald-600 bg-emerald-50"; barColor = "bg-emerald-500"; }
                  else { nivel = "Excelente"; color = "text-itm-blue bg-blue-50"; barColor = "bg-itm-blue"; }

                  return (
                    <tr
                      key={subcategoria}
                      className="border-b border-gray-100 hover:bg-itm-gray-light/50 transition-colors"
                    >
                      <td className="py-3 px-4 text-itm-blue">{subcategoria}</td>
                      <td className="py-3 px-4 font-semibold text-itm-blue">{valor.toFixed(2)}</td>
                      <td className="py-3 px-4">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${color}`}>
                          {nivel}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${barColor} transition-all duration-700 ease-out`}
                            style={{ width: `${(valor / 4) * 100}%` }}
                          />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card hover className="animate-slide-up">
          <h4 className="text-lg font-bold text-itm-orange mb-4">Radar de Competitividad</h4>
          <div className="block sm:hidden">
            <Chart options={radarOptions} series={[{ name: tipo, data: valores }]} type="radar" height={320} />
          </div>
          <div className="hidden sm:block">
            <Chart options={radarOptions} series={[{ name: tipo, data: valores }]} type="radar" height={480} />
          </div>
        </Card>
        <Card hover className="animate-slide-up">
          <h4 className="text-lg font-bold text-itm-orange mb-4">Comparativa por Subcategoria</h4>
          <Chart options={barOptions} series={barSeries} type="bar" height={380} />
        </Card>
      </div>

      {/* Polar Area */}
      <Card hover className="animate-slide-up">
        <h4 className="text-lg font-bold text-itm-orange mb-4 text-center">Distribucion de Resultados</h4>
        <div className="max-w-lg mx-auto">
          <Chart options={polarOptions} series={polarSeries} type="polarArea" height={380} />
        </div>
      </Card>

      {/* IA Section */}
      <Card className="animate-slide-up">
        <h3 className="text-xl font-bold text-itm-orange mb-2">Lo que dice la IA</h3>
        <p className="text-sm text-itm-blue/60 mb-4">
          La IA tomara los resultados que acabas de diligenciar, los comparara entre las distintas areas y generara una lectura ejecutiva en lenguaje sencillo: que estas haciendo bien, que esta quedando corto y por donde conviene empezar a mejorar.
        </p>

        <Button onClick={handleIA} disabled={iaLoading} className="mb-4">
          {iaLoading ? "Consultando IA..." : "Interpretar con IA"}
        </Button>

        {iaLoading && <Loader text="Consultando IA..." />}
        {iaError && <Alert variant="error" className="mb-4">{iaError}</Alert>}

        {iaResult && (
          <div className="space-y-4 animate-scale-in">
            {typeof iaResult.notaGlobal === "number" && (
              <div className="flex items-center gap-3 p-4 bg-itm-gray-light rounded-card">
                <span className="text-2xl font-bold text-itm-blue">{iaResult.notaGlobal.toFixed(1)}</span>
                <span className="text-sm text-itm-blue/60">/ 5.0 Calificacion general</span>
              </div>
            )}

            <Accordion title="Resumen ejecutivo" defaultOpen>
              <p className="text-sm text-itm-blue/80 leading-relaxed">{iaResult.resumen}</p>
              {iaResult.mensajeCierre && (
                <p className="text-sm text-itm-blue/80 leading-relaxed mt-3 font-medium">{iaResult.mensajeCierre}</p>
              )}
            </Accordion>

            <Accordion title="Oportunidades clave" defaultOpen>
              <ul className="space-y-2">
                {(iaResult.oportunidades || []).map((o, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-itm-blue/80">
                    <span className="text-emerald-500 mt-0.5">&#10003;</span>
                    {o}
                  </li>
                ))}
              </ul>
            </Accordion>
          </div>
        )}
      </Card>

      {/* PDF Download */}
      <div className="text-center py-6">
        <Button onClick={handlePDF} disabled={pdfLoading} className="px-12">
          {pdfLoading ? "Generando PDF..." : "Descargar reporte en PDF"}
          {!pdfLoading && (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          )}
        </Button>
      </div>
    </div>
  );
}
