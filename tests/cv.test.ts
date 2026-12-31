import { existsSync, readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"
import { getStageProjects } from "../src/lib/data/projects"
import { getWorkExperience, personalInfo, resumeHref } from "../src/lib/data"

// El CV y el sitio se publican juntos: si uno cambia, el otro no puede contradecirlo.
const read = (path: string) => readFileSync(path, "utf8").replace(/\s+/g, " ")
const resumes = {
  es: { html: read("cv/cv.html"), headings: ["Educación", "Experiencia", "Proyectos", "Habilidades y certificaciones"] },
  en: { html: read("cv/cv.en.html"), headings: ["Education", "Experience", "Projects", "Skills and Certifications"] },
} as const

const text = (html: string) => html.slice(html.indexOf("<body>")).replace(/<[^>]+>/g, " ")
const count = (html: string, tag: string) => html.split(`<${tag}>`).length - 1

describe.each(["es", "en"] as const)("CV source (%s)", (locale) => {
  const { html, headings } = resumes[locale]

  it("uses the same contact email as the site", () => {
    expect(html).toContain(`mailto:${personalInfo.email}`)
  })

  it("lists every employer shown on the site", () => {
    for (const { company } of getWorkExperience(locale)) expect(html).toContain(company)
  })

  it("describes MIMASOFT with the same employment type as the site", () => {
    expect(html.toLowerCase()).toContain(getWorkExperience(locale)[0].employmentType!.toLowerCase())
  })

  it("presents exactly the same selection as the home page, in the same order", () => {
    const projects = html.split(`<h2>${headings[2]}</h2>`)[1].split("<h2>")[0]
    const titles = [...projects.matchAll(/<strong>(.*?)<\/strong>/g)].map((m) => m[1])
    expect(titles).toEqual(getStageProjects(locale).map((project) => project.title))
  })

  it("keeps the standard section names, in the Harvard order", () => {
    expect([...html.matchAll(/<h2>(.*?)<\/h2>/g)].map((match) => match[1])).toEqual(headings)
  })

  // Tablas, imágenes o texto oculto rompen la lectura de un ATS o hacen que descarte el CV.
  it("has no layout or hidden content that breaks automated readers", () => {
    expect(html).not.toMatch(/<(table|img|svg|canvas)|display:\s*none|visibility:\s*hidden|font-size:\s*[01]pt/)
  })

  it("is published where the site links it", () => {
    expect(existsSync(`public${resumeHref[locale]}`)).toBe(true)
  })
})

describe("CV translations", () => {
  it("state the same English level", () => {
    expect(text(resumes.es.html)).toContain("inglés básico")
    expect(text(resumes.en.html)).toContain("basic English")
  })

  it("carry the same entries, bullets and years", () => {
    for (const tag of ["section", "li", "h2"]) expect(count(resumes.en.html, tag)).toBe(count(resumes.es.html, tag))
    const years = (html: string) => text(html).match(/\b20\d{2}\b/g)
    expect(years(resumes.en.html)).toEqual(years(resumes.es.html))
  })
})

describe("CV and site copy", () => {
  it("tells site visitors that MIMASOFT was an internship", () => {
    expect(getWorkExperience("es")[0].description).toContain("práctica profesional")
    expect(getWorkExperience("en")[0].description).toContain("internship")
  })
})
