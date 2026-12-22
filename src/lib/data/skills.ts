export const skills = {
  frontend: ["React", "Next.js", "Astro", "TypeScript", "Tailwind CSS", "Three.js"],
  backend: ["Python", "FastAPI", "Django", "NestJS", "Node.js", "PHP", "Laravel", "Rust", "REST API"],
  databases: ["PostgreSQL", "Supabase", "SQLite", "Drizzle ORM", "MySQL", "MongoDB"],
  tools: ["Docker", "Git", "Linux", "AWS", "Vercel", "Playwright", "Vitest"],
  methodologies: ["Scrum", "Agile", "Git Flow"],
}

/** One canonical list for the hero-adjacent stack signal. */
export const canonicalTechnologies = Object.freeze([...new Set(Object.values(skills).flat())])
