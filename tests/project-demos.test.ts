import { readFileSync, statSync } from "node:fs"
import { describe, expect, it } from "vitest"
import { getStageProjects } from "../src/lib/data/projects"
import { projectDemo } from "../src/lib/project-demos"

describe("project demos", () => {
  it("keeps the same complete set of playable files in both languages", () => {
    const slugs = getStageProjects("es").map((project) => project.slug)
    expect(slugs).toEqual(getStageProjects("en").map((project) => project.slug))
    expect(slugs).toHaveLength(8)
    for (const slug of slugs) {
      const demo = projectDemo(slug)!
      expect(demo.duration).toMatch(/^\d+:\d\d$/)
      const video = new URL(`../public${demo.path}.mp4`, import.meta.url)
      const data = readFileSync(video)
      expect(statSync(video).size).toBeLessThan(12 * 1024 * 1024)
      expect(data.subarray(4, 8).toString()).toBe("ftyp")
      expect(data.indexOf("moov")).toBeGreaterThan(0)
      expect(data.indexOf("moov")).toBeLessThan(data.indexOf("mdat"))
      for (const locale of ["es", "en"]) {
        const captions = readFileSync(new URL(`../public${demo.path}.${locale}.vtt`, import.meta.url), "utf8")
        expect(captions).toMatch(/^WEBVTT\s+\d+:.+ --> /)
      }
    }
  })
  it("leaves articles without a demo untouched", () => {
    for (const key of [undefined, "missing", "__proto__", "constructor"]) expect(projectDemo(key)).toBeUndefined()
  })
})
