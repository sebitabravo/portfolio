// Resolución — chips del filtro y contador role="status" del índice del blog (S2, B4). Los
// chips son la taxonomía de temas de src/lib/blog-topics.ts más las dos colecciones y "todos": siete chips por
// índice. El render de servidor pega la etiqueta con la cifra cuando quedan en líneas
// separadas (Astro colapsa el whitespace con salto de línea): "ia y datos7". Contrato: chip
// y contador llevan un espacio explícito entre etiqueta y cifra, al cargar y tras filtrar
// (el contador lo reescribe blog-filters con `${visible} ${countLabel}`).
import { expect, test } from "@playwright/test"

const CHIP_PATTERN: Record<string, RegExp> = {
  "/blog/": /^(todos|universidad|con video|web|ia y datos|apps|infra) \d+$/,
  "/en/blog/": /^(all|university|with video|web|ai & data|apps|infra) \d+$/,
}

for (const [route, chipPattern] of Object.entries(CHIP_PATTERN)) {
  const countPattern = route === "/blog/" ? /^\d+ artículos$/ : /^\d+ articles$/

  test(`chips y contador con espacio explícito: ${route}`, async ({ page }) => {
    await page.goto(route)
    const chips = page.locator(".filters .chip")
    await expect(chips).toHaveCount(7)

    for (const chip of await chips.all()) {
      await expect(chip).toHaveText(chipPattern)
    }
    await expect(page.locator("#count")).toHaveText(countPattern)

    // Tras filtrar, el contador reescrito por JS conserva etiqueta y cifra separadas.
    await chips.nth(1).click()
    await expect(page.locator("#count")).toHaveText(countPattern)
  })
}

for (const route of ["/blog/", "/en/blog/"]) {
  test(`las colecciones conservan el filtro al recargar en ${route}`, async ({ page }) => {
    await page.goto(route + "?tema=universidad&origen=cv")
    const rows = page.locator("#posts .row:visible")
    await expect(page.locator('[data-f="universidad"]')).toHaveAttribute("aria-pressed", "true")
    await expect(rows.filter({ hasText: "talla 42" })).toHaveCount(1)
    await expect(rows.filter({ hasText: "PySpark" }).first()).toBeVisible()
    await expect(page.locator("#posts .row:visible:not([data-academic])")).toHaveCount(0)
    await page.locator('[data-f="video"]').click()
    await expect(rows).toHaveCount(8)
    await page.reload()
    await expect(rows).toHaveCount(8)
    await expect(page.locator("#posts .row:visible:not([data-video])")).toHaveCount(0)
    await page.locator('[data-f="all"]').click()
    expect(new URL(page.url()).search).toBe("?origen=cv")
  })
}
