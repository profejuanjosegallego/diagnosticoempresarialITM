const API_BASE = "https://apidiagnostico.vercel.app";
//const API_BASE = "http://localhost:3000";

export async function registrarEmpresa(datos) {
  const respuesta = await fetch(`${API_BASE}/empresas`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datos),
  });
  const resultado = await respuesta.json();
  if (!respuesta.ok) {
    throw new Error(resultado.mensaje || "Hubo un problema al registrar los datos.");
  }
  return resultado;
}

export async function obtenerEmpresas() {
  const respuesta = await fetch(`${API_BASE}/empresas`);
  const data = await respuesta.json();
  return data.empresas || [];
}

const GEMINI_API_KEY = "AIzaSyCfrUZ4e49gzReVGz4ODCLoxS4o-mTidUo";

export async function interpretarConIA(resultados) {
  const prompt = `
Eres un consultor empresarial especializado en diagnostico organizacional para pymes.
Recibiras los resultados de un diagnostico de areas clave en una escala de 0 a 100.
Con base en estos datos, realiza lo siguiente:

1. Calcula una nota global de 1.0 a 5.0 (puede tener decimales) donde:
   - 1.0 = situacion con muchas oportunidades de mejora.
   - 3.0 = situacion intermedia, con fortalezas y aspectos por ajustar.
   - 5.0 = situacion muy solida y consistente.
   La nota debe calcularse de forma coherente con los resultados recibidos (no uses un valor fijo).

2. Escribe un resumen breve, claro y constructivo (maximo 6 lineas) que:
   - Comience explicitamente con una oracion similar a:
     "Con base en las respuestas suministradas en el diagnostico, una herramienta de analisis basada en IA de Google ha elaborado la siguiente interpretacion de los resultados."
   - Felicite a la empresa por realizar el diagnostico.
   - Destaque de manera equilibrada los avances y el potencial de mejora.
   - Evite palabras rudas, alarmantes o catastrofistas (por ejemplo: "crisis", "grave", "fracaso", "deficiente").
   - Use un tono respetuoso, cercano y profesional.

3. Identifica entre 3 y 5 oportunidades clave de mejora, escritas en tono positivo y orientadas a la accion, usando verbos como "fortalecer", "consolidar", "optimizar", "ajustar", "profundizar" o "estructurar".

4. Incluye un mensaje de cierre motivador para la empresa, resaltando que:
   - El diagnostico es un punto de partida para seguir mejorando.
   - Los resultados sirven como guia para tomar decisiones y planear acciones futuras.
   - Se reconoce el esfuerzo de la organizacion por medir y gestionar su desempeno.

Devuelve UNICAMENTE un objeto JSON valido, sin texto adicional, sin comentarios, sin encabezados, sin backticks y sin bloques de codigo, con esta estructura exacta (el valor de notaGlobal debe ser el que tu calcules a partir de los datos):

{
  "notaGlobal": 4.2,
  "resumen": "Texto breve...",
  "oportunidades": ["Oportunidad 1", "Oportunidad 2", "Oportunidad 3"],
  "mensajeCierre": "Mensaje motivador final..."
}

Resultados del diagnostico (0-100):
${Object.entries(resultados)
  .map(([a, v]) => `- ${a}: ${v}%`)
  .join("\n")}
`.trim();

  const resp = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    }
  );

  if (!resp.ok) {
    if (resp.status === 429) {
      throw new Error("Se alcanzo el limite de consultas de IA por ahora. Intenta mas tarde.");
    }
    throw new Error(`Error consultando IA (${resp.status})`);
  }

  const data = await resp.json();
  const txtCrudo = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
  const match = txtCrudo.match(/\{[\s\S]*\}/);
  const txtLimpio = match ? match[0] : txtCrudo;

  try {
    return JSON.parse(txtLimpio);
  } catch {
    return {
      notaGlobal: null,
      resumen: txtCrudo,
      oportunidades: [],
      mensajeCierre: "",
    };
  }
}
