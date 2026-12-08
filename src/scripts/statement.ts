// Resolución — revelación palabra por palabra del manifiesto (.statement):
// anima solo opacity (compositor-only, sin layout/paint), observando únicamente
// cuando la sección entra al viewport vía IntersectionObserver y actualizando con rAF.
import { motion } from "./resolve"

let cleanup: (() => void) | null = null

export function setupStatement(): void {
  const section = document.querySelector<HTMLElement>("[data-statement]")
  if (!section || section.dataset.statementBound === "true") return
  section.dataset.statementBound = "true"

  teardownStatement()

  const words = Array.from(section.querySelectorAll<HTMLElement>("[data-st-word]"))
  if (words.length === 0 || !motion()) return

  section.classList.add("is-armed")

  let active = false
  let rafId = 0

  const paint = (): void => {
    rafId = 0
    const rect = section.getBoundingClientRect()
    const vh = window.innerHeight || 1
    // Empieza a iluminarse cuando el borde superior cruza 82% del viewport y completa al 30%.
    const start = vh * 0.82
    const end = vh * 0.28
    const progress = Math.min(1, Math.max(0, (start - rect.top) / Math.max(1, start - end)))
    const litCount = Math.round(progress * words.length)
    for (let i = 0; i < words.length; i++) {
      words[i].classList.toggle("on", i < litCount)
    }
  }

  const schedule = (): void => {
    if (!active || rafId) return
    rafId = window.requestAnimationFrame(paint)
  }

  const observer =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          ([entry]) => {
            active = entry.isIntersecting
            if (active) paint()
          },
          { rootMargin: "120px 0px" },
        )
      : null

  if (observer) {
    observer.observe(section)
  } else {
    active = true
  }

  paint()
  window.addEventListener("scroll", schedule, { passive: true })
  window.addEventListener("resize", schedule, { passive: true })

  cleanup = () => {
    observer?.disconnect()
    if (rafId) window.cancelAnimationFrame(rafId)
    window.removeEventListener("scroll", schedule)
    window.removeEventListener("resize", schedule)
  }
}

export function teardownStatement(): void {
  cleanup?.()
  cleanup = null
}
