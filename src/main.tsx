import '@fontsource/roboto-mono/latin-400.css'
import '@fontsource/roboto-mono/latin-500.css'
import './site.css'
import { hydrateRoot } from 'react-dom/client'
import { App } from './App.tsx'

const data = JSON.parse(document.getElementById('data')!.textContent)
hydrateRoot(document.getElementById('root')!, <App data={data} />)
