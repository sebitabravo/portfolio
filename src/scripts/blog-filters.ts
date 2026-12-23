import { sound } from "./sound/engine"

export function setupBlogFilters(): void {
  const list = document.getElementById("posts")
  if (!list || list.dataset.filtersBound === "true") return
  list.dataset.filtersBound = "true"

  const chips = Array.from(document.querySelectorAll<HTMLButtonElement>(".filters .chip"))
  const rows = Array.from(list.querySelectorAll<HTMLElement>(".row"))
  const count = document.getElementById("count")

  function select(chip: HTMLButtonElement) {
    const filter = chip.dataset.f
    for (const other of chips) other.setAttribute("aria-pressed", String(other === chip))
    let visible = 0
    for (const row of rows) {
      const on =
        filter === "all" ||
        row.dataset.topic === filter ||
        (filter === "universidad" && row.hasAttribute("data-academic")) ||
        (filter === "video" && row.hasAttribute("data-video"))
      row.hidden = !on
      if (on) visible++
    }
    if (count) count.textContent = `${visible} ${count.dataset.label}`
  }

  const url = new URL(window.location.href)
  const requested = chips.find((chip) => chip.dataset.f === url.searchParams.get("tema"))
  if (requested) select(requested)

  for (const chip of chips) {
    chip.addEventListener("click", () => {
      select(chip)
      const next = new URL(window.location.href)
      if (chip.dataset.f === "all") next.searchParams.delete("tema")
      else next.searchParams.set("tema", chip.dataset.f ?? "")
      window.history.replaceState(window.history.state, "", next)
      sound.play("tick")
    })
  }
}
