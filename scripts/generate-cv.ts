// Genera los PDF de public/cv/ desde cv/*.html con el Chromium de Playwright.
import { resolve } from "node:path"
import { pathToFileURL } from "node:url"
import { chromium } from "@playwright/test"

const RESUMES = [
  { source: "cv/cv.html", output: "public/cv/Sebastian_Bravo_CV_ES.pdf" },
  { source: "cv/cv.en.html", output: "public/cv/Sebastian_Bravo_Resume.pdf" },
]

// Ancho del texto en px CSS: carta (816) menos los márgenes laterales de 16 mm de cv.css.
const TEXT_WIDTH = Math.floor(816 - (2 * 16 * 96) / 25.4)

const browser = await chromium.launch()
try {
  for (const { source, output } of RESUMES) {
    const page = await browser.newPage({ viewport: { width: TEXT_WIDTH, height: 1056 } })
    await page.goto(pathToFileURL(resolve(source)).href)
    // Entre el cargo y la fecha hay un hueco que varios lectores toman por otra columna y separan las fechas.
    // Relleno con espacios reales, la línea se ve igual y se extrae entera.
    await page.evaluate(() => {
      for (const row of document.querySelectorAll<HTMLElement>(".row")) {
        const [left, right] = [...row.children].map((node) => node.getBoundingClientRect())
        const filler = document.createElement("span")
        filler.style.whiteSpace = "pre"
        filler.textContent = " "
        row.insertBefore(filler, row.lastElementChild)
        const width = filler.getBoundingClientRect().width
        filler.textContent = " ".repeat(Math.max(1, Math.floor((right.left - left.right) / width) - 1))
      }
    })
    await page.pdf({ path: output, preferCSSPageSize: true, printBackground: true, tagged: true })
    await page.close()
    console.log(`CV generated: ${output}`)
  }
} finally {
  await browser.close()
}
