import { edge, node } from "./builders"
import type { DiagramLocale, DiagramSpec } from "./types"

export const breachProtocolDiagram = (locale: DiagramLocale): DiagramSpec => {
  const es = locale === "es"
  return {
    id: "breach-protocol",
    locale,
    width: 704,
    height: 360,
    title: es
      ? "Simulación determinista 60 Hz en Rust/WASM y ranking por replay"
      : "60 Hz deterministic Rust/WASM simulation and replay-verified leaderboard",
    description: es
      ? "El navegador envía 16 floats cuantizados al crate bp-core compilado a WASM que escribe un snapshot de 620 floats para Three.js; el log BPL1 se re-simula en el servidor con el mismo crate Rust."
      : "The browser feeds 16 quantized floats to the bp-core WASM crate, which writes a 620-float snapshot for Three.js; the BPL1 log is re-simulated server-side with the same Rust crate.",
    caption: es
      ? "El mismo crate bp-core (con libm puro) compila a wasm32 en cliente y a binario nativo en Vercel Rust Function: el servidor nunca acepta un puntaje enviado por el cliente."
      : "The exact same bp-core crate (with pure-Rust libm) compiles to wasm32 in the browser and native inside a Vercel Rust Function: client-claimed scores are never trusted.",
    zones: [
      { x: 16, y: 16, w: 672, h: 128, label: "BROWSER · FIXED STEP 1/60 S" },
      { x: 16, y: 188, w: 672, h: 116, label: es ? "SERVIDOR · REPLAY" : "SERVER · REPLAY" },
    ],
    nodes: [
      node("input", 28, 44, 144, 76, "input", "INPUT", "Loop + Input", "16 f32 · quant i8/i16"),
      node("wasm", 244, 44, 176, 76, "focal", "WASM", "bp-core (Rust)", "libm · C ABI plano"),
      node("render", 492, 44, 184, 76, "service", "RENDER", "Three.js / WebGL 2", "HUD · adaptive res"),
      node("log", 28, 216, 168, 76, "store", "REPLAY", "Log BPL1", "seed · ticks · RLE"),
      node(
        "server",
        268,
        216,
        176,
        76,
        "focal",
        "RUST API",
        "Vercel Rust Fn",
        es ? "re-simula bp-core" : "re-runs bp-core",
      ),
      node(
        "board",
        516,
        216,
        160,
        76,
        "service",
        "RANKING",
        "Leaderboard",
        es ? "HTTP 422 si diverge" : "HTTP 422 on forge",
      ),
    ],
    edges: [
      edge(
        [
          [172, 82],
          [244, 82],
        ],
        "focal",
        ["TICK 60HZ", 208, 72],
      ),
      edge(
        [
          [420, 82],
          [492, 82],
        ],
        "focal",
        ["620 F32", 456, 72],
      ),
      edge(
        [
          [332, 120],
          [332, 172],
          [160, 172],
          [160, 216],
        ],
        "dashed",
        ["BPL1 LOG", 246, 162],
      ),
      edge(
        [
          [196, 254],
          [268, 254],
        ],
        "focal",
        ["POST LOG", 232, 244],
      ),
      edge(
        [
          [444, 254],
          [516, 254],
        ],
        "focal",
        ["SCORE", 480, 244],
      ),
    ],
    legend: [
      { kind: "focal", label: es ? "Crate bp-core (WASM + nativo)" : "bp-core crate (WASM + native)" },
      { kind: "dashed", label: es ? "Registro BPL1" : "BPL1 input log" },
      { kind: "zone", label: es ? "Cliente vs Servidor" : "Client vs Server" },
    ],
  }
}
