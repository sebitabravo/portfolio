import { edge, node } from "./builders"
import type { DiagramLocale, DiagramSpec } from "./types"

export const vulcaniaDiagram = (locale: DiagramLocale): DiagramSpec => {
  const es = locale === "es"
  return {
    id: "vulcania",
    locale,
    width: 704,
    height: 300,
    title: es ? "Cómo llega la ficha del Villarrica a Vulcania" : "How Villarrica data reaches Vulcania",
    description: es
      ? "El servidor valida la ficha de la RNVV para el mapa público. Los reportes de la comunidad se guardan por separado en Supabase."
      : "The server validates the RNVV record for the public map. Community reports are stored separately in Supabase.",
    caption: es
      ? "Si falta la ficha o vence la consulta, el mapa sigue disponible con un enlace a SERNAGEOMIN."
      : "If the record is missing or the check expires, the map stays available with a link to SERNAGEOMIN.",
    nodes: [
      node("source", 16, 24, 156, 76, "external", "RNVV", "SERNAGEOMIN", es ? "Ficha pública" : "Public record"),
      node(
        "check",
        244,
        24,
        164,
        76,
        "focal",
        "NEXT.JS",
        es ? "Validación" : "Validation",
        es ? "EAV · fecha" : "EAV · date",
      ),
      node(
        "map",
        484,
        24,
        204,
        76,
        "focal",
        "LEAFLET",
        es ? "Mapa público" : "Public map",
        es ? "Fuente · consulta" : "Source · last check",
      ),
      node(
        "user",
        16,
        164,
        156,
        76,
        "input",
        "AUTH",
        es ? "Comunidad" : "Community",
        es ? "Acceso por SMS" : "SMS sign-in",
      ),
      node(
        "database",
        244,
        164,
        164,
        76,
        "store",
        "SUPABASE",
        "PostgreSQL",
        es ? "Permisos por fila" : "Row-level access",
      ),
      node(
        "reports",
        484,
        164,
        204,
        76,
        "service",
        "REALTIME",
        es ? "Chat y reportes" : "Chat and reports",
        es ? "Sesión iniciada" : "Signed-in users",
      ),
    ],
    edges: [
      edge(
        [
          [172, 62],
          [244, 62],
        ],
        "focal",
        ["HTML", 208, 52],
      ),
      edge(
        [
          [408, 62],
          [484, 62],
        ],
        "focal",
        ["JSON", 446, 52],
      ),
      edge(
        [
          [172, 202],
          [244, 202],
        ],
        "default",
        ["JWT", 208, 192],
      ),
      edge(
        [
          [408, 202],
          [484, 202],
        ],
        "default",
        ["RLS", 446, 192],
      ),
    ],
    legend: [
      { kind: "focal", label: es ? "Estado de actividad volcánica" : "Volcanic activity level" },
      { kind: "default", label: es ? "Participación de vecinos" : "Community contributions" },
    ],
  }
}
