import type { Locale } from "@/lib/i18n"

export const personalInfo = {
  name: "Sebastián Bravo",
  // Nombre display del hero (h1 y contacto): con tilde, como lo escribe el diseño (§2).
  displayName: "Sebastián Bravo",
  title: "Full-Stack Developer",
  description:
    "Desarrollador Full-Stack. Construyo plataformas web completas con React, TypeScript, Python y PostgreSQL, del modelo de datos al despliegue.",
  descriptionEn:
    "Full-Stack Developer. I build complete web platforms with React, TypeScript, Python and PostgreSQL, from data model to deployment.",
  email: "sebitabravocontacto@gmail.com",
  location: "Chile",
  available: true,
}

/** Un CV por idioma. Cloudflare guardó `Sebastian_Bravo_CV.pdf` como inmutable: esa URL redirige acá (vercel.json). */
export const resumeHref: Record<Locale, string> = {
  es: "/cv/Sebastian_Bravo_CV_ES.pdf",
  en: "/cv/Sebastian_Bravo_Resume.pdf",
}

export const social = {
  github: "https://github.com/sebitabravo",
  linkedin: "https://linkedin.com/in/sebitabravo",
}
