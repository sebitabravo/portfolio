// Genera public/cv/Sebastian_Bravo_CV.pdf desde cv/cv.html con el Chromium de Playwright.
import { resolve } from "node:path"
import { pathToFileURL } from "node:url"
import { chromium } from "@playwright/test"

const OUTPUT = "public/cv/Sebastian_Bravo_CV.pdf"

const browser = await chromium.launch()
try {
  const page = await browser.newPage()
  await page.goto(pathToFileURL(resolve("cv/cv.html")).href)
  await page.pdf({ path: OUTPUT, preferCSSPageSize: true, printBackground: true, tagged: true })
  console.log(`CV generated: ${OUTPUT}`)
} finally {
  await browser.close()
}
