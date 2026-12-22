import { edge, node } from "./builders"
import type { DiagramLocale, DiagramSpec } from "./types"

export const kintumedDiagram = (locale: DiagramLocale): DiagramSpec => {
  const es = locale === "es"
  return {
    id: "kintumed",
    locale,
    width: 704,
    height: 296,
    title: es
      ? "Arquitectura hexagonal y sincronización offline de KintuMed"
      : "KintuMed hexagonal architecture and offline sync",
    description: es
      ? "Consola Astro/Preact y PWA offline con IndexedDB envían solicitudes al middleware JWT/RBAC, pasan por el dominio puro sin framework y persisten eventos append-only con RLS en Supabase."
      : "Astro/Preact console and offline IndexedDB PWA send requests through JWT/RBAC middleware into the framework-free domain and append-only RLS events in Supabase.",
    caption: es
      ? "El dominio en src/lib/ no importa Astro ni Supabase (forzado por ESLint); cada mutación pasa doble autorización (middleware + RLS) y escribe un log append-only por UUID de dispositivo."
      : "The src/lib/ domain imports neither Astro nor Supabase (enforced by ESLint); every mutation clears dual auth (middleware + RLS) and writes a device-UUID append-only log.",
    zones: [
      { x: 16, y: 16, w: 176, h: 220, label: "CLIENT / PWA" },
      { x: 232, y: 16, w: 456, h: 220, label: es ? "SERVIDOR + DOMINIO HEXAGONAL" : "SERVER + HEXAGONAL DOMAIN" },
    ],
    nodes: [
      node(
        "console",
        28,
        44,
        152,
        72,
        "input",
        "CONSOLE",
        es ? "Consola Astro" : "Astro Console",
        "islas Preact · SSR",
      ),
      node(
        "pwa",
        28,
        152,
        152,
        72,
        "input",
        "OFFLINE",
        "PWA + IndexedDB",
        es ? "cola · UUID disp." : "queue · device UUID",
      ),
      node("mw", 248, 44, 164, 72, "service", "PORT", "Middleware + API", "JWT · RBAC · Zod"),
      node(
        "domain",
        248,
        152,
        164,
        72,
        "focal",
        "DOMAIN",
        "src/lib + estados",
        es ? "0 imports framework" : "0 framework imports",
      ),
      node(
        "db",
        492,
        44,
        180,
        72,
        "focal",
        "DB + RLS",
        "Supabase Postgres",
        es ? "Drizzle · sintético" : "Drizzle · synthetic",
      ),
      node(
        "ev",
        492,
        152,
        180,
        72,
        "store",
        "APPEND",
        "evento + Realtime",
        es ? "inmutable · sync" : "immutable · sync",
      ),
    ],
    edges: [
      edge(
        [
          [180, 68],
          [248, 68],
        ],
        "focal",
        ["HTTPS", 214, 58],
      ),
      edge(
        [
          [180, 188],
          [204, 188],
          [204, 96],
          [248, 96],
        ],
        "dashed",
        ["REPLAY", 214, 138, "start"],
      ),
      edge(
        [
          [330, 116],
          [330, 152],
        ],
        "focal",
        ["ACTION", 340, 138, "start"],
      ),
      edge(
        [
          [412, 80],
          [492, 80],
        ],
        "default",
        ["RLS CHECK", 452, 70],
      ),
      edge(
        [
          [412, 188],
          [492, 188],
        ],
        "focal",
        ["APPEND", 452, 178],
      ),
      edge(
        [
          [582, 116],
          [582, 152],
        ],
        "dashed",
        ["REALTIME", 592, 138, "start"],
      ),
    ],
    legend: [
      { kind: "focal", label: es ? "Dominio puro y RLS" : "Pure domain & RLS" },
      { kind: "default", label: es ? "Autorización servidor" : "Server auth check" },
      { kind: "dashed", label: es ? "Replay / Realtime" : "Replay / Realtime" },
      { kind: "zone", label: es ? "Frontera despliegue" : "Deploy boundary" },
    ],
  }
}

export const nodoDiagram = (locale: DiagramLocale): DiagramSpec => {
  const es = locale === "es"
  return {
    id: "nodo",
    locale,
    width: 704,
    height: 332,
    title: es
      ? "Flujo de pago Flow.cl y despacho blindDropship en Nodo"
      : "Nodo Flow.cl payment and blindDropship dispatch flow",
    description: es
      ? "Checkout Next.js 16 con validación RUT envía la orden a Flow.cl con HMAC-SHA256; al confirmar el webhook en Neon Postgres dispara contrato por Resend, orden blindDropship firmada y métricas."
      : "Next.js 16 checkout with RUT validation sends orders to Flow.cl via HMAC-SHA256; webhook confirmation in Neon Postgres triggers a Resend contract email, signed blindDropship order, and margin metrics.",
    caption: es
      ? "Al confirmarse el pago (status=2), el webhook persiste en Neon, envía la copia íntegra del contrato (Ley 19.496) y despacha una orden sin precios públicos protegida contra SSRF."
      : "On payment confirmation (status=2), the webhook persists to Neon, emails the full contract (Chile Law 19.496), and dispatches a blind order guarded against SSRF.",
    nodes: [
      node(
        "checkout",
        16,
        24,
        156,
        76,
        "input",
        "CHECKOUT",
        "Next.js 16",
        es ? "RUT mod-11 · envío" : "RUT mod-11 · ship",
      ),
      node("flow", 244, 24, 164, 76, "focal", "PAYMENT", "Flow.cl API v1", "HMAC-SHA256"),
      node("webhook", 484, 24, 204, 76, "focal", "CORE + DB", "/api/flow + Neon", "status=2 · Postgres"),
      node(
        "admin",
        16,
        192,
        168,
        76,
        "service",
        "ADMIN",
        es ? "Panel Economía" : "Unit Economics",
        es ? "margen · G1–G4" : "margin · G1–G4",
      ),
      node(
        "resend",
        244,
        192,
        168,
        76,
        "external",
        "LEGAL",
        "Resend Email",
        es ? "contrato Ley 19.496" : "Law 19.496 contract",
      ),
      node("supplier", 484, 192, 204, 76, "external", "DISPATCH", "blindDropship", "X-NODO-Sig · SSRF"),
    ],
    edges: [
      edge(
        [
          [172, 62],
          [244, 62],
        ],
        "focal",
        [es ? "ORDEN" : "ORDER", 208, 52],
      ),
      edge(
        [
          [408, 62],
          [484, 62],
        ],
        "focal",
        ["WEBHOOK", 446, 52],
      ),
      edge(
        [
          [504, 100],
          [504, 128],
          [100, 128],
          [100, 192],
        ],
        "dashed",
        [es ? "ECONOMÍA" : "METRICS", 208, 118],
      ),
      edge(
        [
          [552, 100],
          [552, 156],
          [328, 156],
          [328, 192],
        ],
        "default",
        [es ? "CONTRATO" : "CONTRACT", 440, 146],
      ),
      edge(
        [
          [616, 100],
          [616, 192],
        ],
        "focal",
        ["OC HMAC", 626, 152, "start"],
      ),
    ],
    legend: [
      { kind: "focal", label: es ? "Pago y despacho firmado" : "Signed payment & dispatch" },
      { kind: "default", label: es ? "Cumplimiento legal" : "Legal compliance" },
      { kind: "dashed", label: es ? "Lectura administrativa" : "Admin telemetry" },
    ],
  }
}
