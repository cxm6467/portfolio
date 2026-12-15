# Portfolio

Static site for [Christopher Marasco](https://chrismarasco.io). No client-side JavaScript, no analytics.

## How it works
- All content lives in one file: `content/resume.js`.
- `scripts/build.mjs` renders it with `src/render.js` and `src/styles.css` into `build/`: HTML, CSS, sitemap, robots.txt, manifest, structured data.
- `scripts/assets.mjs` makes the 1200x630 social image and the resume PDF (from the page's print layout, using Playwright).
- Light and dark themes follow the visitor's system setting.

## Commands
```bash
npm install
npm test          # node:test suite
npm run build     # writes build/
npm run preview   # serves build/ on http://localhost:3000
```

## CI
`.github/workflows/ci.yml` runs the tests and the build on pull requests. It does not deploy.

## Editing content
Change `content/resume.js`, run `npm test` and `npm run build`, and open a pull request.
