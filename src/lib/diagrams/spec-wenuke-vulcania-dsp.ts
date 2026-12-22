import { edge, node } from "./builders"
import type { DiagramLocale, DiagramSpec } from "./types"

export const wenukeDiagram = (locale: DiagramLocale): DiagramSpec => {
  const es = locale === "es"
  return {
    id: "wenuke",
    locale,
    width: 704,
    height: 324,
    title: es
      ? "Arquitectura conversacional y scheduler de Wenuke"
      : "Wenuke conversational and scheduler architecture",
    description: es
      ? "Webhook directo de WhatsApp Cloud API y loop asyncio cada 6 horas en FastAPI consultando Open-Meteo, ODEPA y Turso, con Groq Llama 3.1 y fallback a reglas expertas offline."
      : "Direct WhatsApp Cloud API webhook and 6-hour asyncio loop in FastAPI querying Open-Meteo, ODEPA and Turso, using Groq Llama 3.1 with offline expert-rule fallback.",
    caption: es
      ? "Envío directo por Meta Graph v21.0 sin intermediarios y loop asyncio cada 6 h; si falta la API key de Groq, las reglas agronómicas responden sin degradar la demo."
      : "Direct delivery over Meta Graph v21.0 without intermediaries and a 6h asyncio loop; if the Groq key is unavailable, agronomic rules answer offline.",
    nodes: [
      node("wa", 16, 24, 152, 76, "input", "CHANNEL", "WhatsApp Cloud", "Meta Graph v21.0"),
      node("api", 236, 24, 168, 76, "focal", "API", "FastAPI 0.115", "14 rutas · asyncio 6h"),
      node("groq", 476, 24, 212, 76, "focal", "LLM", "Groq Llama 3.1 70B", es ? "es-CL · $0.59/M" : "es-CL · $0.59/M"),
      node(
        "data",
        16,
        180,
        152,
        76,
        "external",
        "EXTERNAL",
        "Open-Meteo + ODEPA",
        es ? "clima 7d · precios" : "7d forecast · prices",
      ),
      node(
        "turso",
        236,
        180,
        168,
        76,
        "store",
        "DB",
        "Turso / aiosqlite",
        es ? "parcelas · 19 reglas" : "plots · 19 rules",
      ),
      node(
        "rules",
        476,
        180,
        212,
        76,
        "external",
        "FALLBACK",
        es ? "Reglas Expertas" : "Expert Rules",
        es ? "offline · sin API key" : "offline · no API key",
      ),
    ],
    edges: [
      edge(
        [
          [168, 62],
          [236, 62],
        ],
        "focal",
        ["MSG / 6H", 202, 52],
      ),
      edge(
        [
          [404, 62],
          [476, 62],
        ],
        "focal",
        [es ? "CONTEXTO" : "CONTEXT", 440, 52],
      ),
      edge(
        [
          [276, 100],
          [276, 140],
          [92, 140],
          [92, 180],
        ],
        "default",
        ["FORECAST", 184, 130],
      ),
      edge(
        [
          [328, 100],
          [328, 180],
        ],
        "default",
        ["LIBSQL", 338, 144, "start"],
      ),
      edge(
        [
          [582, 100],
          [582, 180],
        ],
        "dashed",
        ["OFFLINE", 592, 144, "start"],
      ),
    ],
    legend: [
      { kind: "focal", label: es ? "Núcleo conversacional" : "Conversational core" },
      { kind: "default", label: es ? "Datos y persistencia" : "Data & persistence" },
      { kind: "dashed", label: es ? "Respaldo sin conexión" : "Offline fallback" },
    ],
  }
}

export const vulcaniaDiagram = (locale: DiagramLocale): DiagramSpec => {
  const es = locale === "es"
  return {
    id: "vulcania",
    locale,
    width: 704,
    height: 356,
    title: es ? "Arquitectura dual Demo y Completo de Vulcania" : "Vulcania dual Demo and Complete architecture",
    description: es
      ? "Next.js 15 evalúa app-config.ts para cargar demo local sin backend o conectar Supabase Auth, RLS y Realtime hacia el mapa Leaflet y el modal de emergencia con Web Audio API."
      : "Next.js 15 evaluates app-config.ts to load local demo data without a backend or connect Supabase Auth, RLS and Realtime to the Leaflet map and Web Audio emergency modal.",
    caption: es
      ? "Un solo arranque selecciona automáticamente datos locales (pnpm dev sin configuración) o el stack completo de Supabase con Row Level Security y alertas en tiempo real."
      : "A single bootstrap selects local mock data (zero-config pnpm dev) or the full Supabase stack with Row Level Security and real-time alerts.",
    nodes: [
      node("app", 16, 24, 156, 76, "input", "PWA", "Next.js 15 App", "React 19 · offline"),
      node("cfg", 244, 24, 164, 76, "focal", "SWITCH", "app-config.ts", es ? "detecta env vars" : "checks env vars"),
      node("supa", 484, 24, 204, 76, "focal", "BACKEND", "Supabase Cloud", "Postgres · Auth · RLS"),
      node("ui", 16, 180, 156, 76, "service", "FIELD UI", "Leaflet + Audio", "880/440 Hz · push"),
      node("demo", 244, 180, 164, 76, "external", "DEMO", "demo-data.ts", "local · 0 backend"),
      node(
        "rt",
        484,
        180,
        204,
        76,
        "store",
        "REALTIME",
        "Realtime + Chat",
        es ? "broadcast · alertas" : "broadcast · alerts",
      ),
    ],
    edges: [
      edge(
        [
          [172, 62],
          [244, 62],
        ],
        "focal",
        ["BOOT", 208, 52],
      ),
      edge(
        [
          [408, 62],
          [484, 62],
        ],
        "focal",
        [es ? "CON ENV" : "WITH ENV", 446, 52],
      ),
      edge(
        [
          [326, 100],
          [326, 180],
        ],
        "dashed",
        [es ? "SIN ENV" : "NO ENV", 336, 144, "start"],
      ),
      edge(
        [
          [586, 100],
          [586, 180],
        ],
        "default",
        ["RLS OK", 596, 144, "start"],
      ),
      edge(
        [
          [244, 218],
          [172, 218],
        ],
        "dashed",
        ["MOCK", 208, 208],
      ),
      edge(
        [
          [586, 256],
          [586, 296],
          [94, 296],
          [94, 256],
        ],
        "focal",
        [es ? "ALERTAS VIVO" : "LIVE ALERTS", 340, 286],
      ),
    ],
    legend: [
      { kind: "focal", label: es ? "Ruta completa / alertas" : "Full path / alerts" },
      { kind: "default", label: es ? "Sincronización interna" : "Internal sync" },
      { kind: "dashed", label: es ? "Modo demo local" : "Local demo mode" },
    ],
  }
}

