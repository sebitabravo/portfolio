import type { CollectionEntry } from "astro:content"
import type { Locale } from "./i18n"
import { getBlogTranslationId } from "./blog-alternates"

// Index and adjacent post links must agree. Prefer the English edition when
// available, but keep the Spanish article reachable via its existing URL.
export function visibleBlogPosts(posts: CollectionEntry<"blog">[], locale: Locale) {
  return posts
    .filter((post) => {
      if (post.id === "rapido-sur-erp-mantenimiento-flotas") return false
      if (locale === "es") return post.data.locale === "es"
      return post.data.locale === "en" || !getBlogTranslationId(post, posts)
    })
    .sort((a, b) => b.data.publishDate.getTime() - a.data.publishDate.getTime() || a.id.localeCompare(b.id))
}
