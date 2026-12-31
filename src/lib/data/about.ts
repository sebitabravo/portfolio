import type { Locale } from "@/lib/i18n"

const aboutMeData = {
  es: {
    intro: `Soy de Temuco y curso el último año de Ingeniería en Informática en INACAP. En mi práctica trabajé con React y Laravel en una plataforma que mide la huella de carbono de distintas empresas.`,
    experience: `Mi práctica en MIMASOFT combinó React, TypeScript y Laravel. En mis proyectos también trabajo con Python y Rust.`,
    personal: `También me gusta programar fuera de la web tradicional. Para Breach Protocol llevé una simulación en Rust al navegador. En ManttoAI conecté un panel de React con lecturas de sensores.`,
    signature: `Desde Temuco, Chile.`,
    interests: [
      "Arquitectura de software a escala real",
      "Machine Learning aplicado a problemas concretos",
      "TypeScript avanzado y type-safety",
      "Cloud computing & DevOps (Docker, AWS, Vercel)",
      "Clean code & testing automatizado",
    ],
    interestsTitle: "Intereses",
    // DESIGN.md §9: corrección de copy — sin "primer rol" ni autoetiqueta "Junior"; hechos intactos.
    lookingFor: `Busco un puesto de desarrollo full-stack a tiempo completo. Me interesa trabajar con React, TypeScript y APIs en Python.`,
  },
  en: {
    intro: `I'm a final-year Computer Engineering student at INACAP in Temuco, Chile. During my internship I used React and Laravel on a platform that measures corporate carbon footprints.`,
    experience: `I worked with React, TypeScript and Laravel at MIMASOFT. I also use Python and Rust in my own projects.`,
    personal: `I also enjoy working beyond traditional web applications. For Breach Protocol I brought a Rust simulation to the browser. For ManttoAI I connected sensor readings to a React dashboard.`,
    signature: `Based in Temuco, Chile.`,
    interests: [
      "Real-world software architecture",
      "Applied Machine Learning",
      "Advanced TypeScript & type-safety",
      "Cloud computing & DevOps (Docker, AWS, Vercel)",
      "Clean code & automated testing",
    ],
    interestsTitle: "Interests",
    // DESIGN.md §9: copy fix — no "first" / "Junior" self-label; facts unchanged.
    lookingFor: `I'm looking for a full-time full-stack role working with React, TypeScript and Python APIs.`,
  },
}

export function getAboutMe(locale: Locale = "es") {
  return aboutMeData[locale]
}
