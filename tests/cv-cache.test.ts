import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"
import { resumeHref } from "../src/lib/data"

type HeaderRule = { source: string; headers: Array<{ key: string; value: string }> }
type Redirect = { source: string; destination: string; permanent: boolean }
const { headers, redirects } = JSON.parse(readFileSync("vercel.json", "utf8")) as {
  headers: HeaderRule[]
  redirects: Redirect[]
}

// El CV vive en una URL fija que se comparte (LinkedIn, correos): si la caché la marca
// como inmutable, Cloudflare y los navegadores siguen entregando la versión vieja.
describe("CV cache policy", () => {
  it.each(Object.values(resumeHref))("revalidates %s instead of caching it as immutable", (href) => {
    const cacheControl = headers
      .filter((rule) => new RegExp(`^${rule.source}$`).test(href))
      .flatMap((rule) => rule.headers)
      .filter((header) => header.key.toLowerCase() === "cache-control")
      .map((header) => header.value)

    expect(cacheControl).toHaveLength(1)
    expect(cacheControl[0]).not.toContain("immutable")
    expect(cacheControl[0]).toContain("must-revalidate")
  })

  it("sends the old shared URL to the current Spanish resume", () => {
    expect(redirects).toContainEqual({
      source: "/cv/Sebastian_Bravo_CV.pdf",
      destination: resumeHref.es,
      permanent: false,
    })
  })
})
