import type { Locale } from "@/lib/i18n"

const aboutMeData = {
  es: {
    intro: `Me gusta convertir problemas concretos en productos web que se puedan usar, mantener y explicar sin humo. Trabajo entre producto, interfaz y backend, con especial cuidado por los detalles que sostienen una buena experiencia.`,
    experience: `Construí Kintumed (PWA offline-first para coordinar traslados de pacientes), NODO (e-commerce con Flow.cl y dropshipping firmado con HMAC), Breach Protocol (FPS 3D con núcleo en Rust/WASM), ManttoAI y Vulcania. No hago tutoriales de Todo List.`,
    personal: `Curso el último año de Ingeniería en Informática en INACAP, con el Proyecto de Título ya aprobado, y sigo aprendiendo desde la práctica: desde cómo un ESP32 transmite telemetría hasta cómo una plataforma llega a producción. Si tu equipo valora curiosidad, criterio y gente que se ensucia las manos, hablemos.`,
    signature: `No hago tutoriales de Todo List.`,
    interests: [
      "Arquitectura de software a escala real",
      "Machine Learning aplicado a problemas concretos",
      "TypeScript avanzado y type-safety",
      "Cloud computing & DevOps (Docker, AWS, Vercel)",
      "Clean code & testing automatizado",
    ],
    interestsTitle: "Intereses",
    // DESIGN.md §9: corrección de copy — sin "primer rol" ni autoetiqueta "Junior"; hechos intactos.
    lookingFor: `Rol full-time como desarrollador full-stack, en equipos que resuelven problemas concretos con tecnología bien aplicada.`,
  },
  en: {
    intro: `I like turning concrete problems into web products that people can use, maintain and understand without the hype. I work across product, interface and backend, with care for the details that make an experience hold together.`,
    experience: `I built Kintumed (offline-first patient transport PWA), NODO (Chilean e-commerce with Flow.cl and HMAC-signed dropshipping), Breach Protocol (3D browser FPS powered by a Rust/WASM core), ManttoAI, and Vulcania. Every project I take on solves a real problem.`,
    personal: `I'm in my final year of Computer Engineering at INACAP, with my capstone project already approved, and keep learning through practice: from how an ESP32 transmits telemetry to how a platform reaches production. If your team values curiosity, judgment and technical depth, let's talk.`,
    signature: `I don't build Todo List tutorials.`,
    interests: [
      "Real-world software architecture",
      "Applied Machine Learning",
      "Advanced TypeScript & type-safety",
      "Cloud computing & DevOps (Docker, AWS, Vercel)",
      "Clean code & automated testing",
    ],
    interestsTitle: "Interests",
    // DESIGN.md §9: copy fix — no "first" / "Junior" self-label; facts unchanged.
    lookingFor: `Full-time role as a full-stack developer, on teams that solve concrete problems with well-applied technology.`,
  },
}

export function getAboutMe(locale: Locale = "es") {
  return aboutMeData[locale]
}
