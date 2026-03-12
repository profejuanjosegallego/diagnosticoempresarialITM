import { useEffect } from "react";
import Chart from "react-apexcharts";
import { useAuth } from "../hooks/useAuth";
import Alert from "../components/Alert";
import Card from "../components/Card";
import Accordion from "../components/Accordion";

const areasData = [
  {
    nombre: "1. Planeacion Estrategica",
    subcategorias: [
      { nombre: "Proceso de Planeacion Estrategica", puntaje: "63%" },
      { nombre: "Implementacion de la Estrategia", puntaje: "100%" },
    ],
    total: "82%",
    valor: 82,
  },
  {
    nombre: "2. Produccion y Operaciones",
    subcategorias: [
      { nombre: "Planificacion y Proceso de Produccion", puntaje: "100%" },
      { nombre: "Capacidad del Proceso", puntaje: "100%" },
      { nombre: "Mantenimiento Preventivo", puntaje: "100%" },
      { nombre: "Normas de Calidad", puntaje: "100%" },
      { nombre: "Aspectos Ambientales", puntaje: "100%" },
      { nombre: "Mejoras", puntaje: "100%" },
      { nombre: "Indicadores", puntaje: "100%" },
    ],
    total: "100%",
    valor: 100,
  },
  {
    nombre: "3. Aseguramiento de la Calidad",
    subcategorias: [
      { nombre: "Aspectos Generales de la Calidad", puntaje: "40%" },
      { nombre: "Sistema de Calidad", puntaje: "100%" },
    ],
    total: "70%",
    valor: 70,
  },
  {
    nombre: "4. Comercializacion",
    subcategorias: [
      { nombre: "Mercado Nacional: Productos", puntaje: "100%" },
      { nombre: "Mercado Nacional: Servicios", puntaje: "100%" },
      { nombre: "Fuerza de ventas", puntaje: "100%" },
      { nombre: "Planeacion de Exportacion", puntaje: "100%" },
      { nombre: "Produccion para Exportacion", puntaje: "100%" },
      { nombre: "Competencia y Mercado", puntaje: "100%" },
      { nombre: "Distribucion Fisicas", puntaje: "100%" },
      { nombre: "Aspectos de Exportacion", puntaje: "100%" },
      { nombre: "Participacion en Ferias", puntaje: "100%" },
    ],
    total: "100%",
    valor: 100,
  },
  {
    nombre: "5. Contabilidad y Finanzas",
    subcategorias: [
      { nombre: "Monitoreo de Costos", puntaje: "86%" },
      { nombre: "Administracion Financiera", puntaje: "70%" },
      { nombre: "Normas Legales y Tributarias", puntaje: "85%" },
    ],
    total: "87%",
    valor: 87,
  },
  {
    nombre: "6. Capital Humano",
    subcategorias: [
      { nombre: "Capacitacion del Personal", puntaje: "100%" },
      { nombre: "Condiciones Laborales", puntaje: "80%" },
      { nombre: "Salud y Seguridad", puntaje: "100%" },
    ],
    total: "95%",
    valor: 95,
  },
  {
    nombre: "7. Gestion Ambiental",
    subcategorias: [
      { nombre: "Politica Ambiental", puntaje: "100%" },
      { nombre: "Practicas y Manejo Ambiental", puntaje: "100%" },
      { nombre: "Concientizacion del Personal", puntaje: "100%" },
    ],
    total: "100%",
    valor: 100,
  },
  {
    nombre: "8. Sistemas de Informacion",
    subcategorias: [
      { nombre: "Diseno del Sistema", puntaje: "100%" },
      { nombre: "Indicadores Estrategicos", puntaje: "100%" },
      { nombre: "Seguridad Informatica", puntaje: "100%" },
    ],
    total: "100%",
    valor: 100,
  },
  {
    nombre: "9. Investigacion e Innovacion",
    subcategorias: [
      { nombre: "Procesos de I+D+i", puntaje: "100%" },
    ],
    total: "100%",
    valor: 100,
  },
];

const radarLabels = areasData.map((a) => a.nombre.replace(/^\d+\.\s*/, ""));
const radarValues = areasData.map((a) => a.valor);

