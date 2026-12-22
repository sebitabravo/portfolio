import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"

type HeaderRule = { source: string; headers: Array<{ key: string; value: string }> }
const { headers } = JSON.parse(readFileSync("vercel.json", "utf8")) as { headers: HeaderRule[] }

// El CV vive en una URL fija que se comparte (LinkedIn, correos): si la caché la marca
// como inmutable, Cloudflare y los navegadores siguen entregando la versión vieja.
describe("CV cache policy", () => {
  it("revalidates the resume instead of caching it as immutable", () => {
    const cacheControl = headers
      .filter((rule) => new RegExp(`^${rule.source}$`).test("/cv/Sebastian_Bravo_CV.pdf"))
      .flatMap((rule) => rule.headers)
      .filter((header) => header.key.toLowerCase() === "cache-control")
      .map((header) => header.value)

    expect(cacheControl).toHaveLength(1)
    expect(cacheControl[0]).not.toContain("immutable")
    expect(cacheControl[0]).toContain("must-revalidate")
  })
})
