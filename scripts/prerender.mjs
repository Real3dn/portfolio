// Build-time prerender: writes real HTML for every route into dist/, so search
// engines and link previews see the content without running JavaScript.
// Run after both Vite builds (see "build" in package.json).
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const serverDir = path.join(root, 'dist-server')

const { render, routeMeta, notFoundMeta, SITE_URL } = await import(
  pathToFileURL(path.join(serverDir, 'entry-server.js')).href
)

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf-8')
if (!template.includes('<!--app-html-->') || !template.includes('<!--seo-head-->')) {
  throw new Error('index.html is missing the <!--app-html--> or <!--seo-head--> placeholder')
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Adnan Al-Qaba',
  alternateName: 'Real3dn',
  url: SITE_URL,
  jobTitle: 'Full-Stack Web Developer',
  sameAs: ['https://github.com/Real3dn'],
}

function head(meta, urlPath, { index = true } = {}) {
  const url = SITE_URL + (urlPath === '/' ? '/' : urlPath)
  const lines = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    index ? '' : '<meta name="robots" content="noindex" />',
    index ? `<link rel="canonical" href="${url}" />` : '',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Adnan Al-Qaba" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    index ? `<meta property="og:url" content="${url}" />` : '',
    `<meta name="twitter:card" content="summary" />`,
    urlPath === '/'
      ? `<script type="application/ld+json">${JSON.stringify(personJsonLd)}</script>`
      : '',
  ]
  return lines.filter(Boolean).join('\n    ')
}

function page(urlPath, meta, renderUrl, opts) {
  const html = render(renderUrl)
  return template
    .replace('<!--seo-head-->', () => head(meta, urlPath, opts))
    .replace('<!--app-html-->', () => html)
}

function write(file, contents) {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, contents)
  console.log('prerendered', path.relative(root, file))
}

for (const [route, meta] of Object.entries(routeMeta)) {
  const file = route === '/' ? 'index.html' : path.join(route.slice(1), 'index.html')
  write(path.join(dist, file), page(route, meta, route))
}

// Netlify serves 404.html automatically for unknown URLs, with a real 404 status.
write(path.join(dist, '404.html'), page('/404', notFoundMeta, '/404', { index: false }))

// Sitemap
const today = new Date().toISOString().slice(0, 10)
const urls = Object.keys(routeMeta)
  .map((r) => `  <url><loc>${SITE_URL}${r === '/' ? '/' : r}</loc><lastmod>${today}</lastmod></url>`)
  .join('\n')
write(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)
write(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)

// The server bundle is only needed during the build.
fs.rmSync(serverDir, { recursive: true, force: true })
