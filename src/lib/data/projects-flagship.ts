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
    featured: true,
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
      tagline: "¿Cómo registra un traslado la tripulación cuando se queda sin señal?",
      description:
        "Proyecto de Título aprobado (INACAP, equipo de dos): consola web para operadoras y PWA móvil para tripulaciones que registra hitos sin señal en IndexedDB y sincroniza al volver la red. Piloto con datos sintéticos, historial que no se puede editar, RLS en Supabase y pruebas unitarias, de integración, E2E y de carga.",
      metrics: [
        { label: "Piloto", value: "Datos sintéticos" },
        { label: "Equipo", value: "2 personas" },
      ],
      decision:
        "Guardamos cada hito en el teléfono con un identificador único. Al recuperar la conexión, la aplicación reenvía los pendientes y el servidor descarta duplicados.",
      tradeoff:
        "La consola solo ve los cambios cuando vuelve la red. En un Android, ambos registros sobrevivieron a una recarga sin conexión y se sincronizaron después.",
      blogSlug: "kintumed-arquitectura-hexagonal-pwa-offline",
    },
    en: {
      title: "Kintumed",
      domain: "HealthTech · Offline-first PWA",
      tagline: "How can a crew log a patient transfer when the signal drops?",
      description:
        "Approved capstone project (INACAP, team of two): dispatch web console and mobile PWA for ambulance crews that records milestones offline in IndexedDB and syncs on reconnect. Synthetic-data pilot with an append-only history, Supabase RLS, and unit, integration, E2E and load tests.",
      metrics: [
        { label: "Pilot", value: "Synthetic data" },
        { label: "Team", value: "2 people" },
      ],
      decision:
        "We store each event on the phone with a unique ID. Once connectivity returns, the app retries pending events and the server filters out duplicates.",
      tradeoff:
        "Dispatch only sees updates after reconnection. On one Android phone, both events survived an offline reload and synced when the network returned.",
      blogSlug: "kintumed-arquitectura-hexagonal-pwa-offline-en",
    },
  },
  {
    slug: "nodo",
    stage: PROJECT_STAGES.VIOLET,
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS", "Resend"],
    featured: false,
    homeStage: false,
    stageOrder: 4,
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
    status: "demo",
    publishDate: new Date("2026-11-25"),
    githubUrl: "https://github.com/sebitabravo/breach-protocol",
    liveUrl: "https://sebitabravo.github.io/breach-protocol/",
    order: 2,
    es: {
      title: "Breach Protocol",
      domain: "3D · Rust / WASM",
      tagline: "Un juego 3D que reproduce la misma partida a partir de los controles del jugador.",
      description:
        "Juego 3D en el navegador con simulación determinista en Rust y WebAssembly. El repositorio incluye un servidor para verificar las partidas.",
      metrics: [
        { label: "Simulación", value: "60 Hz" },
        { label: "Motor gráfico", value: "WebGL 2" },
      ],
      decision:
        "Separé la simulación en Rust del dibujo en Three.js. El juego calcula 60 pasos por segundo aunque la pantalla dibuje a otro ritmo.",
      tradeoff:
        "La demo permite jugar en horizontal. Para verificar puntajes con una repetición hace falta ejecutar el servidor que incluye el repositorio.",
      blogSlug: "breach-protocol-rust-wasm-replay-60hz",
    },
    en: {
      title: "Breach Protocol",
      domain: "3D · Rust / WASM",
      tagline: "A 3D browser game that can replay a match from player inputs.",
      description:
        "A 3D browser game with a deterministic Rust and WebAssembly simulation. The repository includes a separate replay verification server.",
      metrics: [
        { label: "Simulation", value: "60 Hz" },
        { label: "Rendering", value: "WebGL 2" },
      ],
      decision:
        "I separated the Rust simulation from the Three.js renderer. The simulation advances 60 steps per second regardless of the display frame rate.",
      tradeoff:
        "Play the demo in landscape. Score verification by replay requires running the separate server included in the repository.",
      blogSlug: "breach-protocol-rust-wasm-replay-60hz-en",
    },
  },
]
