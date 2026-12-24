import '@fontsource/roboto-mono/latin-400.css'
import '@fontsource/roboto-mono/latin-500.css'
import './site.css'
import { flushSync } from 'react-dom'
import { hydrateRoot } from 'react-dom/client'
import { App } from './App.tsx'

const readData = (from: Document) => JSON.parse(from.getElementById('data')!.textContent)
const readScript = (from: Document) => from.querySelector('script[type=module]')!.getAttribute('src')

const root = hydrateRoot(document.getElementById('root')!, <App data={readData(document)} />)
let visits = 0

// Loads the About photo early, so its description does not flash up first.
new Image().src = '/profile.webp'

// Swaps the content instead of loading a whole page, so the cubes can move and are never blank.
// Browsers without the Navigation API load the page as usual.
window.navigation?.addEventListener('navigate', (event) => {
  if (!event.canIntercept || event.hashChange || event.navigationType === 'reload') return
  event.intercept({
    focusReset: 'manual',
    scroll: 'manual',
    async handler() {
      try {
        const response = await fetch(event.destination.url, { signal: event.signal })
        const page = new DOMParser().parseFromString(await response.text(), 'text/html')
        // A new version of the site needs its own script.
        if (readScript(page) !== readScript(document)) return location.reload()
        const data = readData(page)

        const show = () => {
          // The key starts every page fresh, as a full load would.
          flushSync(() => root.render(<App key={++visits} data={data} />))
          document.title = page.title
          event.scroll()
          // Tells screen readers that the page changed.
          const heading = document.querySelector('h1')!
          heading.tabIndex = -1
          heading.focus({ preventScroll: true })
        }
        if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return show()
        const transition = document.startViewTransition(show)
        // The browser may skip the movement, for example in a hidden tab. The page still changes.
        transition.ready.catch(() => {})
        await transition.updateCallbackDone
      } catch (error) {
        if (event.signal.aborted) throw error
        location.reload()
      }
    },
  })
})
