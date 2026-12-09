import { edge, node } from "./builders"
import type { DiagramLocale, DiagramSpec } from "./types"

export const copilotoDiagram = (locale: DiagramLocale): DiagramSpec => {
  const es = locale === "es"
  return {
    id: "copiloto",
    locale,
    width: 704,
    height: 356,
    title: es
      ? "Arquitectura del Copiloto de Recepción con límite de confirmación humana"
      : "Reception Copilot architecture with human confirmation boundary",
    description: es
      ? "Flujo desde el huésped por Chatwoot al agente FastAPI que consulta Qwen 2.5 local y deja una pre-reserva de 15 minutos en el PMS para que recepción confirme manualmente."
      : "Flow from guest through Chatwoot to the FastAPI agent querying local Qwen 2.5 and creating a 15-minute pre-booking in the PMS for manual confirmation by reception.",
    caption: es
      ? "El agente corre en Docker, alcanza Qwen 2.5 fuera del contenedor por host.docker.internal y solo crea pre-reservas; la confirmación final en el PMS siempre la ejecuta una persona."
      : "The agent runs in Docker, reaches Qwen 2.5 on the host via host.docker.internal, and only creates pre-bookings; final confirmation in the PMS always requires a human.",
    zones: [{ x: 168, y: 16, w: 520, h: 140, label: "DOCKER COMPOSE STACK" }],
    nodes: [
      node("guest", 16, 48, 116, 84, "input", es ? "CANAL" : "INPUT", es ? "Huésped" : "Guest", "WhatsApp demo"),
      node("chatwoot", 184, 48, 132, 84, "service", "INBOX", "Chatwoot", es ? "webhooks · notas" : "webhooks · notes"),
      node("agent", 364, 48, 136, 84, "focal", es ? "AGENTE" : "AGENT", "Copiloto API", "FastAPI · guardrails"),
      node("pms", 564, 48, 112, 84, "store", "PMS", "PMS / Beds24", es ? "pre-reserva 15m" : "15m hold"),
      node(
        "human",
        184,
        196,
        132,
        76,
        "focal",
        es ? "HUMANO" : "HUMAN",
        es ? "Recepción" : "Front Desk",
        es ? "confirma en PMS" : "confirms in PMS",
      ),
      node("llm", 364, 196, 136, 76, "external", "HOST LLM", "Qwen 2.5", "llama.cpp · host"),
    ],
    edges: [
      edge(
        [
          [132, 90],
          [184, 90],
        ],
        "default",
        ["MSG", 158, 80],
      ),
      edge(
        [
          [316, 90],
          [364, 90],
        ],
        "focal",
        ["WEBHOOK", 340, 80],
      ),
      edge(
        [
          [500, 90],
          [564, 90],
        ],
        "focal",
        ["HOLD 15M", 532, 80],
      ),
      edge(
        [
          [250, 132],
          [250, 196],
        ],
        "default",
        [es ? "NOTA + TAG" : "NOTE + TAG", 240, 176, "end"],
      ),
      edge(
        [
          [432, 132],
          [432, 196],
        ],
        "dashed",
        ["OPENAI API", 442, 176, "start"],
      ),
      edge(
        [
          [250, 272],
          [250, 300],
          [620, 300],
          [620, 132],
        ],
        "focal",
        [es ? "CONFIRMA" : "CONFIRMS", 432, 290],
      ),
    ],
    legend: [
      { kind: "focal", label: es ? "Límite de decisión" : "Decision boundary" },
      { kind: "default", label: es ? "Flujo síncrono" : "Sync flow" },
      { kind: "dashed", label: es ? "LLM local / fallback" : "Local LLM / fallback" },
      { kind: "zone", label: "Docker Compose" },
    ],
  }
}

export const manttoaiDiagram = (locale: DiagramLocale): DiagramSpec => {
  const es = locale === "es"
  return {
    id: "manttoai",
    locale,
    width: 704,
    height: 324,
    title: es
      ? "Arquitectura dual IoT y Machine Learning de ManttoAI"
      : "ManttoAI dual IoT and Machine Learning architecture",
    description: es
      ? "Telemetría desde ESP32 o simulador vía Mosquitto MQTT hacia FastAPI y MySQL 8, separando alertas determinísticas en tiempo real de predicciones Random Forest bajo demanda."
      : "Telemetry from ESP32 or simulator over Mosquitto MQTT to FastAPI and MySQL 8, separating deterministic real-time threshold alerts from on-demand Random Forest predictions.",
    caption: es
      ? "Cada lectura a 1 Hz se valida con umbrales determinísticos sin costo de cómputo; el Random Forest (94.1% F1) corre solo bajo demanda desde el dashboard."
      : "Each 1 Hz reading is checked against deterministic thresholds at zero compute cost; the Random Forest (94.1% F1) runs only on demand from the dashboard.",
    nodes: [
      node("esp32", 16, 24, 132, 76, "input", "IOT", "ESP32 / Sim", "1 Hz · JWT + MAC"),
      node("mqtt", 196, 24, 132, 76, "service", "BROKER", "Mosquitto", "MQTT QoS 2"),
      node("api", 376, 24, 144, 76, "focal", "API", "FastAPI v1", "router→svc→model"),
      node("mysql", 568, 24, 120, 76, "store", "DB", "MySQL 8", es ? "telemetría" : "telemetry"),
      node(
        "alerts",
        196,
        180,
        132,
        76,
        "service",
        "REALTIME",
        es ? "Umbrales" : "Thresholds",
        es ? "email · 0ms" : "email · 0ms",
      ),
      node("rf", 376, 180, 144, 76, "focal", "ML", "Random Forest", "5 feat · 94.1% F1"),
      node("ui", 568, 180, 120, 76, "service", "SPA", "React 18", "dashboard · RBAC"),
    ],
    edges: [
      edge(
        [
          [148, 62],
          [196, 62],
        ],
        "default",
        ["TOPIC", 172, 52],
      ),
      edge(
        [
          [328, 62],
          [376, 62],
        ],
        "focal",
        ["STREAM", 352, 52],
      ),
      edge(
        [
          [520, 62],
          [568, 62],
        ],
        "default",
        ["WRITE", 544, 52],
      ),
      edge(
        [
          [420, 100],
          [420, 140],
          [262, 140],
          [262, 180],
        ],
        "default",
        [es ? "CADA LECTURA" : "EVERY TICK", 336, 130],
      ),
      edge(
        [
          [468, 100],
          [468, 180],
        ],
        "dashed",
        ["ON-DEMAND", 478, 144, "start"],
      ),
      edge(
        [
          [520, 218],
          [568, 218],
        ],
        "focal",
        [es ? "RIESGO" : "RISK", 544, 208],
      ),
      edge(
        [
          [628, 100],
          [628, 180],
        ],
        "default",
        ["REST", 638, 144, "start"],
      ),
    ],
    legend: [
      { kind: "focal", label: es ? "Ingesta y modelo ML" : "Ingestion & ML model" },
      { kind: "default", label: es ? "Telemetría / consulta" : "Telemetry / query" },
      { kind: "dashed", label: es ? "Evaluación bajo demanda" : "On-demand inference" },
    ],
  }
}
