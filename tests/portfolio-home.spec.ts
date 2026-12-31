import { expect, test } from "@playwright/test"

for (const [route, param] of [["/", "proyecto"], ["/en/", "project"]] as const) {
  test(`brand and title fit narrow and landscape screens on ${route}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" })
    await page.goto(route)
    await page.evaluate(() => document.fonts.ready)
    await expect(page.locator(".brand")).toHaveAccessibleName(/Sebastián Bravo/i)
    await expect(page.locator(".lang a")).toHaveCount(2)
    for (const viewport of [{ width: 320, height: 640 }, { width: 667, height: 375 }, { width: 1024, height: 480 }]) {
      await page.setViewportSize(viewport)
      const fits = await page.evaluate(() => {
        const brand = document.querySelector(".brand")!
        const controlsLinks = document.querySelectorAll<HTMLElement>(".lang a")
        const controls = document.querySelector(".controls")!.getBoundingClientRect()
        const label = document.createRange()
        label.selectNodeContents(brand)
        const text = label.getBoundingClientRect()
        const name = document.querySelector("#name")!
        return {
          usable: [...controlsLinks].every((link) => link.offsetWidth >= 24 && link.offsetHeight >= 24),
          separate: text.right <= controls.left || text.bottom <= controls.top,
          readable: parseFloat(getComputedStyle(name).fontSize) >= 40,
        }
      })
      expect.soft(fits, JSON.stringify(viewport)).toEqual({ usable: true, separate: true, readable: true })
    }
  })

  test(`old project links open their article and video on ${route}`, async ({ page }) => {
    const archived = {
      nodo: "nodo-ecommerce-flow-dropshipping-chile",
      copiloto: "copiloto-recepcion-hotel-ia-local",
      wenuke: "wenuke-asistente-climatico-whatsapp",
      vulcania: "vulcania-monitoreo-volcanico-comunitario",
    }
    for (const [slug, id] of Object.entries(archived)) {
      const suffix = route === "/en/" && slug !== "wenuke" ? "-en" : ""
      await page.goto(`${route}?${param}=${slug}`, { waitUntil: "commit" })
      await expect(page).toHaveURL(new RegExp(`${route}blog/${id}${suffix}/?$`))
      await expect(page.locator("article [data-play]")).toHaveAttribute("href", `/demos/${slug}.mp4`)
    }
    await page.goto(`${route}?${param}=constructor`)
    await expect(page.getByRole("tab", { selected: true })).toHaveId("tab-kintumed")
  })

  test(`all selected projects have demos and shareable URLs on ${route}`, async ({ page }) => {
    await page.goto(`${route}?${param}=agrovoz`)
    const stage = page.locator(".stage")
    await expect(stage.getByRole("tab", { selected: true })).toHaveId("tab-agrovoz")
    const selected = ["kintumed", "agrovoz", "breach-protocol", "manttoai"]
    await expect(stage.getByRole("tab")).toHaveCount(selected.length)
    expect(await stage.getByRole("tab").evaluateAll((tabs) => tabs.map((tab) => tab.getAttribute("data-slug")))).toEqual(selected)
    for (const slug of selected) {
      const panel = stage.locator(`#panel-${slug}`)
      await expect(panel.locator('.panel-links a[href^="https://github.com/sebitabravo/"]')).toHaveCount(1)
      await expect(panel.locator('.panel-links a[href^="https://"]:not([href^="https://github.com/"])')).toHaveCount(1)
    }
    await page.locator("#tab-agrovoz").focus()
    await page.keyboard.press("ArrowRight")
    const next = await stage.getByRole("tab", { selected: true }).getAttribute("data-slug")
    expect(new URL(page.url()).searchParams.get(param)).toBe(next)
    await page.reload()
    await expect(stage.getByRole("tab", { selected: true })).toHaveAttribute("data-slug", next!)
  })
}

for (const { width, image } of [
  { width: 412, image: "/temuco-small.webp" },
  { width: 1440, image: "/temuco.webp" },
]) {
  test.describe(`hero image at ${width}px`, () => {
    test.use({ viewport: { width, height: 823 }, deviceScaleFactor: 2 })

    test("requests only the matching cover at high priority", async ({ page }) => {
      const covers: string[] = []
      page.on("request", (request) => {
        const path = new URL(request.url()).pathname
        if (path === "/temuco.webp" || path === "/temuco-small.webp") covers.push(path)
      })
      await page.goto("/")
      const hero = page.locator("img.hero-art")
      await hero.evaluate((img: HTMLImageElement) => img.decode())
      expect(covers).toEqual([image])
      await expect(hero).toHaveAttribute("fetchpriority", "high")
    })
  })
}
