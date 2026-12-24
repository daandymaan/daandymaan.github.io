// Fills the page shell once per address. Run by `npm run build`.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { loadProjects } from '../src/projects.ts'
import { escapeHtml, listRoutes } from '../src/routes.ts'
import { site } from '../src/site.ts'
import type { PageData, Route } from '../src/types.ts'

// In a variable, because the file does not exist when types are checked.
const bundle = '../dist-ssr/render.js'
const { render }: { render: (data: PageData) => string } = await import(bundle)

const commits = existsSync('commits.json') ? JSON.parse(readFileSync('commits.json', 'utf8')) : null
const routes = listRoutes(loadProjects('projects'), commits)
// Read before the Home page is written over it.
const shell = readFileSync('dist/index.html', 'utf8')

function head({ path, title, description }: Route) {
  const url = site.url + path
  return [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:url" content="${escapeHtml(url)}" />`,
    `<link rel="canonical" href="${escapeHtml(url)}" />`,
    ...(path === '/404.html' ? ['<meta name="robots" content="noindex" />'] : []),
    ...(site.goatcounter
      ? [`<script data-goatcounter="https://${site.goatcounter}.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>`]
      : []),
  ].join('\n    ')
}

for (const route of routes) {
  if (!route.title || !route.description) throw new Error(`${route.path} has no title or description`)
  const parts: Record<string, string> = {
    head: head(route),
    app: render(route.data),
    data: JSON.stringify(route.data).replace(/</g, '\\u003c'),
  }
  // Writing stops the build if it fails, so every route has its file.
  const file = `dist${route.path}${route.path.endsWith('/') ? 'index.html' : ''}`
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, shell.replace(/<!--(head|app|data)-->/g, (_, name) => parts[name]))
}

writeFileSync(
  'dist/routes.json',
  JSON.stringify({
    build: process.env.GITHUB_RUN_NUMBER ?? 'local',
    routes: routes.map(({ path, title }) => ({ path, title })),
  }),
)
console.log(`${routes.length} pages written`)
