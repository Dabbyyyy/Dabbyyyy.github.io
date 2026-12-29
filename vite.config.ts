import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { pages } from './src/data/pages.ts'
import { site } from './src/data/site.ts'

const pageDetails = /<!-- page details:.*?-->/

function escapeHtml(text: string) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
}

/** The tags that browsers, Google and link previews read for one page */
function headTags(page: (typeof pages)[number]) {
  const title = escapeHtml(page.title)
  const description = escapeHtml(page.description)
  const url = site.url + page.path

  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeHtml(site.name)}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${site.url}/previews/${page.image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeHtml(page.imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].join('\n    ')
}

/**
 * GitHub Pages answers 404 for any address without a file behind it, even when
 * 404.html then shows the right page. This gives every route in App.tsx its own
 * copy of index.html, so those addresses answer 200. Each copy has its own
 * title, description and link preview from src/data/pages.ts, because LinkedIn
 * doesn't run the site's code to find them.
 */
function pageFiles(): Plugin {
  let root = ''
  let outDir = ''

  return {
    name: 'page-files',
    configResolved(config) {
      root = config.root
      outDir = join(config.root, config.build.outDir)
    },
    // While developing, index.html is the only page file, so give it the home tags
    transformIndexHtml(html, { server }) {
      return server ? html.replace(pageDetails, () => headTags(pages[0])) : html
    },
    writeBundle() {
      const app = readFileSync(join(root, 'src/App.tsx'), 'utf8')
      const routes = [...app.matchAll(/path: '(\/[^':*]*)'/g)].map((match) => match[1])
      if (routes.length === 0) this.error('No routes found in src/App.tsx')

      const template = readFileSync(join(outDir, 'index.html'), 'utf8')
      if (!pageDetails.test(template)) {
        this.error('The "page details" comment is missing from index.html')
      }

      for (const route of routes) {
        const page = pages.find(({ path }) => path === route)
        if (!page) this.error(`Add ${route} to src/data/pages.ts`)
        if (!existsSync(join(root, 'public/previews', page.image))) {
          this.error(`public/previews/${page.image} is missing`)
        }

        const html = template.replace(pageDetails, () => headTags(page))
        // route/index.html answers /route/, and route.html answers /route
        mkdirSync(join(outDir, route), { recursive: true })
        writeFileSync(join(outDir, route, 'index.html'), html)
        if (route !== '/') writeFileSync(join(outDir, `${route}.html`), html)
      }

      const urls = routes.map((route) => `  <url><loc>${site.url}${route}</loc></url>`)
      writeFileSync(
        join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`,
      )
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), pageFiles()],
})
