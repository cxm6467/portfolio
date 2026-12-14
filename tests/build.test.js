import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { before, describe, it } from 'node:test'
import { fileURLToPath } from 'node:url'
import { build } from '../scripts/build.mjs'
import content from '../content/resume.js'
import { inline, structuredData } from '../src/render.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
let out
let html

before(async () => {
  process.env.SOURCE_DATE_EPOCH = '1797200000' // 2026-12-13
  out = await build()
  html = readFileSync(join(out, 'index.html'), 'utf8')
})

const sourceText = () =>
  [readFileSync(join(root, 'content/resume.js'), 'utf8'), html, JSON.stringify(structuredData(content))].join('\n')

describe('page', () => {
  it('has no script elements except JSON-LD, and no analytics', () => {
    const scripts = [...html.matchAll(/<script\b([^>]*)>/g)].map((m) => m[1])
    for (const attrs of scripts) assert.match(attrs, /type="application\/ld\+json"/)
    assert.doesNotMatch(html, /google-analytics|gtag|googletagmanager|<noscript/i)
  })

  it('has no phone number or ZIP code', () => {
    const all = sourceText()
    assert.doesNotMatch(all, /\b\d{3}[-. ]\d{3}[-. ]\d{4}\b/)
    assert.doesNotMatch(all, /\b14604\b|postalCode|telephone/)
  })

  it('has no hidden text', () => {
    assert.doesNotMatch(html.replace('.skip{display:none}', ''), /display:\s*none|visibility:\s*hidden|\bhidden\b|font-size:\s*0\b/i)
    assert.doesNotMatch(html, /<meta name="keywords"/)
  })

  it('uses plain ASCII', () => {
    for (const f of ['index.html']) assert.doesNotMatch(readFileSync(join(out, f), 'utf8'), /[^\x00-\x7F]/)
    assert.doesNotMatch(readFileSync(join(root, 'content/resume.js'), 'utf8'), /[^\x00-\x7F]/)
  })

  it('shows every job and every bullet, ending 06/2025', () => {
    assert.equal(content.experience.length, 6)
    assert.match(content.experience[0].when, /06\/2025$/)
    for (const j of content.experience) {
      assert.ok(html.includes(j.role) && html.includes(j.org) && html.includes(j.when))
      for (const b of j.bullets) assert.ok(html.includes(b), b)
    }
  })

  it('lists four projects, Caboose AI first, and no acting lab line', () => {
    assert.deepEqual(
      content.projects.map((p) => p.name),
      ['Caboose AI platform', 'The agent team', 'moto-edit', 'caboose-kit'],
    )
    assert.match(html, /<article class="item proj feature"><p class="n">01<\/p><h3>Caboose AI platform/)
    assert.doesNotMatch(html, /acting lab/i)
    assert.ok(html.includes('href="https://caboose-ai.io"'))
  })

  it('keeps year counts and adds Go, Kubernetes and AI agents / MCP without them', () => {
    assert.match(html, /Node\.js <span class="y">4\+ yrs<\/span>/)
    for (const name of ['Go', 'Kubernetes', 'AI agents / MCP']) {
      const item = content.skills.flatMap((g) => g.items).find((i) => i.name === name)
      assert.ok(item && !item.years, name)
    }
  })

  it('escapes content and bold markers', () => {
    assert.equal(inline('<b>x</b> **y**'), '&lt;b&gt;x&lt;/b&gt; <b>y</b>')
  })
})

describe('metadata', () => {
  it('has valid structured data generated from the content file', () => {
    const m = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)
    const ld = JSON.parse(m[1])
    assert.equal(ld['@type'], 'Person')
    assert.equal(ld.name, content.person.name)
    assert.equal(ld.email, content.person.email)
    assert.deepEqual(ld.address, {
      '@type': 'PostalAddress',
      addressLocality: 'Rochester',
      addressRegion: 'NY',
    })
    assert.ok(ld.knowsAbout.includes('Kubernetes'))
  })

  it('points social tags at a 1200x630 image that the build makes', () => {
    assert.match(html, /og:image" content="https:\/\/chrismarasco\.io\/assets\/og\.png"/)
    assert.match(html, /og:image:width" content="1200"/)
    assert.match(html, /twitter:card" content="summary_large_image"/)
  })

  it('writes a sitemap with the real build date and only the real page', () => {
    const xml = readFileSync(join(out, 'sitemap.xml'), 'utf8')
    assert.match(xml, /<lastmod>2026-12-13<\/lastmod>/)
    assert.equal([...xml.matchAll(/<loc>/g)].length, 1)
    assert.match(readFileSync(join(out, 'robots.txt'), 'utf8'), /Sitemap: https:\/\/chrismarasco\.io\/sitemap\.xml/)
  })

  it('writes a manifest from the same content', () => {
    const man = JSON.parse(readFileSync(join(out, 'site.webmanifest'), 'utf8'))
    assert.equal(man.name, content.person.name)
  })
})

describe('links', () => {
  it('every local href and src resolves to a file in build/ (PDF and og.png come from assets.mjs)', () => {
    const made = new Set([`/${content.site.resumeFile}`, `/${content.site.ogImage}`])
    const refs = [...html.matchAll(/(?:href|src)="(\/[^"#]*)"/g)].map((m) => m[1])
    assert.ok(refs.length > 0)
    for (const ref of refs) {
      if (made.has(ref)) continue
      assert.ok(existsSync(join(out, ref)), ref)
    }
    const man = JSON.parse(readFileSync(join(out, 'site.webmanifest'), 'utf8'))
    for (const icon of man.icons) assert.ok(existsSync(join(out, icon.src)), icon.src)
  })

  it('has a resume link and mailto, github and linkedin links', () => {
    assert.ok(html.includes(`href="/${content.site.resumeFile}"`))
    assert.ok(html.includes(`mailto:${content.person.email}`))
    assert.ok(html.includes(content.person.github) && html.includes(content.person.linkedin))
  })
})
