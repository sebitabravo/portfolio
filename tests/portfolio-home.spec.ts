import { expect, test } from "@playwright/test"

for (const [route, param] of [["/", "proyecto"], ["/en/", "project"]] as const) {
  test(`brand and title fit narrow and landscape screens on ${route}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" })
    await page.goto(route)
    await page.evaluate(() => document.fonts.ready)
    for (const viewport of [{ width: 320, height: 640 }, { width: 667, height: 375 }, { width: 1024, height: 480 }]) {
      await page.setViewportSize(viewport)
      const fits = await page.evaluate(() => {
        const brand = document.querySelector(".brand")!
        const controls = document.querySelector(".controls")!.getBoundingClientRect()
        const label = document.createRange()
        label.selectNodeContents(brand)
        const text = label.getBoundingClientRect()
        const name = document.querySelector("#name")!
        return {
          separate: text.right <= controls.left || text.bottom <= controls.top,
          readable: parseFloat(getComputedStyle(name).fontSize) >= 40,
        }
      })
      expect.soft(fits, JSON.stringify(viewport)).toEqual({ separate: true, readable: true })
    }
  })

  test(`all pinned projects have demos and shareable URLs on ${route}`, async ({ page }) => {
    await page.goto(`${route}?${param}=agrovoz`)
    const stage = page.locator(".stage")
    await expect(stage.getByRole("tab", { selected: true })).toHaveId("tab-agrovoz")
    for (const slug of ["kintumed", "nodo", "breach-protocol", "copiloto", "agrovoz", "manttoai"]) {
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
