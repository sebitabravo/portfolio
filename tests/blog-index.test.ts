import { expect, it } from "vitest"
import { visibleBlogPosts } from "../src/lib/blog-index"
import type { CollectionEntry } from "astro:content"

it("selects a single entry per translation and preserves the academic fallback", () => {
  const post = (id: string, locale: string, day: number, translationKey?: string) =>
    ({ id, data: { locale, publishDate: new Date(2026, 11, day), translationKey } }) as CollectionEntry<"blog">
  const posts = [
    post("nota", "es", 3),
    post("agrovoz", "es", 4, "agrovoz"),
    post("agrovoz-en", "en", 4, "agrovoz"),
    post("rapido-sur-erp-mantenimiento-flotas", "es", 5),
    post("datos", "es", 3),
  ]
  expect(visibleBlogPosts(posts, "en").map((p) => p.id)).toEqual(["agrovoz-en", "datos", "nota"])
  expect(visibleBlogPosts(posts, "es").map((p) => p.id)).toEqual(["agrovoz", "datos", "nota"])
})
