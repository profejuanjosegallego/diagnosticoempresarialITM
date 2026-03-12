# Plataforma de Diagnostico Empresarial ITM - Frontend React

Migracion de la UI original (HTML+Bootstrap+vanilla JS) a React con Vite y Tailwind CSS.

## Como ejecutar

```bash
cd frontend
npm install
npm run dev
```

La app se abrira en `http://localhost:5173`.

Para build de produccion:

```bash
npm run build
npm run preview
```

## Variables de entorno

No se requieren variables de entorno. La API base esta configurada directamente en `src/services/api.js`:

- **API Express (Vercel):** `https://apidiagnostico.vercel.app`
- **Gemini AI:** `https://generativelanguage.googleapis.com` (clave embebida tal como estaba en el proyecto original)

## Arquitectura

```
src/
  assets/       - Logos institucionales (logoitm.png, logo-alcaldia.svg, logos-icontec.svg)
  components/   - Componentes reutilizables (Button, Input, Select, Card, Tabs, Alert, Loader, Accordion)
  data/         - Datos de preguntas (preguntasFinancieras, preguntasCapitalHumano)
  hooks/        - Custom hooks (useAuth)
  layouts/      - Layouts (AppLayout, AuthLayout, Navbar, Footer)
  pages/        - Paginas (Register, Login, Valoracion, Competitividad, Resultados)
  routes/       - React Router config
  services/     - Llamadas a API (mismos endpoints originales)
  styles/       - Tokens de diseno y estilos globales (Tailwind)
  utils/        - Utilidades (generacion de PDF con jsPDF)
```

## Decision de stack

- **Vite** (no Next.js): El proyecto original es un front estatico puro (no SSR), sin routing del servidor. Vite es mas ligero y directo para este caso.
- **React Router**: SPA routing que replica la navegacion entre HTML del original.
- **Tailwind CSS**: Tokens de diseno extraidos de la paleta ITM original, componentes consistentes.
- **react-hook-form**: Formularios de registro y login con validaciones.
- **Chart.js + react-chartjs-2**: Graficos de radar y barras (misma libreria que el original).
- **jsPDF**: Generacion de PDF client-side (mismo comportamiento).
- **SweetAlert2**: Mismas alertas y UX del proyecto original.

## Consumo de API (sin cambios)

| Endpoint | Metodo | Uso |
|---|---|---|
| `/empresas` | GET | Login (buscar credenciales) |
| `/empresas` | POST | Registro de empresa |
| Gemini API | POST | Interpretacion IA de resultados |

## Integracion Google Cloud

La integracion con Gemini (Google AI) se mantiene exactamente como en el original: llamada directa desde el frontend con la misma API key. No se modifico ningun endpoint ni configuracion.
