import type { Locale } from "@/lib/i18n"
import { flagshipProjectEntries, type ProjectEntry } from "./projects-flagship"
import { PROJECT_STAGES, type Project } from "./types"

const coreProjectEntries: ProjectEntry[] = [
  {
    slug: "copiloto",
    stage: PROJECT_STAGES.ORANGE,
    tags: ["FastAPI", "Python", "Docker", "JavaScript", "SQLite"],
    featured: false,
    homeStage: false,
    stageOrder: 5,
    status: "demo",
    publishDate: new Date("2026-10-28"),
    githubUrl: "https://github.com/sebitabravo/copiloto-recepcion",
    liveUrl: "https://copiloto-recepcion.vercel.app",
    order: 3,
    es: {
      title: "Copiloto de Recepción",
      domain: "Hotelería · Chat y voz",
      tagline: "Un asistente de hotel que consulta disponibilidad y deriva la reserva a recepción",
      description:
        "Prototipo con chat, voz y una bandeja para recepción. Usa datos ficticios de huéspedes y habitaciones.",
      metrics: [
        { label: "Habitaciones", value: "20 simuladas" },
        { label: "Preguntas frecuentes", value: "14" },
      ],
      decision:
        "El guion responde las preguntas frecuentes y consulta el sistema de reservas simulado antes de informar los cupos.",
      tradeoff:
        "Si el servicio de IA se interrumpe, la demo conserva las respuestas guiadas y limita las consultas abiertas.",
      blogSlug: "copiloto-recepcion-hotel-ia-local",
    },
    en: {
      title: "Reception Copilot",
      domain: "Hospitality · Chat and voice",
      tagline: "A hotel assistant that checks availability and hands bookings over to reception",
      description: "A prototype with chat, voice and a front desk inbox. It uses simulated guest and room data.",
      metrics: [
        { label: "Rooms", value: "20 simulated" },
        { label: "FAQs", value: "14" },
      ],
      decision:
        "A scripted flow answers common questions and checks the simulated booking system before quoting availability.",
      tradeoff:
        "If the AI service is unavailable, the demo keeps guided responses working but limits open-ended queries.",
      blogSlug: "copiloto-recepcion-hotel-ia-local-en",
    },
  },
  {
    slug: "agrovoz",
    stage: PROJECT_STAGES.GREEN,
    tags: ["Python", "FastAPI", "SQLite", "Astro", "WhatsApp API"],
    featured: false,
    homeStage: true,
    stageOrder: 1,
    status: "demo",
    publishDate: new Date("2026-12-22"),
    githubUrl: "https://github.com/sebitabravo/AgroVoz",
    liveUrl: "https://landing-three-orpin-53.vercel.app/demo",
    order: 4,
    es: {
      blogSlug: "agrovoz-demo-consultas",
      title: "AgroVoz",
      domain: "Agricultura · Voz y texto",
      tagline: "¿A cuánto está la papa en Santiago? Consulta el precio, el mercado y la fecha del dato.",
      description:
        "Asistente para agricultores chilenos. La demo web permite consultar precios de ODEPA y pronósticos de Open-Meteo por texto.",
      metrics: [
        { label: "Precios", value: "ODEPA" },
        { label: "Pronóstico", value: "Open-Meteo" },
      ],
      decision:
        "Las consultas de precios y clima van directamente a los datos. Cada respuesta muestra la fuente y la fecha para que el agricultor pueda comprobarla.",
      tradeoff:
        "La demo pública usa una API liviana. Para transcribir y responder por voz hay que ejecutar el servicio completo con los modelos locales.",
    },
    en: {
      blogSlug: "agrovoz-demo-consultas-en",
      title: "AgroVoz",
      domain: "Agriculture · Voice and text",
      tagline: "What do potatoes cost in Santiago? Check the price, market and date of the quote.",
      description:
        "An assistant for farmers in Chile. The web demo takes text queries for ODEPA market prices and Open-Meteo forecasts.",
      metrics: [
        { label: "Prices", value: "ODEPA" },
        { label: "Forecast", value: "Open-Meteo" },
      ],
      decision:
        "Price and weather queries go straight to the data. Each answer includes a source and a date so farmers can verify it.",
      tradeoff:
        "The public demo uses a lightweight API. Voice transcription and spoken replies require the full service with local models.",
    },
  },
  {
    slug: "wenuke",
    stage: PROJECT_STAGES.GREEN,
    tags: ["FastAPI", "Python", "Groq LLM", "WhatsApp API", "Turso"],
    featured: false,
    homeStage: false,
    stageOrder: 6,
    status: "production",
    publishDate: new Date("2026-05-03"),
    githubUrl: "https://github.com/sebitabravo/Wenuke",
    liveUrl: "https://frontend-lac-eight-97.vercel.app",
    order: 5,
    es: {
      title: "Werken-mapu",
      domain: "AgriTech · WhatsApp AI",
      tagline: "Asistente climático agrícola vía WhatsApp",
      description:
        "Asistente climático agrícola para pequeños agricultores de Chile vía WhatsApp: IA conversacional con Groq Llama 3.1 70B, alertas de helada/lluvia en tiempo real y recomendaciones personalizadas por cultivo.",
      metrics: [
        { label: "Hackathon TICSUR 2026", value: "Primer lugar" },
        { label: "Modelo", value: "Llama 3.1 70B" },
      ],
      decision: "Turso + aiosqlite en vez de PostgreSQL para el despliegue serverless en el edge.",
      tradeoff:
        "Las escrituras en el edge son más lentas que en PostgreSQL tradicional, así que sirve solo para carga con dominio de lecturas.",
      blogSlug: "wenuke-asistente-climatico-whatsapp",
    },
    en: {
      title: "Werken-mapu",
      domain: "AgriTech · WhatsApp AI",
      tagline: "Agricultural climate assistant on WhatsApp",
      description:
        "Agricultural climate assistant for small farmers in Chile via WhatsApp: conversational AI with Groq Llama 3.1 70B, real-time frost/rain alerts and personalized crop recommendations.",
      metrics: [
        { label: "TICSUR 2026 hackathon", value: "First place" },
        { label: "Model", value: "Llama 3.1 70B" },
      ],
      decision: "Turso + aiosqlite instead of PostgreSQL for the serverless deployment at the edge.",
      tradeoff: "Writes at the edge are slower than in traditional PostgreSQL, so it only serves read-dominated load.",
      blogSlug: "wenuke-asistente-climatico-whatsapp",
    },
  },
  {
    slug: "vulcania",
    stage: PROJECT_STAGES.RED,
    tags: ["Next.js", "TypeScript", "Supabase", "Leaflet"],
    featured: false,
    homeStage: false,
    stageOrder: 7,
    status: "production",
    publishDate: new Date("2026-03-02"),
    githubUrl: "https://github.com/sebitabravo/vulcania-web",
    liveUrl: "https://vulcania-web.vercel.app",
    order: 6,
    es: {
      title: "Vulcania",
      domain: "Mapa · La Araucanía",
      tagline: "El Villarrica en un mapa público",
      description:
        "Consulta el estado de actividad del volcán Villarrica que publica SERNAGEOMIN y recorre Pucón, Villarrica y Lican-Ray sin iniciar sesión.",
      metrics: [
        { label: "Fuente", value: "RNVV" },
        { label: "Entrega", value: "En producción" },
      ],
      decision: "Separé la lectura de SERNAGEOMIN de los reportes de la comunidad.",
      tradeoff: "Si la ficha cambia de formato, oculto el número y dejo el enlace a la fuente.",
      blogSlug: "vulcania-monitoreo-volcanico-comunitario",
    },
    en: {
      title: "Vulcania",
      domain: "Map · La Araucanía",
      tagline: "A public map of Villarrica Volcano",
      description:
        "Check the activity level published by SERNAGEOMIN and explore Pucón, Villarrica and Lican-Ray without signing in.",
      metrics: [
        { label: "Source", value: "RNVV" },
        { label: "Delivery", value: "In production" },
      ],
      decision: "I kept the SERNAGEOMIN reading separate from community reports.",
      tradeoff: "If the source format changes, I hide the number and keep the link to the original record.",
      blogSlug: "vulcania-monitoreo-volcanico-comunitario-en",
    },
  },
  {
    slug: "manttoai",
    stage: PROJECT_STAGES.BLUE,
    tags: ["FastAPI", "React", "Machine Learning", "Docker", "IoT"],
    featured: false,
    homeStage: true,
    stageOrder: 3,
    status: "demo",
    publishDate: new Date("2026-04-29"),
    githubUrl: "https://github.com/sebitabravo/ManttoAI",
    liveUrl: "https://manttoai.vercel.app/",
    order: 7,
    es: {
      title: "ManttoAI",
      domain: "IoT · Machine Learning",
      tagline: "Un panel para detectar qué equipos necesitan revisión a partir de su temperatura, humedad y vibración.",
      description:
        "Mantenimiento predictivo con IoT y ML: telemetría en tiempo real, alertas y dashboard. Modelo entrenado con 12.000 registros sintéticos.",
      metrics: [
        { label: "Lecturas sintéticas", value: "12.000" },
        { label: "Modelo", value: "F1 del 93 %" },
      ],
      decision:
        "El ESP32 envía lecturas por MQTT. El panel de React separa las alertas por umbral de la estimación de riesgo del modelo.",
      tradeoff:
        "El modelo se evaluó con datos sintéticos. Su rendimiento en maquinaria real queda por medir. El primer acceso a la demo puede tardar hasta un minuto.",
      blogSlug: "manttoai-ml-iot-random-forest",
    },
    en: {
      title: "ManttoAI",
      domain: "IoT · Machine Learning",
      tagline: "A dashboard that uses temperature, humidity and vibration to identify equipment that needs attention.",
      description:
        "Predictive maintenance with IoT and ML: real-time telemetry, alerts and dashboard. Model trained on 12,000 synthetic records.",
      metrics: [
        { label: "Synthetic readings", value: "12,000" },
        { label: "Model", value: "93% F1" },
      ],
      decision:
        "The ESP32 sends readings over MQTT. The React dashboard separates threshold alerts from the risk estimate produced by the model.",
      tradeoff:
        "The model was evaluated on synthetic data. Performance on real machinery remains untested. The demo may take up to a minute to start.",
      blogSlug: "manttoai-ml-iot-random-forest-en",
    },
  },
  {
    slug: "rapido-sur",
    stage: PROJECT_STAGES.YELLOW,
    tags: ["NestJS", "Next.js", "TypeScript", "PostgreSQL", "Docker"],
    featured: false,
    // §10 (decisión del owner): fuera del escenario del home hasta que exista una captura real
    // de su interfaz. El post asociado se filtra en su propia unidad.
    homeStage: false,
    stageOrder: 8,
    status: "production",
    publishDate: new Date("2026-03-02"),
    githubUrl: "https://github.com/sebitabravo/rapido-sur",
    liveUrl: undefined,
    order: 8,
    es: {
      title: "Rápido Sur",
      domain: "ERP · Flotas",
      tagline: "ERP de mantenimiento para flotas enterprise",
      description:
        "Gestión de mantenimiento vehicular para flotas enterprise: backend NestJS con JWT, frontend Next.js y PostgreSQL con planes preventivos y órdenes de trabajo.",
      metrics: [
        { label: "Alcance", value: "45 vehículos" },
        { label: "Entrega", value: "15 semanas" },
      ],
      blogSlug: "rapido-sur-erp-mantenimiento-flotas",
    },
    en: {
      title: "Rápido Sur",
      domain: "ERP · Fleets",
      tagline: "Maintenance ERP for enterprise fleets",
      description:
        "Fleet vehicle maintenance management for enterprise: NestJS backend with JWT auth, Next.js frontend and PostgreSQL with preventive plans and work orders.",
      metrics: [
        { label: "Scope", value: "45 vehicles" },
        { label: "Delivery", value: "15 weeks" },
      ],
      blogSlug: "rapido-sur-erp-mantenimiento-flotas",
    },
  },
]

const projectEntries: ProjectEntry[] = [...flagshipProjectEntries, ...coreProjectEntries]

// Keep the existing stable per-locale arrays and avoid sharing mutable dates/tags between locales.
const projectsData: Record<Locale, Project[]> = {
  es: projectEntries.map(({ es, en: _en, ...shared }) => ({
    ...shared,
    tags: [...shared.tags],
    publishDate: new Date(shared.publishDate),
    ...es,
  })),
  en: projectEntries.map(({ en, es: _es, ...shared }) => ({
    ...shared,
    tags: [...shared.tags],
    publishDate: new Date(shared.publishDate),
    ...en,
  })),
}

export function getProjects(locale: Locale = "es") {
  return projectsData[locale]
}

/** Proyectos del escenario del home (§10): solo homeStage, en el orden del diseño (stageOrder). */
export function getStageProjects(locale: Locale = "es") {
  return projectsData[locale]
    .filter((project) => project.homeStage)
    .slice()
    .sort((a, b) => a.stageOrder - b.stageOrder)
}
