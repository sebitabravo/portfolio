import { expect, test } from "@playwright/test"

test("visiting every tab makes no video or subtitle requests", async ({ page }) => {
  const requests: string[] = []
  page.on("request", (req) => {
    if (/\.(?:mp4|vtt)($|\?)/.test(req.url())) requests.push(req.url())
  })
  await page.goto("/")
  const tabs = page.locator(".stage [role=tab]")
  await expect(tabs).toHaveCount(4)
  for (const tab of await tabs.all()) {
    await tab.click()
    const active = page.locator(".stage [role=tabpanel]:visible")
    const poster = active.locator("[data-play]")
    await expect(poster).toHaveAttribute("href", `/demos/${await tab.getAttribute("data-slug")}.mp4`)
    await expect(poster).toHaveAccessibleName(/Reproducir demo/)
  }
  await expect(page.locator("video")).toHaveCount(0)
  expect(requests).toEqual([])
})

test("the player keeps the poster size and stops when the tab changes", async ({ page }) => {
  await page.goto("/en/?project=agrovoz")
  const shot = page.locator("#panel-agrovoz .shot")
  const poster = shot.locator("[data-play]")
  await poster.focus()
  const before = await shot.boundingBox()
  await poster.press("Enter")
  const player = shot.locator("video")
  await expect(player).toHaveAttribute("controls", "")
  await expect(player.locator("track[default]")).toHaveAttribute("srclang", "en")
  await expect.poll(() => player.evaluate((el: HTMLVideoElement) => el.currentTime)).toBeGreaterThan(0)
  expect((await shot.boundingBox())?.height).toEqual(before?.height)
  await page.locator("#tab-breach-protocol").click()
  await expect(page.locator("video")).toHaveCount(0)
  await page.locator("#tab-agrovoz").click()
  await expect(poster).toBeVisible()
})

test("a failed video request offers a retry and a direct link", async ({ page }) => {
  await page.route("**/demos/kintumed.mp4", (route) => route.fulfill({ status: 404, body: "" }))
  await page.goto("/")
  const group = page.locator("#panel-kintumed [data-demo]")
  await group.locator("[data-play]").click()
  await expect(group.locator('[role="status"] a')).toHaveAttribute("href", "/demos/kintumed.mp4")
  await expect(group.locator("[data-play]")).toBeVisible()
})

test("the play icon stays centered on the homepage and in the article", async ({ page }) => {
  for (const route of ["/?proyecto=agrovoz", "/blog/agrovoz-demo-consultas/"]) {
    await page.goto(route)
    for (const width of [320, 1366]) {
      await page.setViewportSize({ width, height: 800 })
      const offset = await page.locator("[data-play]:visible").evaluate((el) => {
        const box = el.getBoundingClientRect()
        const icon = el.querySelector(".play")!.getBoundingClientRect()
        return Math.max(
          Math.abs((icon.left + icon.right - box.left - box.right) / 2),
          Math.abs((icon.top + icon.bottom - box.top - box.bottom) / 2),
        )
      })
      expect(offset).toBeLessThan(1)
    }
  }
})
