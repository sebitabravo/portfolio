import type { Locale } from "@/lib/i18n"
import type { WorkExperience } from "./types"

type SharedWork = Pick<WorkExperience, "company" | "startDate" | "endDate" | "current">
type LocalizedWork = Pick<
  WorkExperience,
  "position" | "description" | "location" | "employmentType" | "skills" | "highlights" | "url"
>
type WorkEntry = SharedWork & Record<Locale, LocalizedWork>

const workEntries: WorkEntry[] = [
  {
    company: "MIMASOFT",
    startDate: new Date("2026-02-01"),
    endDate: new Date("2026-04-30"),
    current: false,
    es: {
      position: "Desarrollador Full Stack",
      description: `Hice mi práctica profesional en una plataforma SaaS de huella de carbono en producción para el sector minero e industrial. Migré módulos legacy a TanStack Query, implementé permisos granulares con guards por tenant y eliminé código sin uso para reducir el bundle. También migré la landing corporativa de HTML estático a WordPress con Docker.`,
      location: "Santiago, Chile (Remoto)",
      employmentType: "Práctica profesional",
      skills: ["React", "TypeScript", "Laravel", "TanStack Query", "Docker", "Git"],
      highlights: [
        { label: "Migración", value: "TanStack Query" },
        { label: "Control", value: "Guards por tenant" },
        { label: "Caso", value: "MU Plugin · 1.983 líneas" },
      ],
      url: "/blog/mimasoft-landing-wordpress-mu-plugin",
    },
    en: {
      position: "Full Stack Developer",
      description: `Completed my internship on a carbon footprint SaaS platform in production for the mining and industrial sector. Migrated legacy modules to TanStack Query, implemented granular permissions with tenant-based guards and removed unused code to reduce the bundle. Also moved the corporate landing page from static HTML to WordPress with Docker.`,
      location: "Santiago, Chile (Remote)",
      employmentType: "Internship",
      skills: ["React", "TypeScript", "Laravel", "TanStack Query", "Docker", "Git"],
      highlights: [
        { label: "Migration", value: "TanStack Query" },
        { label: "Control", value: "Tenant guards" },
        { label: "Case study", value: "MU Plugin · 1,983 lines" },
      ],
      url: "/en/blog/mimasoft-landing-wordpress-mu-plugin",
    },
  },
  {
    company: "Temutel",
    startDate: new Date("2022-12-01"),
    endDate: new Date("2023-02-28"),
    current: false,
    es: {
      position: "Técnico en Redes y Telecomunicaciones",
      description: `Instalación y soporte de equipos de telecomunicaciones para clientes residenciales y comerciales de Telsur: fibra óptica para más de 50 clientes.`,
      location: "Temuco, Araucanía, Chile",
      employmentType: "Contrato temporal",
      // Unlike projects.ts tags (shared tech tokens), work skills stay localized:
      // the Temutel skill names are translated copy, preserved verbatim per locale.
      skills: ["Mantenimiento de redes", "Instalación de equipos", "Configuración de routers", "Soporte técnico"],
      highlights: undefined,
      url: undefined,
    },
    en: {
      position: "Network and Telecommunications Technician",
      description: `Installed and supported telecom equipment for residential and commercial Telsur customers: fiber optic service for more than 50 customers.`,
      location: "Temuco, Araucanía, Chile",
      employmentType: "Temporary contract",
      skills: ["Network maintenance", "Equipment installation", "Router configuration", "Technical support"],
      highlights: undefined,
      url: undefined,
    },
  },
]

// Keep the existing stable per-locale arrays and avoid sharing mutable dates/skills between locales.
const workExperienceData: Record<Locale, WorkExperience[]> = {
  es: workEntries.map(({ es, en: _en, ...shared }) => ({
    ...shared,
    startDate: new Date(shared.startDate),
    endDate: shared.endDate ? new Date(shared.endDate) : shared.endDate,
    ...es,
    skills: [...es.skills],
    highlights: es.highlights?.map((highlight) => ({ ...highlight })),
  })),
  en: workEntries.map(({ en, es: _es, ...shared }) => ({
    ...shared,
    startDate: new Date(shared.startDate),
    endDate: shared.endDate ? new Date(shared.endDate) : shared.endDate,
    ...en,
    skills: [...en.skills],
    highlights: en.highlights?.map((highlight) => ({ ...highlight })),
  })),
}

export function getWorkExperience(locale: Locale = "es"): WorkExperience[] {
  return workExperienceData[locale]
}