export const webaudioDspDiagram = (locale: DiagramLocale): DiagramSpec => {
  const es = locale === "es"
  return {
    id: "webaudio-dsp",
    locale,
    width: 704,
    height: 272,
    title: es ? "Pipeline DSP en el navegador con Web Audio API" : "In-browser Web Audio API DSP pipeline",
    description: es
      ? "Cadena de cuatro etapas a 48 kHz en el navegador: micrófono hacia High-Pass 100 Hz, Low-Pass 8 kHz, Compressor y Noise Gate antes de altavoces y análisis FFT."
      : "Four-stage 48 kHz browser chain: microphone through 100 Hz High-Pass, 8 kHz Low-Pass, Compressor, and Noise Gate into speakers and FFT telemetry.",
    caption: es
      ? "Todo el procesamiento corre en el audio thread nativo a 48 kHz sin enviar un solo byte al backend; AnalyserNode alimenta el dashboard FFT en paralelo."
      : "All processing runs on the native 48 kHz audio thread without sending a byte to the backend; AnalyserNode feeds the FFT dashboard in parallel.",
    zones: [
      {
        x: 16,
        y: 16,
        w: 672,
        h: 204,
        label: es ? "NAVEGADOR · 48 KHZ · 0 BYTES AL SERVIDOR" : "BROWSER · 48 KHZ · 0 BYTES TO SERVER",
      },
    ],
    nodes: [
      node("mic", 28, 44, 120, 64, "input", "INPUT", es ? "Micrófono" : "Microphone", "48 kHz · interactive"),
      node("hpf", 196, 44, 128, 64, "service", "BIQUAD", "High-Pass", es ? "corte 100 Hz" : "100 Hz cutoff"),
      node("lpf", 372, 44, 128, 64, "service", "BIQUAD", "Low-Pass", es ? "corte 8 kHz" : "8 kHz cutoff"),
      node("comp", 548, 44, 128, 64, "service", "DYNAMICS", "Compressor", es ? "nivela picos" : "levels peaks"),
      node("gate", 548, 144, 128, 64, "focal", "GATE", "Noise Gate", es ? "silencia fondo" : "mutes floor"),
      node(
        "out",
        344,
        144,
        144,
        64,
        "service",
        "OUTPUT",
        es ? "Altavoces" : "Speakers",
        es ? "audio limpio" : "clean signal",
      ),
      node("fft", 104, 144, 180, 64, "external", "TELEMETRY", "Analyser + Chart.js", "FFT · dB · rAF"),
    ],
    edges: [
      edge(
        [
          [148, 76],
          [196, 76],
        ],
        "default",
        ["PCM", 172, 66],
      ),
      edge(
        [
          [324, 76],
          [372, 76],
        ],
        "default",
        [">100HZ", 348, 66],
      ),
      edge(
        [
          [500, 76],
          [548, 76],
        ],
        "default",
        ["<8KHZ", 524, 66],
      ),
      edge(
        [
          [612, 108],
          [612, 144],
        ],
        "focal",
      ),
      edge(
        [
          [548, 176],
          [488, 176],
        ],
        "focal",
        ["CLEAN", 518, 166],
      ),
      edge(
        [
          [344, 176],
          [284, 176],
        ],
        "dashed",
        ["FFT TAP", 314, 166],
      ),
    ],
    legend: [
      { kind: "focal", label: es ? "Etapa crítica de silencio" : "Critical silence stage" },
      { kind: "default", label: es ? "Cadena de audio" : "Audio chain" },
      { kind: "dashed", label: es ? "Lectura pasiva FFT" : "Passive FFT tap" },
    ],
  }
}
