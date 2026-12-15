// Pure functions: content in, strings out. No file or network access here.

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }

export function esc(value) {
  return String(value).replace(/[&<>"']/g, (c) => ESC[c])
}

// Escape first, then turn **text** into bold.
export function inline(value) {
  return esc(value).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
}

export function absoluteUrl(content, path) {
  return new URL(path, content.site.url).href
}

export function renderSkills(skills) {
  return skills
    .map((g) => {
      const items = g.items
        .map((i) => esc(i.name) + (i.years ? ` <span class="y">${esc(i.years)}</span>` : ''))
        .join(' &middot; ')
      return `<div><dt>${esc(g.group)}</dt><dd>${items}</dd></div>`
    })
    .join('\n')
}

export function renderProjects(projects) {
  return projects
    .map((p, i) => {
      const n = String(i + 1).padStart(2, '0')
      const cls = i === 0 ? 'item proj feature' : 'item proj'
      const link = p.link
        ? `<p><a href="${esc(p.link.href)}">${esc(p.link.label)}</a></p>`
        : ''
      return (
        `<article class="${cls}"><p class="n">${n}</p><h3>${esc(p.name)}</h3>` +
        `<p>${esc(p.text)}</p><p class="stack">${esc(p.stack)}</p>${link}</article>`
      )
    })
    .join('\n')
}

export function renderExperience(jobs) {
  return jobs
    .map((j) => {
      const bullets = j.bullets.map((b) => `<li>${esc(b)}</li>`).join('')
      return (
        `<article class="item"><p class="when">${esc(j.when)}</p><div>` +
        `<h3>${esc(j.role)}, ${esc(j.org)}</h3><ul>${bullets}</ul></div></article>`
      )
    })
    .join('\n')
}

export function structuredData(content) {
  const { person, site } = content
  const skillNames = content.skills.flatMap((g) => g.items.map((i) => i.name))
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: person.name,
    jobTitle: person.headline,
    description: person.summary,
    url: site.url,
    image: absoluteUrl(content, site.ogImage),
    email: person.email,
    sameAs: [person.github, person.linkedin],
    address: {
      '@type': 'PostalAddress',
      addressLocality: person.city,
      addressRegion: person.region,
    },
    knowsAbout: skillNames,
    alumniOf: content.alumniOf.map((name) => ({ '@type': 'EducationalOrganization', name })),
  }
}

export function renderPage(content, css) {
  const { site, person } = content
  const ogImage = absoluteUrl(content, site.ogImage)
  // "<" is escaped so the JSON can never close the script element.
  const ld = JSON.stringify(structuredData(content)).replace(/</g, '\\u003c')
  return `<!doctype html>
<html lang="${esc(site.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(site.title)}</title>
<meta name="description" content="${esc(person.headline)}. ${esc(person.summary)}">
<meta name="author" content="${esc(person.name)}">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="${esc(site.themeColor)}">
<link rel="canonical" href="${esc(site.url)}">
<link rel="icon" type="image/svg+xml" href="/${esc(site.icon)}">
<link rel="icon" type="image/png" sizes="32x32" href="/assets/logos/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/assets/logos/favicon-16x16.png">
<link rel="apple-touch-icon" sizes="180x180" href="/assets/logos/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta property="og:type" content="website">
<meta property="og:url" content="${esc(site.url)}">
<meta property="og:title" content="${esc(site.title)}">
<meta property="og:description" content="${esc(person.headline)}">
<meta property="og:image" content="${esc(ogImage)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(site.title)}">
<meta name="twitter:description" content="${esc(person.headline)}">
<meta name="twitter:image" content="${esc(ogImage)}">
<script type="application/ld+json">${ld}</script>
<style>
${css}
</style>
</head>
<body><a class="skip" href="#exp">Skip to experience</a><div class="page">
<header><h1>${esc(person.name)}</h1><p class="headline">${esc(person.headline)}</p>
<ul class="links"><li><a href="mailto:${esc(person.email)}">${esc(person.email)}</a></li><li><a href="${esc(person.github)}">github</a></li><li><a href="${esc(person.linkedin)}">linkedin</a></li><li class="loc">${esc(person.city)}, ${esc(person.region)}</li><li><a href="/${esc(site.resumeFile)}" download="Christopher_Marasco_Resume.pdf">resume.pdf</a></li></ul>
<p class="lead">${esc(person.summary)}</p></header>

<section class="blk" aria-labelledby="h-pr"><h2 id="h-pr">Projects</h2><div>
${renderProjects(content.projects)}
</div></section>

<section class="blk" id="exp" aria-labelledby="h-ex"><h2 id="h-ex">Experience</h2><div>
${renderExperience(content.experience)}
</div></section>

<section class="blk" aria-labelledby="h-sk"><h2 id="h-sk">Skills</h2><dl class="dl">
${renderSkills(content.skills)}
</dl></section>

<section class="blk also" aria-labelledby="h-ed"><h2 id="h-ed">Education</h2><div>
${content.education.map((e) => `<p>${inline(e)}</p>`).join('\n')}
</div></section>
</div></body></html>
`
}

export function renderSitemap(content, isoDate) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${esc(content.site.url)}</loc>
    <lastmod>${isoDate}</lastmod>
  </url>
</urlset>
`
}

export function renderRobots(content) {
  return `User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl(content, 'sitemap.xml')}\n`
}

export function renderManifest(content) {
  return (
    JSON.stringify(
      {
        name: content.person.name,
        short_name: 'C. Marasco',
        description: content.person.headline,
        start_url: '/',
        display: 'browser',
        background_color: '#f6f5f1',
        theme_color: content.site.themeColor,
        icons: [
          { src: '/assets/logos/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: '/assets/logos/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
      null,
      2,
    ) + '\n'
  )
}

// HTML for the 1200x630 social preview image; scripts/assets.mjs screenshots it.
export function renderOgHtml(content) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
html,body{margin:0;width:1200px;height:630px;background:#f6f5f1;color:#1c1b19;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
.c{box-sizing:border-box;width:1200px;height:630px;padding:96px 96px 0;border-top:16px solid #1f5fbf}
h1{margin:0 0 24px;font-size:96px;line-height:1.05;letter-spacing:-.035em;font-weight:800}
p{margin:0;font-size:40px;line-height:1.35;color:#6d6a63;max-width:960px}
.u{position:absolute;left:96px;bottom:64px;font:28px ui-monospace,Menlo,Consolas,monospace;color:#1f5fbf}
</style></head><body><div class="c"><h1>${esc(content.person.name)}</h1><p>${esc(content.person.headline)}</p></div>
<div class="u">${esc(new URL(content.site.url).host)}</div></body></html>
`
}
