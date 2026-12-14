// Static build: content/resume.js + src/styles.css -> build/
// Usage: node scripts/build.mjs   (PDF and social image are made by scripts/assets.mjs)
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import content from '../content/resume.js'
import { renderManifest, renderPage, renderRobots, renderSitemap } from '../src/render.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, 'build')

export function buildDate() {
  const epoch = process.env.SOURCE_DATE_EPOCH
  const d = epoch ? new Date(Number(epoch) * 1000) : new Date()
  return d.toISOString().slice(0, 10)
}

export async function build() {
  const css = (await readFile(join(root, 'src/styles.css'), 'utf8')).trim()
  await rm(out, { recursive: true, force: true })
  await mkdir(out, { recursive: true })
  await cp(join(root, 'public'), out, { recursive: true })
  await writeFile(join(out, 'index.html'), renderPage(content, css))
  await writeFile(join(out, 'sitemap.xml'), renderSitemap(content, buildDate()))
  await writeFile(join(out, 'robots.txt'), renderRobots(content))
  await writeFile(join(out, 'site.webmanifest'), renderManifest(content))
  return out
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await build()
  console.log('built', out)
}