export default function ResultadosPage() {
  const { requireAuth } = useAuth();

  useEffect(() => {
    requireAuth();
  }, []);

  const radarOptions = {
    chart: {
      type: "radar",
      toolbar: { show: false },
      dropShadow: { enabled: true, blur: 4, left: 1, top: 1, opacity: 0.12 },
      animations: { enabled: true, easing: "easeinout", speed: 900 },
    },
    colors: ["#011C5B"],
    fill: {
      type: "gradient",
      gradient: {
        shade: "dark",
        type: "vertical",
        shadeIntensity: 0.3,
        gradientToColors: ["#F19800"],
        stops: [0, 100],
        opacityFrom: 0.35,
        opacityTo: 0.05,
      },
    },
    stroke: { width: 2.5, colors: ["#011C5B"] },
    markers: {
      size: 5,
      colors: ["#011C5B"],
      strokeColors: "#fff",
      strokeWidth: 2,
      hover: { size: 7 },
    },
    xaxis: { categories: radarLabels },
    yaxis: { show: false, min: 0, max: 100, tickAmount: 5 },
    plotOptions: {
      radar: {
        polygons: {
          strokeColors: "#e2e8f0",
          connectorColors: "#e2e8f0",
          fill: { colors: ["#f8fafc", "#fff"] },
        },
      },
    },
    tooltip: {
      theme: "dark",
      y: { formatter: (val) => val + "%" },
    },
    legend: { show: false },
  };

  const radarSeries = [{ name: "Puntaje por Area (%)", data: radarValues }];

  // Horizontal bar chart for area comparison
  const barOptions = {
    chart: {
      type: "bar",
      toolbar: { show: false },
      animations: { enabled: true, easing: "easeinout", speed: 1000, animateGradually: { enabled: true, delay: 100 } },
    },
    plotOptions: {
      bar: {
        horizontal: true,
        borderRadius: 6,
        borderRadiusApplication: "end",
        barHeight: "60%",
        distributed: true,
        dataLabels: { position: "top" },
      },
    },
    colors: ["#011C5B", "#0A2D7A", "#003863", "#1a4a8a", "#2d5da1", "#F19800", "#C17A00", "#d4a843", "#3b6fb5"],
    fill: {
      type: "gradient",
      gradient: {
        shade: "light",
        type: "horizontal",
        shadeIntensity: 0.25,
        stops: [0, 100],
        opacityFrom: 1,
        opacityTo: 0.8,
      },
    },
    dataLabels: {
      enabled: true,
      formatter: (val) => val + "%",
      offsetX: 30,
      style: { fontSize: "11px", fontWeight: 700, colors: ["#011C5B"] },
    },
    xaxis: { min: 0, max: 100, labels: { style: { colors: "#94a3b8" } } },
    yaxis: { labels: { style: { fontSize: "11px", colors: "#475569" } } },
    grid: { borderColor: "#f1f5f9", strokeDashArray: 4, xaxis: { lines: { show: true } }, yaxis: { lines: { show: false } } },
    tooltip: { theme: "dark", y: { formatter: (val) => val + "%" } },
    legend: { show: false },
  };

  const barSeries = [{
    name: "Puntaje",
    data: areasData.map((a) => ({ x: a.nombre.replace(/^\d+\.\s*/, ""), y: a.valor })),
  }];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Alert className="animate-slide-up">
        <p className="leading-relaxed">
          En esta seccion encontraras una representacion grafica del diagnostico realizado a tu empresa, organizada por areas estrategicas. Estas visualizaciones permiten comprender de manera agil y comparativa los niveles de desarrollo, cumplimiento y oportunidad dentro de cada dimension evaluada.
        </p>
        <p className="mt-3 leading-relaxed">
          Se incluyen dos tipos de graficos: Tabla de resultados por area que resume los puntajes obtenidos en cada subcategoria y presenta el total por area en porcentajes. Grafico de radar que permite visualizar el desempeno general de la empresa en las distintas areas evaluadas.
        </p>
      </Alert>

      {/* Charts side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card hover className="animate-slide-up">
          <h3 className="text-lg font-bold text-itm-orange mb-4 text-center">
            Radar - Diagnostico por Areas
          </h3>
          <div className="block sm:hidden">
            <Chart options={radarOptions} series={radarSeries} type="radar" height={300} />
          </div>
          <div className="hidden sm:block">
            <Chart options={radarOptions} series={radarSeries} type="radar" height={420} />
          </div>
        </Card>

        <Card hover className="animate-slide-up">
          <h3 className="text-lg font-bold text-itm-orange mb-4 text-center">
            Comparativa Horizontal
          </h3>
          <Chart options={barOptions} series={barSeries} type="bar" height={420} />
        </Card>
      </div>

      {/* Detail Accordions */}
      <Card hover className="animate-slide-up">
        <h3 className="text-lg font-bold text-itm-orange mb-4">Detalle por Areas</h3>
        <div className="space-y-3">
          {areasData.map((area) => (
            <Accordion key={area.nombre} title={`${area.nombre} — Total: ${area.total}`}>
              <div className="space-y-2">
                {area.subcategorias.map((sub) => {
                  const pct = parseInt(sub.puntaje);
                  let barColor = "bg-itm-blue";
                  if (pct < 50) barColor = "bg-red-500";
                  else if (pct < 75) barColor = "bg-amber-500";
                  else if (pct < 90) barColor = "bg-emerald-500";

                  return (
                    <div key={sub.nombre} className="flex items-center gap-3 text-sm py-1.5">
                      <span className="text-itm-blue/80 flex-1 min-w-0">{sub.nombre}</span>
                      <div className="w-24 bg-gray-200 rounded-full h-2 overflow-hidden flex-shrink-0">
                        <div
                          className={`h-full rounded-full ${barColor} transition-all duration-700`}
                          style={{ width: sub.puntaje }}
                        />
                      </div>
                      <span className="font-semibold text-itm-blue w-12 text-right flex-shrink-0">{sub.puntaje}</span>
                    </div>
                  );
                })}
              </div>
            </Accordion>
          ))}
        </div>
      </Card>
    </div>
  );
}
