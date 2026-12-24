// Waits until this build is live, then opens every address. Run by the site workflow.
import { setTimeout as wait } from 'node:timers/promises'
import { escapeHtml } from '../src/routes.ts'
import { site } from '../src/site.ts'

const build = process.env.GITHUB_RUN_NUMBER ?? 'local'
// The changing query avoids saved copies.
const open = (path: string) =>
  fetch(`${site.url}${path}?${Date.now()}`, { cache: 'no-store', signal: AbortSignal.timeout(30_000) })

async function liveRoutes(): Promise<{ path: string; title: string }[]> {
  const deadline = Date.now() + 5 * 60_000
  while (Date.now() < deadline) {
    try {
      const response = await open('/routes.json')
      const live = response.ok ? await response.json() : null
      if (live?.build === build) return live.routes
      console.log(`Waiting for build ${build}. Status ${response.status}, build ${live?.build ?? 'unknown'}`)
    } catch (error) {
      console.log(`Waiting for build ${build}. ${error}`)
    }
    await wait(10_000)
  }
  throw new Error(`Build ${build} was not live after five minutes`)
}

const routes = await liveRoutes()
const failures: string[] = []
for (const { path, title } of routes) {
  try {
    const response = await open(path)
    if (response.status !== 200) failures.push(`${path} answered ${response.status}`)
    else if (!(await response.text()).includes(`<title>${escapeHtml(title)}</title>`)) {
      failures.push(`${path} does not have the title "${title}"`)
    }
  } catch (error) {
    failures.push(`${path} did not load: ${error}`)
  }
}
const unknown = await open('/no-such-page/')
if (unknown.status !== 404) failures.push(`An unknown address answered ${unknown.status}, not 404`)

if (failures.length) throw new Error(`Problems on the live site:\n  ${failures.join('\n  ')}`)
console.log(`${routes.length} pages checked`)
