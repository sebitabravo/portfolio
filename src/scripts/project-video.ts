// The MP4 and subtitles live outside the active DOM until the user follows
// the link. The same link opens the file directly without JavaScript.
export function stopProjectVideo(root: ParentNode): void {
  for (const video of root.querySelectorAll<HTMLVideoElement>("[data-demo] video")) {
    const poster = video.parentElement?.querySelector<HTMLAnchorElement>("[data-play]")
    video.pause()
    video.remove()
    video.removeAttribute("src")
    video.load()
    if (poster) poster.hidden = false
  }
}

export function setupProjectVideos(): void {
  for (const group of document.querySelectorAll<HTMLElement>("[data-demo]")) {
    const poster = group.querySelector<HTMLAnchorElement>("[data-play]")
    const template = group.querySelector("template")
    const message = group.querySelector<HTMLElement>('[role="status"]')
    if (!poster || !template || !message || group.dataset.bound) continue
    group.dataset.bound = "true"

    poster.addEventListener("click", (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return
      const player = template.content.querySelector("video")?.cloneNode(true) as HTMLVideoElement | undefined
      if (!player) return
      event.preventDefault()
      stopProjectVideo(document)
      message.hidden = true
      poster.hidden = true

      const close = (failed: boolean) => {
        if (!group.contains(player)) return
        const restoreFocus = document.activeElement === player
        stopProjectVideo(group)
        message.hidden = !failed
        if (restoreFocus) poster.focus({ preventScroll: true })
      }
      player.addEventListener("error", () => close(true), { once: true })
      player.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !document.fullscreenElement) close(false)
      })
      player.src = poster.href
      group.append(player)
      player.focus({ preventScroll: true })
      void player.play().catch((error: unknown) => {
        // A blocked start or a user pause should leave the native controls usable.
        if (error instanceof DOMException && ["AbortError", "NotAllowedError"].includes(error.name)) return
        close(true)
      })
    })
  }
}
