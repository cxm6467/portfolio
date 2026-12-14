// Writes the resume PDF and the social preview image into build/.
// Needs Playwright Chromium: npx playwright install chromium
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { chromium } from 'playwright'
import content from '../content/resume.js'
import { renderOgHtml } from '../src/render.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, 'build')

const browser = await chromium.launch()
try {
  await mkdir(join(out, 'assets'), { recursive: true })

  // PDF: the page's own print layout.
  const page = await browser.newPage()
  await page.goto(pathToFileURL(join(out, 'index.html')).href)
  await page.emulateMedia({ media: 'print' })
  await page.pdf({ path: join(out, content.site.resumeFile), preferCSSPageSize: true, printBackground: false })
  await page.close()

  // Social preview image, 1200x630.
  const og = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  await og.setContent(renderOgHtml(content))
  await writeFile(join(out, content.site.ogImage), await og.screenshot({ type: 'png' }))
  await og.close()
} finally {
  await browser.close()
}
console.log('wrote', content.site.resumeFile, 'and', content.site.ogImage)
