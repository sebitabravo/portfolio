// Resolución — datos del hub de enlaces (/links, §12 de DESIGN.md). Toda la copy del hub
// vive acá y no enterrada en el markup; cada línea de las descargas de YouTube lleva la URL
// completa porque YouTube solo auto-enlaza direcciones enteras. UTM/ref se omiten a propósito.
import type { UiIconName } from "@/lib/glyphs/ui"
import type { Locale } from "@/lib/i18n"
import { personalInfo } from "./personal"

export interface HubLink {
  title: string
  description: string
  action: string
  icon: UiIconName
  href: string
  display: string
  featured?: boolean
  download?: boolean
  external?: boolean
}

export interface HubCopyBlock {
  id: string
  label: string
  button: string
  variant: "primary" | "sm"
  content: string
}

export interface HubCopy {
  metaTitle: string
  metaDescription: string
  role: string
  lead: string
  linksHeading: string
  links: HubLink[]
  emailTitle: string
  emailAction: string
  emailAria: string
  emailCopied: string
  emailFailed: string
  toolsSummary: string
  youtubeHeading: string
  youtubeNote: string
  blocks: HubCopyBlock[]
  textCopied: string
  previewHeading: string
  previewAlt: string
}

const EMAIL = personalInfo.email
const BASE = "https://sebita.dev"
const YOUTUBE = "https://www.youtube.com/@sebitabravo"
const SBRAVO = "https://sbravo.app"
const GITHUB = "https://github.com/sebitabravo"
const LINKEDIN = "https://linkedin.com/in/sebitabravo"
const CV = "/cv/Sebastian_Bravo_CV.pdf"
const PROJECTS: Record<Locale, string> = { es: `${BASE}/#proyectos`, en: `${BASE}/en/#projects` }

const lk = (
  title: string,
  description: string,
  action: string,
  icon: UiIconName,
  href: string,
  display: string,
  flags?: Pick<HubLink, "featured" | "download" | "external">,
): HubLink => ({ title, description, action, icon, href, display, ...flags })

