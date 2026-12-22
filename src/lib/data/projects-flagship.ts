import type { Locale } from "@/lib/i18n"
import { PROJECT_STAGES, type Project } from "./types"

type SharedProject = Pick<
  Project,
  | "slug"
  | "tags"
  | "featured"
  | "homeStage"
  | "stageOrder"
  | "status"
  | "publishDate"
  | "githubUrl"
  | "liveUrl"
  | "order"
  | "stage"
>
type LocalizedProject = Pick<Project, "title" | "tagline" | "description" | "domain" | "metrics" | "blogSlug"> & {
  decision?: string
  tradeoff?: string
}
export type ProjectEntry = SharedProject & Record<Locale, LocalizedProject>

export const flagshipProjectEntries: ProjectEntry[] = [
  {
    slug: "kintumed",
    stage: PROJECT_STAGES.BLUE,
    tags: ["Astro", "Preact", "TypeScript", "Supabase", "Drizzle ORM", "PWA"],
    featured: false,
    homeStage: true,
    stageOrder: 0,
    status: "demo",
    publishDate: new Date("2026-12-05"),
    githubUrl: "https://github.com/sebitabravo/kintumed",
    liveUrl: "https://kintumed.sbravo.app",
    order: 0,
    es: {
      title: "Kintumed",
      domain: "Salud · PWA offline-first",
      tagline: "Coordinación y trazabilidad de traslados de pacientes con sincronización offline",
      description:
        "Proyecto de Título aprobado (INACAP, equipo de dos): consola web para operadoras y PWA móvil para tripulaciones que registra hitos sin señal en IndexedDB y sincroniza al volver la red. Piloto con datos sintéticos, historial que no se puede editar, RLS en Supabase y pruebas unitarias, de integración, E2E y de carga.",
      metrics: [
        { label: "Pruebas", value: "4.000+ automáticas" },
        { label: "Sin señal", value: "0 registros perdidos" },
      ],
      decision:
        "PWA offline-first con IndexedDB + Supabase Realtime para registrar controles en terreno sin depender de cobertura móvil.",
      tradeoff:
        "Separar migraciones Drizzle de políticas RLS en Supabase suma disciplina al deploy, pero deja la autorización verificada en dos capas: middleware y base de datos.",
      blogSlug: "kintumed-arquitectura-hexagonal-pwa-offline",
    },
    en: {
      title: "Kintumed",
      domain: "HealthTech · Offline-first PWA",
      tagline: "Patient transport coordination and traceability with offline synchronization",
      description:
        "Approved capstone project (INACAP, team of two): dispatch web console and mobile PWA for ambulance crews that records milestones offline in IndexedDB and syncs on reconnect. Synthetic-data pilot with an append-only history, Supabase RLS, and unit, integration, E2E and load tests.",
      metrics: [
        { label: "Tests", value: "4,000+ automated" },
        { label: "Offline", value: "0 records lost" },
      ],
      decision:
        "Offline-first PWA with IndexedDB + Supabase Realtime so field crews record milestones without relying on cellular signal.",
      tradeoff:
        "Keeping Drizzle migrations separate from Supabase RLS policies adds a deploy step, but keeps authorization checked in two layers: middleware and database.",
      blogSlug: "kintumed-arquitectura-hexagonal-pwa-offline-en",
    },
  },
  {
    slug: "nodo",
    stage: PROJECT_STAGES.VIOLET,
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS", "Resend"],
    featured: false,
    homeStage: true,
    stageOrder: 1,
    status: "production",
    publishDate: new Date("2026-11-29"),
    githubUrl: "https://github.com/sebitabravo/nodo",
    liveUrl: "https://nodo-rho-eosin.vercel.app",
    order: 1,
    es: {
      title: "NODO",
      domain: "E-commerce · Flow.cl",
      tagline: "Tienda editorial de accesorios para Mac en Chile con pagos Flow.cl y dropshipping firmado",
      description:
        "E-commerce en Next.js 16 y Neon Postgres con verificador de compatibilidad para 23 modelos de Mac, validación de RUT (módulo 11), pasarela Flow.cl API v1, contratos Ley 19.496 por Resend, órdenes blindDropship firmadas con HMAC-SHA256 y panel de economía unitaria.",
      metrics: [
        { label: "Matriz Mac", value: "23 modelos" },
        { label: "Despacho", value: "Flow.cl + HMAC" },
      ],
      decision:
        "Checkout chileno completo que dispara órdenes `blindDropship` firmadas con `HMAC-SHA256` y protección SSRF al confirmarse el pago.",
      tradeoff:
        "El modo dual Neon Postgres + respaldo local permite demos sin credenciales, a cambio de mantener paridad de esquema entre ambos adaptadores.",
      blogSlug: "nodo-ecommerce-flow-dropshipping-chile",
    },
    en: {
      title: "NODO",
      domain: "E-commerce · Flow.cl",
      tagline: "Editorial Mac accessories store in Chile with Flow.cl payments and signed dropshipping",
      description:
        "Next.js 16 and Neon Postgres e-commerce with a 23-model Mac compatibility checker, Chilean RUT validation, Flow.cl API v1 checkout, Resend legal contracts, HMAC-SHA256 signed blindDropship orders, and unit-economics admin panel.",
      metrics: [
        { label: "Mac matrix", value: "23 models" },
        { label: "Fulfillment", value: "Flow.cl + HMAC" },
      ],
      decision:
        "End-to-end Chilean checkout that dispatches `HMAC-SHA256` signed `blindDropship` orders with SSRF protection upon payment confirmation.",
      tradeoff:
        "Dual Neon Postgres + local fallback enables credential-free demos, at the cost of keeping schema parity across both adapters.",
      blogSlug: "nodo-ecommerce-flow-dropshipping-chile-en",
    },
  },
  {
    slug: "breach-protocol",
    stage: PROJECT_STAGES.ORANGE,
    tags: ["Rust", "WebAssembly", "Three.js", "TypeScript", "Vite", "Playwright"],
    featured: false,
    homeStage: true,
    stageOrder: 2,
    status: "production",
    publishDate: new Date("2026-11-25"),
    githubUrl: "https://github.com/sebitabravo/breach-protocol",
    liveUrl: "https://sebitabravo.github.io/breach-protocol/",
    order: 2,
    es: {
      title: "Breach Protocol",
      domain: "3D · Rust / WASM",
      tagline: "FPS arcade 3D en el navegador con núcleo determinista en Rust/WASM a 60 Hz",
      description:
        "Juego en primera persona en WebGL 2 / Three.js sin plugins, impulsado por simulación de paso fijo en Rust compilado a WebAssembly. Clasificación verificada por replay en servidor, resolución adaptativa y pruebas E2E de presupuesto de draw calls y shaders.",
      metrics: [
        { label: "Simulación", value: "60 Hz Rust/WASM" },
        { label: "Draw calls", value: "20 / 30 / 60" },
      ],
      decision:
        "El cliente envía un registro de entradas en vez de un puntaje: el servidor re-ejecuta el mismo crate de Rust para verificar el resultado.",
      tradeoff:
        "Precalentar shaders bajo la pantalla de carga exige tests que interceptan `linkProgram` para asegurar 0 enlaces nuevos en el primer cuadro.",
      blogSlug: "breach-protocol-rust-wasm-replay-60hz",
    },
    en: {
      title: "Breach Protocol",
      domain: "3D · Rust / WASM",
      tagline: "Browser 3D arcade FPS powered by a deterministic 60 Hz Rust/WASM core",
      description:
        "Plugin-free WebGL 2 / Three.js first-person shooter running a fixed-timestep Rust simulation compiled to WebAssembly. Server-side replay-verified leaderboard, adaptive resolution scaling, and E2E draw-call and shader-compilation budget checks.",
      metrics: [
        { label: "Simulation", value: "60 Hz Rust/WASM" },
        { label: "Draw calls", value: "20 / 30 / 60" },
      ],
      decision:
        "Clients submit an input log instead of a score: the server replays the exact same Rust crate to compute and verify the result.",
      tradeoff:
        "Warming shaders behind the loading screen requires E2E tests intercepting `linkProgram` to enforce 0 new shader links on frame one.",
      blogSlug: "breach-protocol-rust-wasm-replay-60hz-en",
    },
  },
]
