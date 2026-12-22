import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"
import { getWorkExperience, personalInfo } from "../src/lib/data"

// El CV y el sitio se publican juntos: si uno cambia, el otro no puede contradecirlo.
const cv = readFileSync("cv/cv.html", "utf8").replace(/\s+/g, " ")

describe("CV source", () => {
  it("uses the same contact email as the site", () => {
    expect(cv).toContain(`mailto:${personalInfo.email}`)
  })

  it("lists every employer shown on the site", () => {
    for (const { company } of getWorkExperience("es")) expect(cv).toContain(company)
  })

  it("describes MIMASOFT with the same employment type as the site", () => {
    expect(cv).toContain(getWorkExperience("es")[0].employmentType!.toLowerCase())
  })

  it("tells site visitors that MIMASOFT was an internship", () => {
    expect(getWorkExperience("es")[0].description).toContain("práctica profesional")
    expect(getWorkExperience("en")[0].description).toContain("internship")
  })
})
