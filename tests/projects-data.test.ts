import { describe, expect, it } from "vitest"
import { getProjects } from "../src/lib/data"
import { getProjectScreenshot } from "../src/lib/portfolio-images"

describe("projects data", () => {
  it("keeps Spanish and English project slugs aligned", () => {
    const spanishSlugs = getProjects("es")
      .map((project) => project.slug)
      .sort()
    const englishSlugs = getProjects("en")
      .map((project) => project.slug)
      .sort()

    expect(englishSlugs).toEqual(spanishSlugs)
  })

  it("keeps every shared project fact aligned while preserving localized blog slugs", () => {
    const spanish = getProjects("es")
    const english = getProjects("en")
    const sharedFacts = (project: (typeof spanish)[number]) => ({
      slug: project.slug,
      tags: project.tags,
      featured: project.featured,
      status: project.status,
      publishDate: project.publishDate.toISOString(),
      githubUrl: project.githubUrl,
      liveUrl: project.liveUrl,
      order: project.order,
    })

    expect(english.map(sharedFacts)).toEqual(spanish.map(sharedFacts))
    expect(spanish.map((project) => [project.slug, project.blogSlug])).toEqual([
      ["kintumed", "kintumed-arquitectura-hexagonal-pwa-offline"],
      ["nodo", "nodo-ecommerce-flow-dropshipping-chile"],
      ["breach-protocol", "breach-protocol-rust-wasm-replay-60hz"],
      ["copiloto", "copiloto-recepcion-hotel-ia-local"],
      ["agrovoz", "agrovoz-demo-consultas"],
      ["wenuke", "wenuke-asistente-climatico-whatsapp"],
      ["vulcania", "vulcania-monitoreo-volcanico-comunitario"],
      ["manttoai", "manttoai-ml-iot-random-forest"],
      ["rapido-sur", "rapido-sur-erp-mantenimiento-flotas"],
    ])
    expect(english.map((project) => [project.slug, project.blogSlug])).toEqual([
      ["kintumed", "kintumed-arquitectura-hexagonal-pwa-offline-en"],
      ["nodo", "nodo-ecommerce-flow-dropshipping-chile-en"],
      ["breach-protocol", "breach-protocol-rust-wasm-replay-60hz-en"],
      ["copiloto", "copiloto-recepcion-hotel-ia-local-en"],
      ["agrovoz", "agrovoz-demo-consultas-en"],
      ["wenuke", "wenuke-asistente-climatico-whatsapp"],
      ["vulcania", "vulcania-monitoreo-volcanico-comunitario-en"],
      ["manttoai", "manttoai-ml-iot-random-forest-en"],
      ["rapido-sur", "rapido-sur-erp-mantenimiento-flotas"],
    ])
    expect(spanish.map((project) => project.slug).sort()).toEqual([
      "agrovoz",
      "breach-protocol",
      "copiloto",
      "kintumed",
      "manttoai",
      "nodo",
      "rapido-sur",
      "vulcania",
      "wenuke",
    ])
    expect(spanish.slice().sort((a, b) => a.order - b.order).map((project) => project.slug)).toEqual([
      "kintumed",
      "nodo",
      "breach-protocol",
      "copiloto",
      "agrovoz",
      "wenuke",
      "vulcania",
      "manttoai",
      "rapido-sur",
    ])
  })

  it("keeps descriptions and translated metrics locale-specific for matching projects", () => {
    const spanish = getProjects("es")
    const englishBySlug = new Map(getProjects("en").map((project) => [project.slug, project]))

    for (const project of spanish) {
      const translation = englishBySlug.get(project.slug)
      expect(translation, `Missing English project for ${project.slug}`).toBeDefined()
      expect(translation?.description).not.toBe(project.description)
      expect(translation?.metrics?.map((metric) => metric.label)).not.toEqual(
        project.metrics?.map((metric) => metric.label),
      )
    }

    expect(spanish.find((project) => project.slug === "manttoai")?.metrics).toContainEqual({
      label: "Lecturas sintéticas", value: "12.000",
    })
    expect(englishBySlug.get("manttoai")?.metrics).toContainEqual({
      label: "Synthetic readings", value: "12,000",
    })
  })

  it("keeps the featured project's available links on HTTPS", () => {
    const featuredProjects = getProjects("es").filter((project) => project.featured)

    expect(featuredProjects).toHaveLength(1)

    for (const project of featuredProjects) {
      const links = [project.githubUrl, project.liveUrl].filter(
        (value): value is string => Boolean(value),
      )

      expect(links.length).toBeGreaterThan(0)

      for (const link of links) {
        expect(link.startsWith("https://")).toBe(true)
      }
    }
  })

  it("registers a local screenshot for every project slug in both locales", () => {
    for (const locale of ["es", "en"] as const) {
      for (const { slug } of getProjects(locale)) {
        expect(getProjectScreenshot(slug), `Missing screenshot for ${slug} (${locale})`).toBeDefined()
      }
    }
    expect(getProjectScreenshot("not-a-project")).toBeUndefined()
  })
})