export const hubContent: Record<Locale, HubCopy> = {
  es: {
    metaTitle: "Links — Sebastián Bravo",
    metaDescription: "Portafolio, proyectos, herramientas, blog, GitHub y LinkedIn de Sebastián Bravo.",
    role: "desarrollador full-stack",
    lead: "Plataformas web completas, del front-end al despliegue, con IA y sistemas donde resuelven un problema real.",
    linksHeading: "Enlaces principales",
    links: [
      lk("portafolio", "Sitio principal, trayectoria y stack completo", "Ver sitio", "world", BASE, "sebita.dev", {
        featured: true,
      }),
      lk(
        "proyectos",
        "Kintumed, NODO, Breach Protocol, IA e IoT",
        "Explorar",
        "terminal-2",
        PROJECTS.es,
        "sebita.dev/#proyectos",
        {
          featured: true,
        },
      ),
      lk("sbravo.app", "Catálogo de herramientas gratuitas que construyo", "Abrir", "box", SBRAVO, "sbravo.app", {
        external: true,
      }),
      lk(
        "blog",
        "Artículos técnicos y casos de estudio reales",
        "Leer",
        "file-text",
        `${BASE}/blog`,
        "sebita.dev/blog",
      ),
      lk("cv", "Currículum actualizado en formato PDF", "Descargar", "download", CV, "descargar pdf", {
        download: true,
      }),
      lk(
        "github",
        "Repositorios, código fuente y experimentos",
        "Ver código",
        "brand-github",
        GITHUB,
        "github.com/sebitabravo",
        {
          external: true,
        },
      ),
      lk(
        "linkedin",
        "Experiencia profesional y red de contacto",
        "Conectar",
        "brand-linkedin",
        LINKEDIN,
        "linkedin.com/in/sebitabravo",
        {
          external: true,
        },
      ),
      lk(
        "youtube",
        "Videos, demos y proyectos de desarrollo",
        "Ver canal",
        "brand-youtube",
        YOUTUBE,
        "youtube.com/@sebitabravo",
        {
          external: true,
        },
      ),
    ],
    emailTitle: "email",
    emailAction: "Copiar email",
    emailAria: `Copiar email ${EMAIL}`,
    emailCopied: "copiado",
    emailFailed: "reintentar",
    toolsSummary: "para youtube y vista previa al compartir",
    youtubeHeading: "para youtube",
    youtubeNote:
      "Texto plano listo para pegar en la descripción de un video. YouTube convierte las URL completas en enlaces; por eso cada línea lleva la dirección entera.",
    textCopied: "Texto copiado",
    blocks: [
      {
        id: "blk-full",
        label: "descripción completa",
        button: "copiar descripción",
        variant: "primary",
        content: [
          "Sebastián Bravo, desarrollador full-stack",
          "",
          `portafolio: ${BASE}`,
          `proyectos: ${PROJECTS.es}`,
          `herramientas: ${SBRAVO}`,
          `blog: ${BASE}/blog`,
          `github: ${GITHUB}`,
          `linkedin: ${LINKEDIN}`,
          `youtube: ${YOUTUBE}`,
          `contacto: ${EMAIL}`,
        ].join("\n"),
      },
      {
        id: "blk-short",
        label: "una línea (comentario fijado)",
        button: "copiar línea",
        variant: "sm",
        content: `Más en ${BASE} | GitHub ${GITHUB}`,
      },
    ],
    previewHeading: "vista previa al compartir",
    previewAlt: "Tarjeta social de sebita.dev/links",
  },
  en: {
    metaTitle: "Links — Sebastián Bravo",
    metaDescription: "Portfolio, projects, tools, blog, GitHub and LinkedIn by Sebastián Bravo.",
    role: "Full-Stack Developer",
    lead: "Complete web platforms, from front-end to deployment, with AI and systems where they solve real problems.",
    linksHeading: "Main links",
    links: [
      lk(
        "portfolio",
        "Main site, background, and full tech stack",
        "Visit site",
        "world",
        `${BASE}/en/`,
        "sebita.dev/en/",
        {
          featured: true,
        },
      ),
      lk(
        "projects",
        "Kintumed, NODO, Breach Protocol, AI & IoT",
        "Explore",
        "terminal-2",
        PROJECTS.en,
        "sebita.dev/en/#projects",
        {
          featured: true,
        },
      ),
      lk("sbravo.app", "Catalog of free software tools I build", "Open", "box", `${SBRAVO}/en/`, "sbravo.app/en/", {
        external: true,
      }),
      lk(
        "blog",
        "Technical articles and real-world case studies",
        "Read",
        "file-text",
        `${BASE}/en/blog`,
        "sebita.dev/en/blog",
      ),
      lk("cv", "Up-to-date resume ready to download (PDF)", "Download", "download", CV, "download pdf", {
        download: true,
      }),
      lk(
        "github",
        "Repositories, source code, and experiments",
        "View code",
        "brand-github",
        GITHUB,
        "github.com/sebitabravo",
        {
          external: true,
        },
      ),
      lk(
        "linkedin",
        "Work history and professional network",
        "Connect",
        "brand-linkedin",
        LINKEDIN,
        "linkedin.com/in/sebitabravo",
        {
          external: true,
        },
      ),
      lk(
        "youtube",
        "Videos, demos, and software builds",
        "Watch",
        "brand-youtube",
        YOUTUBE,
        "youtube.com/@sebitabravo",
        {
          external: true,
        },
      ),
    ],
    emailTitle: "email",
    emailAction: "Copy email",
    emailAria: `Copy email ${EMAIL}`,
    emailCopied: "copied",
    emailFailed: "retry",
    toolsSummary: "for youtube and share preview",
    youtubeHeading: "for youtube",
    youtubeNote:
      "Plain text ready to paste into a video description. YouTube turns full URLs into links; that is why every line carries the whole address.",
    textCopied: "Text copied",
    blocks: [
      {
        id: "blk-full",
        label: "full description",
        button: "copy description",
        variant: "primary",
        content: [
          "Sebastián Bravo, full-stack developer",
          "",
          `portfolio: ${BASE}/en/`,
          `projects: ${PROJECTS.en}`,
          `tools: ${SBRAVO}/en/`,
          `blog: ${BASE}/en/blog`,
          `github: ${GITHUB}`,
          `linkedin: ${LINKEDIN}`,
          `youtube: ${YOUTUBE}`,
          `contact: ${EMAIL}`,
        ].join("\n"),
      },
      {
        id: "blk-short",
        label: "one line (pinned comment)",
        button: "copy line",
        variant: "sm",
        content: `More at ${BASE} | GitHub ${GITHUB}`,
      },
    ],
    previewHeading: "share preview",
    previewAlt: "Social card for sebita.dev/en/links",
  },
}
